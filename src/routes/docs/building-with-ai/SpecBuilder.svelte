<script lang="ts">
	import { Check, ChevronDown, ChevronRight, Copy, Download, Plus, Settings, X } from '@lucide/svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Checkbox from '$lib/sida/components/Checkbox.svelte';
	import FloatingInput from '$lib/sida/components/FloatingInput.svelte';
	import Hyperlink from '$lib/sida/components/Hyperlink.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import Select from '$lib/sida/components/Select.svelte';
	import { iconNames } from '$lib/sida/config/icons';
	import Pill from '$lib/sida/components/Pill.svelte';
	import Radio from '$lib/sida/components/Radio.svelte';
	import StepIndicator from '$lib/sida/components/StepIndicator.svelte';
	import TextArea from '$lib/sida/components/TextArea.svelte';
	import MarkdownField from './MarkdownField.svelte';

	interface NavItem {
		label: string;
	}
	interface NavGroup {
		label: string;
		items: NavItem[];
	}
	interface HotAction {
		label: string;
	}
	interface ProfileField {
		label: string;
	}
	interface TrustRow {
		value: string;
		label: string;
	}
	interface FooterLink {
		label: string;
		target: string;
		/** last auto-written target (never emitted) — manual edits diverge from it */
		auto: string;
	}
	interface InnerPage {
		id: string;
		label: string;
		title: string;
		included: boolean;
		intro: string;
		body: string;
		accordion: boolean;
	}

	const STEPS = [
		{ label: 'Identity' },
		{ label: 'Accent' },
		{ label: 'Hero' },
		{ label: 'Pages' },
		{ label: 'Shell' }
	];

	let step = $state(1);

	// ── Step 1: Identity ────────────────────────────────────────────────────
	let name = $state('');
	let slug = $state('');
	let monogram = $state('');
	let brand = $state('');
	let byline = $state('');
	let tagline = $state('');
	let logo = $state('');

	// ── Step 2: Accent (one base color, 11 derived tokens) ──────────────────────
	type RGB = [number, number, number];
	const WHITE: RGB = [255, 255, 255];
	const BLACK: RGB = [0, 0, 0];

	function parseHex(hex: string): RGB | null {
		const m = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
		if (!m) return null;
		let h = m[1];
		if (h.length === 3) h = h
			.split('')
			.map((c) => c + c)
			.join('');
		const n = parseInt(h, 16);
		return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
	}

	function toHex(r: number, g: number, b: number): string {
		const c = (v: number) =>
			Math.round(Math.max(0, Math.min(255, v)))
				.toString(16)
				.padStart(2, '0');
		return `#${c(r)}${c(g)}${c(b)}`;
	}

	function mix(a: RGB, b: RGB, t: number): RGB {
		return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
	}

	function toRgba(c: RGB, alpha: number): string {
		const [r, g, b] = c.map((v) => Math.round(Math.max(0, Math.min(255, v))));
		return `rgba(${r}, ${g}, ${b}, ${alpha})`;
	}

	function luminance(c: RGB): number {
		const f = (v: number) => {
			v /= 255;
			return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
		};
		return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
	}

	/** Derive all 11 tokens from one base hex. Heuristics calibrated against
		demo/product-accents.css; every field stays overridable. */
	function deriveAll(baseHex: string): Omit<CustomTokens, 'accent'> {
		const base = parseHex(baseHex) ?? [14, 124, 91];
		return {
			hover: toHex(...mix(base, BLACK, 0.12)),
			active: toHex(...mix(base, BLACK, 0.25)),
			subtle: toHex(...mix(base, WHITE, 0.85)),
			border: toHex(...mix(base, WHITE, 0.45)),
			text: toHex(...mix(base, BLACK, 0.5)),
			contrast: luminance(base) > 0.35 ? '#1a1c21' : '#ffffff',
			subtle40: toRgba(mix(base, WHITE, 0.85), 0.4),
			darkSubtle: toHex(...mix(base, BLACK, 0.8)),
			darkBorder: toHex(...mix(base, BLACK, 0.55)),
			darkText: toHex(...mix(base, WHITE, 0.55)),
			darkSubtle40: toRgba(mix(base, BLACK, 0.8), 0.4)
		};
	}

	interface CustomTokens {
		accent: string;
		hover: string;
		active: string;
		subtle: string;
		border: string;
		text: string;
		contrast: string;
		subtle40: string;
		darkSubtle: string;
		darkBorder: string;
		darkText: string;
		darkSubtle40: string;
	}
	let custom = $state<CustomTokens>({
		accent: '#0E7C5B',
		hover: '',
		active: '',
		subtle: '',
		border: '',
		text: '',
		contrast: '#ffffff',
		subtle40: '',
		darkSubtle: '',
		darkBorder: '',
		darkText: '',
		darkSubtle40: ''
	});

	// Tracks the last derived value written per token. A field counts as
	// author-overridden when its content differs from the last write, so
	// editing one token never resets the others on the next base change.
	let written = $state<Record<string, string>>({});
	let prevBase = $state('');
	let showAdvanced = $state(false);
	const advancedId = crypto.randomUUID();

	$effect(() => {
		const hex = resolveAccent(custom.accent);
		if (!hex || hex === prevBase) return;
		prevBase = hex;
		const derived = deriveAll(hex);
		for (const key of Object.keys(derived) as (keyof typeof derived)[]) {
			if ((custom[key] ?? '') === (written[key] ?? '')) {
				custom[key] = derived[key];
				written[key] = derived[key];
			}
		}
	});

	const TOKEN_FIELDS: Array<{ key: keyof CustomTokens; label: string; hint: string; placeholder: string }> = [
		{ key: 'accent', label: 'Accent', hint: 'The brand color. Fills primary buttons, active links, and accent-bordered chips.', placeholder: '#0E7C5B' },
		{ key: 'hover', label: 'Accent hover', hint: 'Slightly darker. Applied when hovering an accent-filled button or link.', placeholder: '' },
		{ key: 'active', label: 'Accent active', hint: 'Darker still. Applied when pressing a button.', placeholder: '' },
		{ key: 'subtle', label: 'Accent subtle', hint: 'Pale tint. Sits behind selected nav items and active list rows.', placeholder: '' },
		{ key: 'border', label: 'Accent border', hint: 'Mid tint. Border on selected items and accent chips.', placeholder: '' },
		{ key: 'text', label: 'Accent text', hint: 'Readable text color for text sitting on the subtle tint.', placeholder: '' },
		{ key: 'contrast', label: 'Accent contrast', hint: 'Text color that sits on the accent. Keep #ffffff unless your accent is near-white.', placeholder: '#ffffff' },
		{ key: 'subtle40', label: 'Accent subtle 40', hint: 'Same as accent subtle, at 40% opacity. Reserved for layered washes.', placeholder: '' },
		{ key: 'darkSubtle', label: 'Dark subtle', hint: 'Same role as the light token, adjusted for dark surfaces (landings render dark).', placeholder: '' },
		{ key: 'darkBorder', label: 'Dark border', hint: 'Same role as the light token, adjusted for dark surfaces (landings render dark).', placeholder: '' },
		{ key: 'darkText', label: 'Dark text', hint: 'Same role as the light token, adjusted for dark surfaces (landings render dark).', placeholder: '' },
		{ key: 'darkSubtle40', label: 'Dark subtle 40', hint: 'Same role as the light token, adjusted for dark surfaces (landings render dark).', placeholder: '' }
	];

	// ── Step 3: Hero slides ─────────────────────────────────────────────────────
	interface HeroSlide {
		title: string;
		description: string;
		mediaType: 'image' | 'video';
		imageKey: string;
		imageAlt: string;
		videoUrl: string;
		cta1Label: string;
		cta1Href: string;
		cta2Label: string;
		cta2Href: string;
	}
	function emptySlide(): HeroSlide {
		return {
			title: '',
			description: '',
			mediaType: 'image',
			imageKey: '',
			imageAlt: '',
			videoUrl: '',
			cta1Label: '',
			cta1Href: '',
			cta2Label: '',
			cta2Href: ''
		};
	}
	let slides = $state<HeroSlide[]>([emptySlide()]);
	let openSlide = $state(0);

	// ── Step 4: Pages ───────────────────────────────────────────────────────
	let footerLinks = $state<FooterLink[]>([{ label: '', target: '', auto: '' }]);

	/** Auto-fill a link target from the inner pages (About → /about). Only
		fills blank targets, so an author-typed target is never overwritten.
		A deliberately-blank target refills on the next label edit — accepted. */
	let prevFooterLabels = $state<string[]>([]);
	$effect(() => {
		const labels = footerLinks.map((l) => l.label);
		const prev = prevFooterLabels;
		let dirty = labels.length !== prev.length;
		footerLinks.forEach((link, i) => {
			if (dirty || labels[i] === prev[i]) return;
			const key = link.label.trim().toLowerCase();
			const hit = key
				? pages.find(
						(p) => p.id === key || p.label.toLowerCase() === key || p.title.trim().toLowerCase() === key
					)
				: undefined;
			const auto = hit ? `/${hit.id}` : '';
			// Write only blank or auto-filled targets — a manual edit
			// diverges from auto and is never overwritten.
			if (link.target.trim() === '' || link.target === link.auto) link.target = auto;
			link.auto = auto;
			dirty = true;
		});
		if (dirty) prevFooterLabels = labels;
	});
	let trustRows = $state<TrustRow[]>([{ value: '', label: '' }]);
	let pages = $state<InnerPage[]>([
		{ id: 'about', label: 'About', title: '', included: true, intro: '', body: '', accordion: false },
		{ id: 'features', label: 'Features', title: '', included: true, intro: '', body: '', accordion: false },
		{ id: 'faq', label: 'FAQ', title: '', included: true, intro: '', body: '', accordion: false },
		{ id: 'contact', label: 'Contact', title: '', included: false, intro: '', body: '', accordion: false },
		{ id: 'privacy', label: 'Privacy', title: '', included: false, intro: '', body: '', accordion: false },
		{ id: 'terms', label: 'Terms', title: '', included: false, intro: '', body: '', accordion: false }
	]);
	let openPage = $state(0);

	// ── Step 5: Shell (optional) ────────────────────────────────────────────
	let showShell = $state(false);
	let confirmHideShell = $state(false);

	function shellHasContent(): boolean {
		return (
			navGroups.some((g) => g.label.trim() || g.items.some((i) => i.label.trim())) ||
			hotActions.some((a) => a.label.trim()) ||
			profileFields.some((f) => f.label.trim())
		);
	}

	function requestHideShell() {
		if (shellHasContent() && !confirmHideShell) {
			confirmHideShell = true;
			return;
		}
		navGroups = [{ label: '', items: [{ label: '' }] }];
		hotActions = [{ label: '' }];
		profileFields = [{ label: '' }];
		showShell = false;
		confirmHideShell = false;
	}
	let navGroups = $state<NavGroup[]>([{ label: '', items: [{ label: '' }] }]);
	let hotActions = $state<HotAction[]>([{ label: '' }]);
	let profileFields = $state<ProfileField[]>([{ label: '' }]);

	let copied = $state(false);

	const CTA_HINT =
		'Where this button should take the user — an external URL (https://… or mailto:…), a page within your site (/about, /faq), or the shell path /app.';

	function slugify(text: string): string {
		return text
			.trim()
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '');
	}

	/** Word-to-hex map. Mirrors demo/product-accents.css — update both when an
		accent changes. (No TS source holds these hexes; the CSS file is the
		only machine-readable truth, so a shared import is not possible.) */
	const ACCENT_NAMES: Record<string, string> = {
		teal: '#0E7C5B',
		green: '#0d7c43',
		blue: '#1479b6',
		navy: '#003893',
		rose: '#b62f5b',
		payique: '#0d7c43',
		cliniqx: '#1479b6',
		unical: '#003893',
		'1school': '#b62f5b'
	};

	function resolveAccent(raw: string): string | null {
		const t = raw.trim();
		if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t)) return t;
		return ACCENT_NAMES[t.toLowerCase()] ?? null;
	}

	/** Effective base accent hex (resolved name or raw hex), else ''. */
	const effectiveAccent = $derived(resolveAccent(custom.accent) ?? '');
	const accentWarning = $derived(
		custom.accent.trim() && !resolveAccent(custom.accent)
			? `Couldn't match "${custom.accent.trim()}" to a hex — kept as written.`
			: ''
	);

	/** Resolved value per custom token (hex passthrough or name map), else ''. */
	function tokenHex(raw: string): string {
		const t = raw.trim();
		// Computed rgba()/rgb() values (derivation output) pass through —
		// safe by construction, never user HTML.
		if (/^rgba?\([^)]*\)$/i.test(t)) return t;
		return resolveAccent(raw) ?? '';
	}

	/** Inline custom properties driving the dark live preview (the mode
		landings render). Base tokens apply directly; subtle/border/text take
		the dark variants. */
	const previewStyle = $derived(
		[
			['--sida-product-accent', tokenHex(custom.accent)],
			['--sida-product-accent-hover', tokenHex(custom.hover)],
			['--sida-product-accent-active', tokenHex(custom.active)],
			['--sida-product-accent-subtle', tokenHex(custom.darkSubtle)],
			['--sida-product-accent-border', tokenHex(custom.darkBorder)],
			['--sida-product-accent-text', tokenHex(custom.darkText)],
			['--sida-product-accent-contrast', tokenHex(custom.contrast)],
			['--sida-product-accent-subtle-40', tokenHex(custom.darkSubtle40)]
		]
			.filter(([, v]) => v !== '')
			.map(([k, v]) => `${k}:${v}`)
			.join(';')
	);

	const hasShell = $derived(
		showShell &&
			(navGroups.some((g) => g.label.trim() || g.items.some((i) => i.label.trim())) ||
				hotActions.some((a) => a.label.trim()) ||
				profileFields.some((f) => f.label.trim()))
	);

	const stepValid = $derived.by(() => {
		if (step === 1) return name.trim() !== '' && slug.trim() !== '' && monogram.trim() !== '' && tagline.trim() !== '' && logo.trim() !== '';
		if (step === 2) return custom.accent.trim() !== '';
		if (step === 3)
			return (
				slides.length > 0 &&
				slides.every((s) => s.title.trim() !== '' && s.cta1Label.trim() !== '' && s.cta1Href.trim() !== '')
			);
		return true;
	});

	const filename = $derived(`${slug.trim().length > 0 ? slugify(slug) : 'product'}.product.md`);

	const markdown = $derived.by(() => {
		const lines: string[] = [];
		lines.push(`# ${name.trim() ? name.trim() : 'Product spec'}`, '');
		lines.push(`Sections: ${hasShell ? 'A + B' : 'A only'}`, '');

		lines.push('## Part A — Landing page content', '');
		lines.push('### A1. Basics', '');
		lines.push('| Field | Value |');
		lines.push('|---|---|');
		const slugId = slugify(slug);
		if (slugId) lines.push(`| \`product\` | \`${slugId}\` |`);
		if (name.trim()) lines.push(`| \`name\` | \`${name.trim()}\` |`);
		if (monogram.trim()) lines.push(`| \`monogram\` | \`${monogram.trim()}\` |`);
		if (brand.trim()) lines.push(`| \`brand\` | \`${brand.trim()}\` |`);
		if (byline.trim()) lines.push(`| \`byline\` | \`${byline.trim()}\` |`);
		if (tagline.trim()) lines.push(`| \`tagline\` | \`${tagline.trim()}\` |`);
		if (logo.trim()) lines.push(`| \`logo\` | \`${logo.trim()}\` |`);
		if (slugId) lines.push(`| \`accentClass\` | \`sida-product-${slugId}\` |`);
		{
			const lightRows: Array<[string, string]> = [
				['--sida-product-accent', tokenHex(custom.accent)],
				['--sida-product-accent-hover', tokenHex(custom.hover)],
				['--sida-product-accent-active', tokenHex(custom.active)],
				['--sida-product-accent-subtle', tokenHex(custom.subtle)],
				['--sida-product-accent-border', tokenHex(custom.border)],
				['--sida-product-accent-text', tokenHex(custom.text)],
				['--sida-product-accent-contrast', tokenHex(custom.contrast)],
				['--sida-product-accent-subtle-40', tokenHex(custom.subtle40)]
			].filter(([, v]) => v !== '') as Array<[string, string]>;
			const darkRows: Array<[string, string]> = [
				['--sida-product-accent-subtle', tokenHex(custom.darkSubtle)],
				['--sida-product-accent-border', tokenHex(custom.darkBorder)],
				['--sida-product-accent-text', tokenHex(custom.darkText)],
				['--sida-product-accent-subtle-40', tokenHex(custom.darkSubtle40)]
			].filter(([, v]) => v !== '') as Array<[string, string]>;
			if (lightRows.length > 0 || darkRows.length > 0) {
				lines.push('', '```css');
				lines.push(`.sida-product-${slugId || 'slug'} {`);
				for (const [k, v] of lightRows) lines.push(`  ${k}: ${v};`);
				lines.push('}');
				if (darkRows.length > 0) {
					lines.push(`.theme-dark.sida-product-${slugId || 'slug'} {`);
					for (const [k, v] of darkRows) lines.push(`  ${k}: ${v};`);
					lines.push('}');
				}
				lines.push('```', '');
			}
		}
		lines.push('');
		lines.push('### A2. Landing nav', '');
		const includedPages = pages.filter((p) => p.included);
		if (includedPages.length === 0) {
			lines.push('None', '');
		} else {
			for (const p of includedPages) {
				lines.push(`- id: ${p.id}  label: ${p.title.trim() || p.label}`);
			}
			lines.push('');
		}
		lines.push('### A3. Hero', '');
		const filledSlides = slides.filter(
			(s) => s.title.trim() || s.description.trim() || s.cta1Label.trim()
		);
		if (filledSlides.length === 0) {
			lines.push('None', '');
		} else {
			filledSlides.forEach((s, si) => {
				lines.push(`Slide ${si + 1}:`);
				if (s.title.trim()) lines.push(`  Title: ${s.title.trim()}`);
				if (s.description.trim()) lines.push(`  Description: ${s.description.trim()}`);
				lines.push(`  Media: ${s.mediaType}`);
				if (s.mediaType === 'image') {
					if (s.imageKey.trim() || s.imageAlt.trim())
						lines.push(`  Image key / Alt: ${s.imageKey.trim()} / ${s.imageAlt.trim()}`);
				} else if (s.videoUrl.trim()) {
					lines.push(`  Video URL: ${s.videoUrl.trim()}`);
				}
				if (s.cta1Label.trim()) lines.push(`  CTA 1: ${s.cta1Label.trim()} → ${s.cta1Href.trim()}`);
				if (s.cta2Label.trim()) lines.push(`  CTA 2: ${s.cta2Label.trim()} → ${s.cta2Href.trim()}`);
			});
			lines.push('');
		}
		lines.push('- Mobile placement: media `after-copy`');
		lines.push('');
		lines.push('### A4. Trust strip', '');
		const filledTrust = trustRows.filter((t) => t.value.trim() || t.label.trim());
		if (filledTrust.length === 0) {
			lines.push('None', '');
		} else {
			for (const t of filledTrust) {
				if (!t.value.trim()) continue;
				lines.push(
					`- value: ${t.value.trim()}${t.label.trim() ? `  label: ${t.label.trim()}` : ''}`
				);
			}
			lines.push('');
		}
		lines.push('### A5. Inner pages', '');
		if (includedPages.length === 0) {
			lines.push('None', '');
		} else {
			for (const p of includedPages) {
				lines.push(`Page id:    ${p.id}`);
				lines.push(`Label:      ${p.title.trim() || p.label}`);
				if (p.title.trim()) lines.push(`Title:      ${p.title.trim()}`);
				if (p.intro.trim()) lines.push(`Intro (1–2 sentences): ${p.intro.trim()}`);
				const bodyLines = p.body
					.split('\n')
					.map((l) => l.trim())
					.filter((l) => l.length > 0);
				if (bodyLines.length > 0) {
					lines.push('Body paragraphs:');
					for (const bl of bodyLines) lines.push(`  ${bl}`);
				}
				if (p.id === 'faq') lines.push(`Accordion: ${p.accordion ? 'yes' : 'no'}`);
				lines.push('');
			}
		}
		lines.push('### A6. Footer', '');
		const filledLinks = footerLinks.filter((l) => l.label.trim() || l.target.trim());
		if (filledLinks.length === 0) {
			lines.push('Footer links: None', '');
		} else {
			lines.push('Footer links:');
			for (const l of filledLinks) {
				if (l.label.trim()) lines.push(`  - ${l.label.trim()} → ${l.target.trim()}`);
			}
			lines.push('');
		}

		if (hasShell) {
			lines.push('## Part B — Product registration', '');
			lines.push('### B1. Identity', '');
			lines.push('| Field | Value |');
			lines.push('|---|---|');
			if (slugId) lines.push(`| \`id\` | \`${slugId}\` |`);
			if (name.trim()) lines.push(`| \`name\` | \`${name.trim()}\` |`);
			if (monogram.trim()) lines.push(`| \`monogram\` | \`${monogram.trim()}\` |`);
		if (brand.trim()) lines.push(`| \`brand\` | \`${brand.trim()}\` |`);
		if (tagline.trim()) lines.push(`| \`tagline\` | \`${tagline.trim()}\` |`);
		if (logo.trim()) lines.push(`| \`logo\` | \`${logo.trim()}\` |`);
		lines.push('');
		lines.push('### B2. Accent color preference', '');
			if (custom.accent.trim()) {
				lines.push(
					`- Preferred accent color: ${name.trim() || 'Product'} (\`${resolveAccent(custom.accent) ?? custom.accent.trim()}\`)`
				);
			}
			lines.push('');
			lines.push('### B3. Navigation', '');
			const filledGroups = navGroups.filter(
				(g) => g.label.trim() || g.items.some((i) => i.label.trim())
			);
			if (filledGroups.length === 0) {
				lines.push('None', '');
			} else {
				filledGroups.forEach((g, gi) => {
					lines.push(`Group ${gi + 1}:`);
					const groupId = slugify(g.label);
					if (groupId) lines.push(`  id:    ${groupId}`);
					if (g.label.trim()) lines.push(`  label: ${g.label.trim()}`);
					lines.push('  Items:');
					const filledItems = g.items.filter((i) => i.label.trim());
					if (filledItems.length === 0) {
						lines.push('    - None');
					}
					for (const item of filledItems) {
						const itemId = slugify(item.label);
						if (itemId) lines.push(`    - id:    ${itemId}`);
						if (item.label.trim()) lines.push(`      label: ${item.label.trim()}`);
					}
					lines.push('');
				});
			}
			lines.push('### B4. Hot actions', '');
			const filledActions = hotActions.filter((a) => a.label.trim());
			if (filledActions.length === 0) {
				lines.push('None', '');
			} else {
				for (const a of filledActions) {
					const actionId = slugify(a.label);
					if (actionId) lines.push(`- id:      ${actionId}`);
					if (a.label.trim()) lines.push(`  label:   ${a.label.trim()}`);
				}
				lines.push('');
			}
			lines.push('### B5. Profile fields', '');
			const filledProfile = profileFields.filter((f) => f.label.trim());
			if (filledProfile.length === 0) {
				lines.push('Profile fields: None', '');
			} else {
				lines.push('Profile fields:');
				for (const f of filledProfile) {
					lines.push(`  - ${f.label.trim()}`);
				}
				lines.push('');
			}
			lines.push('---', '');
		}
		return lines.join('\n');
	});

	async function copyMarkdown() {
		try {
			await navigator.clipboard.writeText(markdown);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}

	function downloadMarkdown() {
		const blob = new Blob([markdown], { type: 'text/markdown' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = filename;
		a.click();
		URL.revokeObjectURL(url);
	}
</script>

<div class="flex w-full flex-col gap-8">
	<StepIndicator steps={STEPS} current={step} ariaLabel="Spec progress" />

	{#if step === 1}
		<section aria-label="Identity">
			<h3 class="mb-1 text-base font-semibold text-ink">Identity</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				Who this product is. Feeds Part A Basics and Part B Identity alike.
			</p>
			<div class="flex flex-col gap-4">
				<FloatingInput label="Product name" bind:value={name} placeholder="My Product" />
				<div class="grid gap-4 sm:grid-cols-2">
					<FloatingInput
						label="Slug"
						bind:value={slug}
						placeholder="my-product"
						hint="The code name for your product. Lowercase, letters, numbers, and dashes only — no spaces or dots. Example: careflow."
					/>
					<FloatingInput
						label="Monogram"
						bind:value={monogram}
						placeholder="M"
						maxlength={2}
						showCount
						hint="1-2 letters shown in the product switcher circle."
					/>
				</div>
				{#if slug.trim() && slugify(slug) !== slug.trim()}
					<p class="-mt-2 text-xs leading-relaxed text-warning">
						Will be used as "{slugify(slug)}" — sanitized to lowercase letters, numbers, and dashes.
					</p>
				{/if}
				<div class="grid gap-4 sm:grid-cols-2">
					<FloatingInput
						label="Brand"
						bind:value={brand}
						placeholder="My Product, a YOUreka product"
						hint="How the product is described in copy. Example: Careflow, a YOUreka product."
					/>
					<FloatingInput
						label="Byline"
						bind:value={byline}
						placeholder="by YOUreka"
						hint="Small 'by' line under the product name."
					/>
				</div>
				<div class="grid gap-4 sm:grid-cols-2">
					<FloatingInput
						label="Tagline"
						bind:value={tagline}
						placeholder="Clinic appointments and care coordination."
						hint="One short sentence describing what the product does. Shown as a subtitle in the product switcher inside the app. Example: 'Clinic appointments and care coordination.'"
					/>
					<Select
						label="Logo"
						options={iconNames().map((n) => ({ value: n, label: n }))}
						bind:value={logo}
						placeholder="Pick an icon"
						hint="The icon representing your product in the nav rail and header. Pick from the SIDA icon registry."
					/>
				</div>
			</div>
		</section>
	{/if}

	{#if step === 2}
		<section aria-label="Accent">
			<h3 class="mb-1 text-base font-semibold text-ink">Accent</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				Pick one brand color. The other eleven tokens derive automatically —
				tune them under Advanced only if you want.
			</p>
			<div class="flex flex-col gap-4">
				<FloatingInput
					label="Accent color"
					bind:value={custom.accent}
					placeholder="#0E7C5B"
					hint="The brand color. Fills primary buttons, active links, and accent-bordered chips."
				/>
				{#if accentWarning}
					<p class="-mt-2 text-xs leading-relaxed text-warning">{accentWarning}</p>
				{/if}
				<div>
					<div class="mb-2 flex items-center justify-between gap-2">
						<p class="text-sm font-medium text-ink">Preview (dark, as landings render)</p>
						<IconButton
							label={showAdvanced ? 'Hide advanced tokens' : 'Show advanced tokens'}
							aria-expanded={showAdvanced}
							aria-controls={advancedId}
							onclick={() => (showAdvanced = !showAdvanced)}
							onkeydown={(e: KeyboardEvent) => {
								if (e.key === 'Escape') showAdvanced = false;
							}}
						>
							{#if showAdvanced}
								<X class="size-4" aria-hidden="true" />
							{:else}
								<Settings class="size-4" aria-hidden="true" />
							{/if}
						</IconButton>
					</div>
					<div
						class="theme-dark flex flex-wrap items-center gap-3 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-4"
						style={previewStyle}
					>
						<Button>Get started</Button>
						<span class="bg-accent-subtle px-2 py-1 text-sm font-medium text-accent-text">
							<Hyperlink href="/docs">Learn more</Hyperlink>
						</span>
						<Pill tone="accent" class="border border-accent-border">New</Pill>
						<span
							class="rounded-[var(--sida-radius-xs)] px-2 py-1 text-xs text-ink-secondary"
							style="background-color: var(--sida-product-accent-subtle-40)"
						>
							Early access
						</span>
					</div>
					{#if showAdvanced}
						<div id={advancedId} class="mt-3 grid gap-4 sm:grid-cols-2">
							{#each TOKEN_FIELDS as field (field.key)}
								{#if field.key !== 'accent'}
									<FloatingInput
										label={field.label}
										bind:value={custom[field.key]}
										placeholder={field.placeholder}
										hint={field.hint}
									/>
								{/if}
							{/each}
						</div>
					{/if}
				</div>
			</div>
		</section>
	{/if}

	{#if step === 3}
		<section aria-label="Hero">
			<h3 class="mb-1 text-base font-semibold text-ink">Hero</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				One card per slide. The slides are the carousel.
			</p>
			<div class="flex flex-col gap-3">
				{#each slides as slide, i (i)}
					<div class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel">
						<div class="flex items-center gap-2 p-2">
							<button
								type="button"
								onclick={() => (openSlide = openSlide === i ? -1 : i)}
								aria-expanded={openSlide === i}
								class="flex min-w-0 flex-1 items-center gap-2 rounded-[var(--sida-radius-xs)] px-2 py-2 text-left transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
							>
								{#if openSlide === i}
									<ChevronDown class="size-4 shrink-0 text-ink-secondary" aria-hidden="true" />
								{:else}
									<ChevronRight class="size-4 shrink-0 text-ink-secondary" aria-hidden="true" />
								{/if}
								<span class="truncate text-sm font-semibold text-ink">
									{slide.title.trim() ? slide.title.trim() : `Untitled slide ${i + 1}`}
								</span>
							</button>
							<IconButton
								label="Remove slide {i + 1}"
								disabled={slides.length <= 1}
								onclick={() => {
									slides.splice(i, 1);
									if (openSlide >= slides.length) openSlide = slides.length - 1;
								}}
							>
								<X class="size-4" aria-hidden="true" />
							</IconButton>
						</div>
						{#if openSlide === i}
							<div class="flex flex-col gap-4 border-t border-line-subtle p-4">
								<FloatingInput label="Title" bind:value={slide.title} placeholder="Payments, made simple." />
								<TextArea
									label="Description"
									bind:value={slide.description}
									rows={2}
									placeholder="One or two sentences."
									optional
								/>
								<Radio
									label="Media type"
									options={[
										{ value: 'image', label: 'Image' },
										{ value: 'video', label: 'Video' }
									]}
									bind:value={slide.mediaType}
								/>
								{#if slide.mediaType === 'image'}
									<div class="grid gap-4 sm:grid-cols-2">
										<FloatingInput
											label="Image key"
											bind:value={slide.imageKey}
											placeholder="acme-mobile-workspace-01"
											hint="A name your app maps to a real image later. Not a URL. Example: careflow-hero-01."
										/>
										<FloatingInput
											label="Image alt"
											bind:value={slide.imageAlt}
											placeholder="Describe the picture."
											hint="Describe the image for screen readers."
										/>
									</div>
								{:else}
									<FloatingInput
										label="Video URL"
										bind:value={slide.videoUrl}
										placeholder="https://…"
										hint="A YouTube or embed URL for the slide video."
									/>
								{/if}
								<div class="grid gap-4 sm:grid-cols-2">
									<FloatingInput label="CTA 1 label" bind:value={slide.cta1Label} placeholder="Get started" />
									<FloatingInput
										label="CTA 1 href"
										bind:value={slide.cta1Href}
										placeholder="/app or https://…"
										hint="Where this button should take the user — an external URL (https://… or mailto:…), a page within your site (/about, /faq), or the shell path /app."
									/>
								</div>
								<p class="-mt-2 text-xs leading-relaxed text-ink-tertiary">{CTA_HINT}</p>
								{#if slide.cta1Label.trim() && !slide.cta1Href.trim()}
									<p class="-mt-2 text-xs leading-relaxed text-warning">
										Label without a destination — fill the href before handing to the agent.
									</p>
								{/if}
								<div class="grid gap-4 sm:grid-cols-2">
									<FloatingInput label="CTA 2 label" bind:value={slide.cta2Label} placeholder="Contact us" optional />
									<FloatingInput
										label="CTA 2 href"
										bind:value={slide.cta2Href}
										placeholder="/contact"
										optional
										hint="Where this button should take the user — an external URL (https://… or mailto:…), a page within your site (/about, /faq), or the shell path /app."
									/>
								</div>
								{#if slide.cta2Label.trim() && !slide.cta2Href.trim()}
									<p class="-mt-2 text-xs leading-relaxed text-warning">
										Label without a destination — fill the href before handing to the agent.
									</p>
								{/if}
							</div>
						{/if}
					</div>
				{/each}
				<Button variant="ghost" onclick={() => { slides.push(emptySlide()); openSlide = slides.length - 1; }} class="self-start">
					{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
					Add slide
				</Button>
			</div>
		</section>
	{/if}

	{#if step === 4}
		<section aria-label="Pages">
			<h3 class="mb-1 text-base font-semibold text-ink">Pages</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				Proof, inner pages, and footer columns.
			</p>
			<div class="flex flex-col gap-4">
				<div>
					<p class="mb-2 text-sm font-medium text-ink">Trust-strip metrics (optional)</p>
					<div class="flex flex-col gap-2">
						{#each trustRows as row, i (i)}
							<div class="flex items-center gap-2">
								<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
									<FloatingInput
										label="Value"
										bind:value={row.value}
										placeholder="24,812 (or —)"
										hint="The number. Example: 200 or 99.9%."
									/>
									<FloatingInput
										label="Label"
										bind:value={row.label}
										placeholder="Active users"
										hint="What the number means. Example: Registered Elderly."
									/>
								</div>
								<IconButton label="Remove metric row" onclick={() => trustRows.splice(i, 1)}>
									<X class="size-4" aria-hidden="true" />
								</IconButton>
							</div>
						{/each}
					</div>
					<Button variant="ghost" onclick={() => trustRows.push({ value: '', label: '' })} class="mt-2">
						{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
						Add metric
					</Button>
				</div>
				<div>
					<p class="mb-2 text-sm font-medium text-ink">Inner pages</p>
					<div class="flex flex-col gap-3">
						{#each pages as page, pi (page.id)}
							<div class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel [--field-surface:var(--sida-surface-panel)]">
								<div class="flex items-center gap-2 p-2">
									<button
										type="button"
										onclick={() => (openPage = openPage === pi ? -1 : pi)}
										aria-expanded={openPage === pi}
										class="flex min-w-0 flex-1 items-center gap-2 rounded-[var(--sida-radius-xs)] px-2 py-2 text-left transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
									>
										{#if openPage === pi}
											<ChevronDown class="size-4 shrink-0 text-ink-secondary" aria-hidden="true" />
										{:else}
											<ChevronRight class="size-4 shrink-0 text-ink-secondary" aria-hidden="true" />
										{/if}
										<span class="truncate text-sm font-semibold text-ink">
											{page.title.trim() ? page.title.trim() : page.label}
										</span>
									</button>
									<Checkbox label="Include {page.label}" bind:checked={page.included} />
								</div>
								{#if openPage === pi}
									<div class="flex flex-col gap-4 border-t border-line-subtle p-4">
										<FloatingInput
											label="Page title"
											bind:value={page.title}
											placeholder={`${page.label} of ${name.trim() || 'My Product'}`}
											optional
											hint="Shown as the page heading and the nav label. Defaults to the page name."
										/>
										<MarkdownField
											label="Intro"
											bind:value={page.intro}
											rows={2}
											placeholder="One or two sentences."
											optional
											hint="Short opening line for the page."
										/>
										<MarkdownField
											label="Body paragraphs"
											bind:value={page.body}
											rows={4}
											placeholder="One paragraph per line."
											optional
											hint="Each line becomes one paragraph. Markdown: bullets, bold, links."
										/>
										{#if page.id === 'faq'}
											<Checkbox
												label="Accordion"
												bind:checked={page.accordion}
												helper="Each paragraph becomes a collapsible section."
											/>
										{/if}
									</div>
								{/if}
							</div>
						{/each}
					</div>
				</div>
			<div>
					<p class="mb-2 text-sm font-medium text-ink">Footer links</p>
					<p class="mb-2 text-xs leading-relaxed text-ink-tertiary">
						Links shown at the bottom of the landing, in a single row. The brand line and copyright are added automatically.
					</p>
					<div class="flex flex-col gap-2">
						{#each footerLinks as link, li (li)}
							<div class="flex items-center gap-2">
								<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
									<FloatingInput label="Label" bind:value={link.label} placeholder="FAQ" />
									<FloatingInput label="Target" bind:value={link.target} placeholder="/faq or https://…" />
								</div>
								<IconButton label="Remove footer link" onclick={() => footerLinks.splice(li, 1)}>
									<X class="size-4" aria-hidden="true" />
								</IconButton>
							</div>
						{/each}
					</div>
					<Button
						variant="ghost"
						onclick={() => footerLinks.push({ label: '', target: '', auto: '' })}
						class="mt-2"
					>
						{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
						Add link
					</Button>
				</div>
			</div>
		</section>
	{/if}

	{#if step === 5}
		<section aria-label="Shell registration">
			<h3 class="mb-1 text-base font-semibold text-ink">Shell <span class="font-normal text-ink-tertiary">(optional)</span></h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				Add this only if your product has a transactional app behind the landing.
			</p>
			{#if !showShell}
				<Button variant="secondary" onclick={() => (showShell = true)}>Add a shell to this product</Button>
			{:else}
				{#if !confirmHideShell}
					<div class="flex flex-wrap items-center gap-2">
						<Button variant="ghost" onclick={requestHideShell}>Hide shell</Button>
					</div>
				{/if}
				{#if confirmHideShell}
					<div class="mt-2 flex max-w-2xl flex-wrap items-center gap-2 rounded-[var(--sida-radius-xs)] border border-line-default bg-panel p-3">
						<p class="text-sm text-ink">Hiding will clear the shell fields. Continue?</p>
						<Button variant="secondary" onclick={requestHideShell}>Continue</Button>
						<Button
							variant="ghost"
							onclick={() => (confirmHideShell = false)}
						>
							Keep editing
						</Button>
					</div>
				{/if}
				<div class="mt-4 flex flex-col gap-6">
					<div>
						<p class="mb-2 text-sm font-medium text-ink">Nav groups</p>
						<div class="flex flex-col gap-3">
							{#each navGroups as group, gi (gi)}
								<div class="flex flex-col gap-2 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel p-3 [--field-surface:var(--sida-surface-panel)]">
									<div class="flex items-center gap-2">
										<div class="min-w-0 flex-1">
											<FloatingInput
												label="Group label"
												bind:value={group.label}
												placeholder="Main"
												hint="A heading for a cluster of nav items. Example: Care."
											/>
										</div>
										<IconButton label="Remove nav group" onclick={() => navGroups.splice(gi, 1)}>
											<X class="size-4" aria-hidden="true" />
										</IconButton>
									</div>
									{#each group.items as item, ii (ii)}
										<div class="flex items-center gap-2">
											<div class="min-w-0 flex-1">
												<FloatingInput
													label="Item label"
													bind:value={item.label}
													placeholder="Home"
													hint="One nav item the user clicks. Example: Appointments."
												/>
											</div>
											<IconButton label="Remove nav item" onclick={() => group.items.splice(ii, 1)}>
												<X class="size-4" aria-hidden="true" />
											</IconButton>
										</div>
									{/each}
									<Button variant="ghost" onclick={() => group.items.push({ label: '' })} class="self-start">
										{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
										Add item
									</Button>
								</div>
							{/each}
						</div>
						<Button variant="ghost" 						onclick={() => navGroups.push({ label: '', items: [{ label: '' }] })} class="mt-2">
							{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
							Add group
						</Button>
					</div>
					<div>
						<p class="mb-2 text-sm font-medium text-ink">Hot actions</p>
						<div class="flex flex-col gap-2">
							{#each hotActions as action, i (i)}
								<div class="flex items-center gap-2">
									<div class="min-w-0 flex-1">
										<FloatingInput
											label="Label"
											bind:value={action.label}
											placeholder="Send money"
											hint="A shortcut shown in the command centre. Example: Make a payment."
										/>
									</div>
									<IconButton label="Remove hot action" onclick={() => hotActions.splice(i, 1)}>
										<X class="size-4" aria-hidden="true" />
									</IconButton>
								</div>
							{/each}
						</div>
						<Button variant="ghost" onclick={() => hotActions.push({ label: '' })} class="mt-2">
							{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
							Add hot action
						</Button>
					</div>
					<div>
						<p class="mb-2 text-sm font-medium text-ink">Profile fields</p>
						<div class="flex flex-col gap-2">
							{#each profileFields as field, i (i)}
								<div class="flex items-center gap-2">
									<div class="min-w-0 flex-1">
										<FloatingInput
											label="Label"
											bind:value={field.label}
											placeholder="Blood group"
											hint="Fields shown on the profile page. Values are filled at runtime by authentication."
										/>
									</div>
									<IconButton label="Remove profile field" onclick={() => profileFields.splice(i, 1)}>
										<X class="size-4" aria-hidden="true" />
									</IconButton>
								</div>
							{/each}
						</div>
						<Button variant="ghost" onclick={() => profileFields.push({ label: '' })} class="mt-2">
							{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
							Add profile field
						</Button>
					</div>
				</div>
			{/if}
		</section>

		<section aria-label="Assembled spec output">
			<h3 class="mb-1 text-base font-semibold text-ink">Output</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				Sections: {hasShell ? 'A + B' : 'A only'} · Filename: <code
					class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">{filename}</code
				>
			</p>
			<pre
				class="max-h-96 overflow-auto rounded-[var(--sida-radius-xs)] border border-line-subtle bg-elevated p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink">{markdown}</pre>
			<div class="mt-3 flex max-w-2xl flex-wrap items-center gap-2">
				<Button variant="primary" onclick={copyMarkdown}>
					{#snippet startIcon()}
						{#if copied}
							<Check size={15} aria-hidden="true" />
						{:else}
							<Copy size={15} aria-hidden="true" />
						{/if}
					{/snippet}
					{copied ? 'Copied!' : 'Copy Markdown'}
				</Button>
				<Button variant="secondary" onclick={downloadMarkdown}>
					{#snippet startIcon()}
						<Download size={15} aria-hidden="true" />
					{/snippet}
					Download .md
				</Button>
			</div>
		</section>
	{/if}

	<nav aria-label="Spec steps" class="flex items-center justify-between gap-3">
		{#if step > 1}
			<Button variant="secondary" onclick={() => (step -= 1)}>Back</Button>
		{:else}
			<span></span>
		{/if}
		{#if step < 5}
			<Button variant="primary" onclick={() => (step += 1)} disabled={!stepValid}>
				{step === 4 && !showShell ? 'Finish' : 'Next'}
			</Button>
		{/if}
	</nav>
</div>
