import { derived, writable, type Writable } from 'svelte/store';
import type { ProductId } from '$lib/sida/config/types';
import { products } from '$lib/sida/config';
import { applyProductAccent } from '$lib/sida/foundation/productAccent';

export type ThemeId = 'light' | 'dark';
export type FontSizeId = 'default' | 'large' | 'larger';

export interface SidaSettings {
	product: ProductId;
	theme: ThemeId;
	fontSize: FontSizeId;
	navExpanded: boolean;
	infoNetExpanded: boolean;
}

const DEFAULTS: SidaSettings = {
	// No default product: the registry starts empty and looking up an
	// unregistered id throws. Hosts activate their product after
	// registering; Shell throws on an empty registry before this is read.
	product: '',
	theme: 'light',
	fontSize: 'default',
	navExpanded: true,
	infoNetExpanded: true
};

const STORAGE_KEY = 'sida:settings';

function readPersisted(): SidaSettings {
	if (typeof localStorage === 'undefined') return DEFAULTS;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return DEFAULTS;
		const parsed = JSON.parse(raw) as Partial<SidaSettings> & Record<string, unknown>;
		// Legacy `tone` key (research/expressive) is dropped — expressive was removed.
		const { tone: _dropped, ...rest } = parsed;
		return { ...DEFAULTS, ...rest };
	} catch {
		return DEFAULTS;
	}
}

export const sidaSettings: Writable<SidaSettings> = writable(readPersisted());

export interface SidaMember {
	name: string;
	email: string;
	phone: string | null;
	/** optional signed-in member avatar URL; absent = initials fallback */
	avatar: string | null;
	/** optional banner image URL for the profile header */
	bannerUrl: string | null;
}

const DEFAULT_MEMBER: SidaMember = {
	name: 'YOUreka Member',
	email: 'member@youreka.io',
	phone: null,
	avatar: null,
	bannerUrl: null
};

/**
 * Signed-in YOUreka member identity, shared across every product scope (the
 * avatar surfaces in the shell consume this same source). Deliberately separate
 * from ProductConfig: the member is the person, the product is the scope.
 * Not persisted — identity comes from real auth in production.
 */
export const sidaMember: Writable<SidaMember> = writable(DEFAULT_MEMBER);

/** First name from the signed-in member, used for greetings. Empty when the
 *  member has no name, so callers can drop the name gracefully. */
export const sidaMemberFirstName = derived(sidaMember, ($m) => ($m.name?.trim() ?? '').split(/\s+/)[0] ?? '');

/** Reset the signed-in member to defaults (used by the sign-out stub). */
export function resetMember() {
	sidaMember.set({ ...DEFAULT_MEMBER });
}

/** Reset the shell settings to defaults (used by the sign-out stub). */
export function resetSettings() {
	sidaSettings.set({ ...DEFAULTS });
}

// Persist on change (client-side only; SSR skips localStorage safely).
if (typeof window !== 'undefined') {
	const THEME_CLASSES = ['theme-light', 'theme-dark'];
	const FONT_SIZE_CLASSES = ['font-size-default', 'font-size-large', 'font-size-larger'];
	sidaSettings.subscribe((settings) => {
		try {
			// Persist only known keys so the legacy `tone` key never round-trips.
			const { product, theme, fontSize, navExpanded, infoNetExpanded } = settings;
			localStorage.setItem(
				STORAGE_KEY,
				JSON.stringify({ product, theme, fontSize, navExpanded, infoNetExpanded })
			);
		} catch {
			/* storage may be unavailable (private mode) — ignore */
		}
		// <html> is the single owner of theme/product/font-size scopes, so every
		// token (including body background, color-scheme and scrollbars, which
		// resolve against the root) follows a switch instantly — no reload.
		// Text utilities use rem units, which resolve against the ROOT element.
		// The scale class therefore belongs on <html>, not on a wrapper — a
		// wrapper font-size would not touch rem-based utilities at all.
		const root = document.documentElement;
		root.classList.remove(...THEME_CLASSES);
		root.classList.add(`theme-${settings.theme}`);
		// Sweep every `sida-product-*` scope instead of a hardcoded list: a
		// newly registered product's class is added below and must never
		// survive the next switch. The `sida-product-` prefix is reserved —
		// hosts must not use it for anything but product accent scopes.
		for (const cls of [...root.classList]) {
			if (cls.startsWith('sida-product-')) root.classList.remove(cls);
		}
		// Empty product (pre-registration) adds no scope — the accent falls
		// back to the package's neutral :root default until activation.
		if (settings.product) root.classList.add(`sida-product-${settings.product}`);
		// Runtime accent (ProductConfig `accent`): inline custom properties
		// beat the class-scope CSS, so a registered accent needs no
		// hand-authored `.sida-product-<slug>` block. Cleared whenever the
		// product has no accent, so colors never leak across switches.
		applyProductAccent(products[settings.product]?.accent, settings.theme);
		root.classList.remove(...FONT_SIZE_CLASSES);
		root.classList.add(`font-size-${settings.fontSize}`);
	});
}

/** Layout-local hooks for the shell root (nav/InfoNET collapsed state).
 *  Theme/product/font-size live on <html> (see the subscriber above) — they
 *  are deliberately NOT part of this list, so SSR wrappers never carry a
 *  stale theme that flashes over the persisted one on reload. */
export const sidaScopes = derived(sidaSettings, ($s) => {
	const classes = [] as string[];

	if (!$s.navExpanded) classes.push('nav-collapsed');
	if (!$s.infoNetExpanded) classes.push('infonet-collapsed');

	return classes;
});