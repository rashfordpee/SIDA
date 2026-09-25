import type { ProductConfig, ProductId } from '$lib/sida/config/types';

export interface IntentResult {
	kind: 'workflow' | 'view' | 'response';
	workflow?: 'make-payment' | 'book-appointment';
	view?: string;
	/** conversational response text (rendered in the command thread, not a toast) */
	text?: string;
	/** contextually relevant actions offered under a response */
	actions?: QuickMenuAction[];
}

export interface QuickMenuAction {
	id: string;
	label: string;
	command: string;
	/** optional dock icon; falls back to the product hot-action with the same id */
	icon?: string;
}

export interface QuickMenu {
	title: string;
	items: QuickMenuAction[];
}

export interface Suggestion {
	/** full command as typed, e.g. `/payment` or `#payments` */
	command: string;
	/** concise human-readable label */
	label: string;
	/** next-state menu to reveal when the command family is ambiguous */
	menu: QuickMenu | null;
	/** execute immediately when the intent is unambiguous */
	direct?: string;
}

/* ------------------------------------------------------------------ *
 * Intent registries. All start EMPTY — the published package ships zero
 * product-specific commands. Hosts populate them per product via
 * `registerIntents` (and globally via `registerGlobalCommands`); this
 * repo's demo seeds its reference packs in `demo/registry.ts`. Unregistered
 * products fall back to the conversational response / empty autocomplete,
 * never to another product's commands.                              *
 * ------------------------------------------------------------------ */

/** Per-product fallback view for loose "pending"-style matches. */
const VIEW_OVERRIDES: Record<string, string> = {};

/** Product-independent exact matches (populated by hosts). */
const EXACT: Record<string, IntentResult> = {};

/** Per-product named action menus referenced by slash/hash defs. */
const MENUS: Record<string, Record<string, QuickMenu>> = {};

/** Per-product slash (`/`) and hashtag (`#`) command definitions. */
const SLASHES: Record<string, CommandDef[]> = {};
const HASHES: Record<string, CommandDef[]> = {};

export interface CommandDef {
	token: string;
	label: string;
	menu?: string;
	direct?: string;
}

export interface ProductIntents {
	/** fallback view for loose "pending"-style matches (default: 'home') */
	viewOverride?: string;
	slashes?: CommandDef[];
	hashes?: CommandDef[];
	menus?: Record<string, QuickMenu>;
}

/**
 * Register (or replace) a product's command surface. Overwriting is allowed
 * so HMR and tests can re-register. Missing sections default to empty —
 * autocomplete degrades to nothing rather than to another product's menus.
 */
export function registerIntents(productId: string, def: ProductIntents): void {
	if (def.viewOverride !== undefined) VIEW_OVERRIDES[productId] = def.viewOverride;
	if (def.slashes !== undefined) SLASHES[productId] = [...def.slashes];
	if (def.hashes !== undefined) HASHES[productId] = [...def.hashes];
	if (def.menus !== undefined) MENUS[productId] = { ...def.menus };
}

/**
 * Register product-independent exact-match commands (available in every
 * product's scope). Later registrations win on key collision.
 */
export function registerGlobalCommands(map: Record<string, IntentResult>): void {
	Object.assign(EXACT, map);
}

/** Resolve free-text input into an intent. Returns a conversational
 *  `response` (never a toast) when nothing structured matches. */
export function resolve(input: string, product: ProductConfig): IntentResult {
	const q = normalize(input);
	const productId = product.id;

	if (q === 'scan a payment code') {
		return {
			kind: 'response',
			text: 'Scanning a payment code is a mobile pattern. Here the composer takes you into the Make Payment flow where you can paste a code in the reference field.',
			actions: [{ id: 'make-payment', label: 'Make a payment', command: 'Make a payment' }]
		};
	}

	if (EXACT[q]) return EXACT[q];

	// loose phrase matching
	if (/book appointment|book an appointment|schedule/.test(q)) {
		return { kind: 'workflow', workflow: 'book-appointment' };
	}
	if (/make (a )?payment|pay |send money|transfer/.test(q)) {
		return { kind: 'workflow', workflow: 'make-payment' };
	}
	if (/pending|in flight|awaiting/.test(q)) {
		return { kind: 'view', view: VIEW_OVERRIDES[productId] ?? 'home' };
	}
	if (/today/.test(q)) {
		return { kind: 'view', view: 'appointments' };
	}

	return {
		kind: 'response',
		text: `Hi. What would you like to do in ${product.name}?`
	};
}

function normalize(s: string): string {
	return s
		.toLowerCase()
		.replace(/[’‘]/g, "'")
		.replace(/[.,!?]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

/* ------------------------------------------------------------------ *
 * Slash (`/`) and hashtag (`#`) command discovery.
 * `/payment`-style commands surface a compact action menu when the family
 * is ambiguous and execute directly when the intent is unambiguous.
 * This is command completion, not a conversation.                    *
 * ------------------------------------------------------------------ */

function buildSuggestion(def: CommandDef, prefix: '/' | '#', productId: ProductId): Suggestion {
	const menu = def.menu ? (MENUS[productId]?.[def.menu] ?? null) : null;
	return {
		command: `${prefix}${def.token}`,
		label: def.label,
		menu,
		direct: def.direct
	};
}

/** Live autocomplete candidates for a draft that starts with `/` or `#`. */
export function suggestions(value: string, productId: ProductId): Suggestion[] {
	const v = value.trimStart();
	const prefix = v.startsWith('/') ? '/' : v.startsWith('#') ? '#' : null;
	if (!prefix) return [];
	const token = v.slice(1).toLowerCase().trim().replace(/s$/, '');
	const defs = prefix === '/' ? (SLASHES[productId] ?? []) : (HASHES[productId] ?? []);
	if (!defs) return [];
	const filtered = defs.filter((d) => d.token.startsWith(token));
	if (!token || filtered.length === 0) {
		return token.length ? [] : defs.map((d) => buildSuggestion(d, prefix, productId));
	}
	const sorted = [...filtered].sort(
		(a, b) =>
			(b.token.replace(/s$/, '') === token ? 1 : 0) - (a.token.replace(/s$/, '') === token ? 1 : 0) ||
			a.token.length - b.token.length
	);
	return sorted.map((d) => buildSuggestion(d, prefix, productId));
}

export function sectionToken(raw: string): string {
	return raw.toLowerCase().replace(/^[\/#]/, '').trim().replace(/s$/, '');
}
