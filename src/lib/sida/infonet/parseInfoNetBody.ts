import MarkdownIt from 'markdown-it';

/**
 * InfoNET MDX-lite body parser.
 *
 * A deliberately small, explicit allowlist of interactive tags is extracted
 * BEFORE markdown runs, so `markdown-it`'s `html: false` escapes everything
 * else — and its `image` rule is disabled outright, so hand-written
 * `![alt](src)` markdown degrades to inert text instead of an ungoverned
 * `<img>`. Only the tags and attributes named here are ever interpreted;
 * unknown tags render as escaped text and arbitrary component/JS embedding is
 * impossible. This is intentional — content may be authored by non-developers.
 */

export type ActionId = 'make-payment';

/** The fixed set of actions an <ActionButton> may fire. Each maps to a command
 *  string resolved by the app's existing command path (intents.resolve →
 *  appState.workflow). Unknown ids render as plain text — never executed.
 *
 *  PRODUCTION NOTE — action catalog (not built here):
 *  "What a component click does / where it leads" is a DEVELOPER concern, not an
 *  author one. In production this becomes a reviewed action catalog, e.g.
 *    { id, label, description, handler }   // handler = intent | workflow | route | url
 *  The editor presents the catalog as a picker (labeled actions) and content
 *  stores only the id; the renderer resolves id → handler here. Catalog changes
 *  are code-reviewed; unknown ids degrade to text. Links carry a validated URL
 *  (scheme allowlist below), not an executable target. Images carry a validated
 *  source too (`https:` or session `blob:` — device uploads are object URLs
 *  that die with the session until real storage is decided) plus mandatory alt
 *  text. This keeps non-technical authors safe and keeps behaviour
 *  predictable/analytics-ready. */
export const ACTION_IDS: Record<ActionId, string> = {
	'make-payment': 'Make a payment'
};

export type CalloutTone = 'information' | 'warning' | 'danger' | 'success';
export type ActionVariant = 'primary' | 'secondary' | 'ghost' | 'subtle' | 'danger';

export type InfoNetSegment =
	| { type: 'markdown'; html: string }
	| { type: 'action'; label: string; action: ActionId; variant: ActionVariant }
	| { type: 'callout'; tone: CalloutTone; html: string }
	| { type: 'link'; href: string; text: string }
	| { type: 'image'; src: string; alt: string };

const md = new MarkdownIt({ html: false, linkify: true, breaks: false }).disable('image');

const CALL_OUT_TONES: CalloutTone[] = ['information', 'warning', 'danger', 'success'];
const ACTION_VARIANTS: ActionVariant[] = ['primary', 'secondary', 'ghost', 'subtle', 'danger'];
const ALLOWED_TAGS = ['ActionButton', 'Callout', 'Link', 'Image'] as const;
type AllowedTag = (typeof ALLOWED_TAGS)[number];

const LINK_SCHEME = /^(https?:|mailto:|\/|#)/i;
/** Image sources: remote https or session object URLs from device uploads.
 *  `javascript:` / `data:` / bare relative paths never render. */
const IMAGE_SCHEME = /^(https:|blob:)/i;

function parseAttrs(raw: string): Record<string, string> {
	const attrs: Record<string, string> = {};
	const re = /([a-zA-Z][\w-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
	let m: RegExpExecArray | null;
	while ((m = re.exec(raw))) attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? '';
	return attrs;
}

/** Find an allowlisted open tag starting exactly at `<` (index `lt`). */
function matchOpenTag(
	body: string,
	lt: number
): { tag: AllowedTag; attrs: Record<string, string>; selfClosing: boolean; end: number } | null {
	if (body[lt] !== '<' || body[lt + 1] === '/') return null;
	for (const tag of ALLOWED_TAGS) {
		const head = `<${tag}`;
		if (!body.startsWith(head, lt)) continue;
		const after = body[lt + head.length];
		if (after && !/[\s/>]/.test(after)) continue;
		const gt = body.indexOf('>', lt);
		if (gt === -1) return null;
		const inner = body.slice(lt + head.length, gt);
		const selfClosing = inner.trimEnd().endsWith('/');
		const attrText = selfClosing ? inner.trimEnd().slice(0, -1) : inner;
		return { tag, attrs: parseAttrs(attrText), selfClosing, end: gt + 1 };
	}
	return null;
}

function renderMarkdownBlock(text: string): InfoNetSegment | null {
	const trimmed = text.trim();
	if (!trimmed) return null;
	return { type: 'markdown', html: md.render(trimmed) };
}

export function parseInfoNetBody(body: string): InfoNetSegment[] {
	const segments: InfoNetSegment[] = [];
	let buffer = '';
	let i = 0;

	const flush = () => {
		const seg = renderMarkdownBlock(buffer);
		if (seg) segments.push(seg);
		buffer = '';
	};

	while (i < body.length) {
		const lt = body.indexOf('<', i);
		if (lt === -1) {
			buffer += body.slice(i);
			break;
		}
		const open = matchOpenTag(body, lt);
		if (!open) {
			// Not an allowlisted tag — keep the character as text; markdown-it
			// will escape any raw HTML that remains.
			buffer += body.slice(i, lt + 1);
			i = lt + 1;
			continue;
		}

		// Found an allowlisted tag: keep the text before it, then flush.
		buffer += body.slice(i, lt);
		flush();

		if (open.tag === 'ActionButton') {
			const action = open.attrs.action as ActionId;
			const variant = (
				ACTION_VARIANTS.includes(open.attrs.variant as ActionVariant) ? open.attrs.variant : 'primary'
			) as ActionVariant;
			if (action in ACTION_IDS) {
				segments.push({
					type: 'action',
					label: open.attrs.label || ACTION_IDS[action],
					action,
					variant
				});
			} else {
				buffer += `[Unknown action: ${open.attrs.action ?? ''}]`;
			}
			i = open.end;
			continue;
		}

		if (open.tag === 'Image') {
			const src = open.attrs.src ?? '';
			const alt = (open.attrs.alt ?? '').trim();
			if (IMAGE_SCHEME.test(src) && alt.length > 0) {
				segments.push({ type: 'image', src, alt });
			} else {
				buffer += '[Image: missing description or invalid source]';
			}
			i = open.end;
			continue;
		}

		// Callout / Link are paired tags — find the matching close tag.
		const closeTag = `</${open.tag}>`;
		const closeAt = body.indexOf(closeTag, open.end);
		if (open.selfClosing || closeAt === -1) {
			// Unbalanced paired tag: treat literally as text.
			buffer += body.slice(lt, open.end);
			i = open.end;
			continue;
		}
		const inner = body.slice(open.end, closeAt);
		if (open.tag === 'Callout') {
			const tone = (
				CALL_OUT_TONES.includes(open.attrs.tone as CalloutTone) ? open.attrs.tone : 'information'
			) as CalloutTone;
			segments.push({ type: 'callout', tone, html: md.render(inner.trim()) });
		} else {
			const href = open.attrs.href ?? '';
			if (LINK_SCHEME.test(href)) {
				segments.push({ type: 'link', href, text: md.renderInline(inner.trim()) });
			} else {
				buffer += inner;
			}
		}
		i = closeAt + closeTag.length;
	}

	flush();
	return segments;
}
