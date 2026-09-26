import { derived, writable } from 'svelte/store';
import type { LabSettings } from './types';

/**
 * Lab-local preview settings (theme / accent / tone / viewport).
 * Deliberately separate from the production `sidaSettings` store: the lab
 * never touches product state architecture. Persisted under its own key.
 */
const KEY = 'sida:lab:settings';

const DEFAULTS: LabSettings = {
	theme: 'light',
	accent: 'payique',
	tone: 'research',
	viewport: 'desktop',
	compareWidths: false
};

function read(): LabSettings {
	if (typeof localStorage === 'undefined') return DEFAULTS;
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return DEFAULTS;
		const parsed = JSON.parse(raw) as Partial<LabSettings>;
		return { ...DEFAULTS, ...parsed };
	} catch {
		return DEFAULTS;
	}
}

export const labSettings = writable<LabSettings>(read());

/** Scope classes applied to the lab root that drive every token re-map. */
export const labScopes = derived(labSettings, ($s) => `theme-${$s.theme} product-${$s.accent} tone-${$s.tone}`);

if (typeof window !== 'undefined') {
	labSettings.subscribe((settings) => {
		try {
			localStorage.setItem(KEY, JSON.stringify(settings));
		} catch {
			/* storage may be unavailable (private mode) — ignore */
		}
	});
}