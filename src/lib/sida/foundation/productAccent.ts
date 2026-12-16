import type { ProductAccentTokens } from '../config/types';
import type { ThemeId } from './stores';

const ACCENT_PROPERTIES = [
	'--sida-product-accent',
	'--sida-product-accent-hover',
	'--sida-product-accent-active',
	'--sida-product-accent-subtle',
	'--sida-product-accent-border',
	'--sida-product-accent-text',
	'--sida-product-accent-contrast',
	'--sida-product-accent-subtle-40'
] as const;

/**
 * Runtime product accent: writes a registered `ProductConfig.accent` to
 * the `--sida-product-*` custom properties on `<html>`. Inline properties
 * beat the class-scope CSS, so a product with an `accent` field needs no
 * hand-authored `.sida-product-<slug>` block. Called by the `sidaSettings`
 * subscriber on every theme/product change; with no accent registered it
 * removes every inline property so the class-scope and `:root` cascade
 * applies untouched (neutral defaults, never the previous product's
 * colors).
 */
export function applyProductAccent(
	accent: ProductAccentTokens | undefined,
	theme: ThemeId
): void {
	if (typeof document === 'undefined') return;
	const root = document.documentElement;
	if (!accent) {
		for (const name of ACCENT_PROPERTIES) root.style.removeProperty(name);
		return;
	}
	root.style.setProperty('--sida-product-accent', accent.accent);
	root.style.setProperty('--sida-product-accent-hover', accent.accentHover);
	root.style.setProperty('--sida-product-accent-active', accent.accentActive);
	root.style.setProperty('--sida-product-accent-subtle', accent.accentSubtle);
	root.style.setProperty('--sida-product-accent-border', accent.accentBorder);
	root.style.setProperty('--sida-product-accent-text', accent.accentText);
	root.style.setProperty('--sida-product-accent-contrast', accent.accentContrast);
	root.style.setProperty('--sida-product-accent-subtle-40', accent.accentSubtle40);
	if (theme === 'dark' && accent.dark) {
		root.style.setProperty('--sida-product-accent-subtle', accent.dark.subtle);
		root.style.setProperty('--sida-product-accent-border', accent.dark.border);
		root.style.setProperty('--sida-product-accent-text', accent.dark.text);
		root.style.setProperty('--sida-product-accent-subtle-40', accent.dark.subtle40);
	}
}
