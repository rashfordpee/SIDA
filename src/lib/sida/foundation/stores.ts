import { derived, writable, type Writable } from 'svelte/store';
import type { ProductId } from '$lib/sida/config/types';

export type ThemeId = 'light' | 'dark';
export type ToneId = 'research' | 'expressive';

export interface SidaSettings {
	product: ProductId;
	theme: ThemeId;
	tone: ToneId;
	navExpanded: boolean;
	infoNetExpanded: boolean;
}

const DEFAULTS: SidaSettings = {
	product: 'payique',
	theme: 'light',
	tone: 'research',
	navExpanded: true,
	infoNetExpanded: true
};

const STORAGE_KEY = 'sida:settings';

function readPersisted(): SidaSettings {
	if (typeof localStorage === 'undefined') return DEFAULTS;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return DEFAULTS;
		const parsed = JSON.parse(raw) as Partial<SidaSettings>;
		return { ...DEFAULTS, ...parsed };
	} catch {
		return DEFAULTS;
	}
}

export const sidaSettings: Writable<SidaSettings> = writable(readPersisted());

// Persist on change (client-side only; SSR skips localStorage safely).
if (typeof window !== 'undefined') {
	sidaSettings.subscribe((settings) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
		} catch {
			/* storage may be unavailable (private mode) — ignore */
		}
	});
}

/** Scope classes applied to the shell root that drive every token re-map. */
export const sidaScopes = derived(sidaSettings, ($s) => {
	const classes = [
		`theme-${$s.theme}`,
		`product-${$s.product}`,
		`tone-${$s.tone}`
	] as string[];

	if (!$s.navExpanded) classes.push('nav-collapsed');
	if (!$s.infoNetExpanded) classes.push('infonet-collapsed');

	return classes;
});