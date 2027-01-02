import { products, productsVersion } from './index';
import { iconRegistry } from './icons';
import { getPageDef } from './pageRegistry';
import type { IconComponent, InfoNetKind, ProductAccentTokens, ProductConfig } from './types';
import { applyProductAccent } from '../foundation/productAccent';
import type { ThemeId } from '../foundation/stores';

/**
 * Product registration foundation (minimal escape hatch).
 *
 * Product identity is a plain string slug and every registry starts empty —
 * the shell's product scoping (`appstate`, `intents`, per-product records)
 * is keyed on open string records, so consumers add products through THIS
 * module (plus `registerPage`, `registerIntents`, `registerLandingContent`):
 *
 *   import { defineProduct, registerProduct } from 'sida-design-system/kit';
 *   registerProduct(defineProduct({ id: 'my-product', ... }));
 *
 * `defineProduct` validates the shape and throws on the first blocking
 * problem. `registerProduct` inserts the validated config into the live
 * `products` record so `getProduct` and the startup pageId guard pick it up.
 */

/** Consumer draft: identical to ProductConfig; kept as a named alias so
 *  registration call-sites read as drafts until validated. */
export type DraftProductConfig = Omit<ProductConfig, 'id'> & { id: string };

/** Simplified product identity for props-driven apps (no registry/config). */
export interface ProductIdentity {
	name?: string;
	accent?: ProductAccentTokens;
	logo?: IconComponent;
}

const INFO_NET_KINDS: InfoNetKind[] = ['news', 'notice', 'alert'];

function nonEmpty(value: unknown): boolean {
	return typeof value === 'string' && value.trim().length > 0;
}

function validateAccent(
	accent: ProductAccentTokens | undefined,
	at: (where: string, msg: string) => void
): void {
	if (accent === undefined) return;
	if (typeof accent !== 'object' || accent === null) {
		at('accent', 'must be an object when provided');
		return;
	}
	for (const key of [
		'accent',
		'accentHover',
		'accentActive',
		'accentSubtle',
		'accentBorder',
		'accentText',
		'accentContrast',
		'accentSubtle40'
	] as const) {
		if (!nonEmpty(accent[key])) at(`accent.${key}`, 'must be a non-empty string');
	}
	if (accent.dark !== undefined) {
		if (typeof accent.dark !== 'object' || accent.dark === null) {
			at('accent.dark', 'must be an object when provided');
		} else {
			for (const key of ['subtle', 'border', 'text', 'subtle40'] as const) {
				if (!nonEmpty(accent.dark[key])) at(`accent.dark.${key}`, 'must be a non-empty string');
			}
		}
	}
}

/**
 * Validate a product config. Returns a list of human-readable problems;
 * empty means valid. Pure — safe to call without registering.
 */
export function validateProduct(config: ProductConfig): string[] {
	const problems: string[] = [];
	const at = (where: string, msg: string) => problems.push(`${where}: ${msg}`);

	if (!nonEmpty(config.id)) at('id', 'must be a non-empty string');
	if (!nonEmpty(config.name)) at('name', 'must be a non-empty string');
	if (!nonEmpty(config.monogram)) at('monogram', 'must be a non-empty string');
	if (!nonEmpty(config.brand)) at('brand', 'must be a non-empty string');
	if (!nonEmpty(config.tagline)) at('tagline', 'must be a non-empty string');
	if (config.members !== undefined && (typeof config.members !== 'number' || config.members < 0))
		at('members', 'must be a number >= 0 when provided');
	if (!config.logo) at('logo', 'must be a @lucide/svelte icon component');
	validateAccent(config.accent, at);

	if (config.externalUrl !== undefined) {
		let url: URL | null = null;
		try {
			url = new URL(config.externalUrl);
		} catch {
			url = null;
		}
		if (!url || url.protocol !== 'https:' || !url.hostname)
			at('externalUrl', 'must be an absolute https:// URL when provided');
	}

	if (!Array.isArray(config.navigation) || config.navigation.length === 0) {
		at('navigation', 'needs at least one group');
	} else {
		for (const group of config.navigation) {
			const g = `navigation["${group?.id ?? '?'}"]`;
			if (!nonEmpty(group?.id)) at(g, 'group id must be a non-empty string');
			if (!nonEmpty(group?.label)) at(g, 'group label must be a non-empty string');
			if (!Array.isArray(group?.items) || group.items.length === 0) {
				at(g, 'needs at least one item');
				continue;
			}
			for (const item of group.items) {
				const where = `${g} item["${item?.id ?? '?'}"]`;
				if (!nonEmpty(item?.id)) at(where, 'item id must be a non-empty string');
				if (!nonEmpty(item?.label)) at(where, 'item label must be a non-empty string');
				if (!nonEmpty(item?.icon)) at(where, 'item icon must be a non-empty string');
				else if (!iconRegistry[item.icon])
					at(where, `unknown icon "${item.icon}" (not in iconRegistry)`);
				if (item?.pageId && !getPageDef(item.pageId))
					at(where, `unknown pageId "${item.pageId}" (not in pageRegistry)`);
			}
		}
	}

	if (!Array.isArray(config.hotActions)) {
		at('hotActions', 'must be an array (possibly empty)');
	} else {
		for (const action of config.hotActions) {
			const where = `hotActions["${action?.id ?? '?'}"]`;
			if (!nonEmpty(action?.id)) at(where, 'action id must be a non-empty string');
			if (!nonEmpty(action?.label)) at(where, 'action label must be a non-empty string');
			if (!nonEmpty(action?.icon)) at(where, 'action icon must be a non-empty string');
			else if (!iconRegistry[action.icon])
				at(where, `unknown icon "${action.icon}" (not in iconRegistry)`);
			if (!nonEmpty(action?.command)) at(where, 'action command must be a non-empty string');
		}
	}

	if (!config.infoNet || !Array.isArray(config.infoNet.items)) {
		at('infoNet.items', 'must be an array (possibly empty)');
	} else {
		for (const item of config.infoNet.items) {
			const where = `infoNet.items["${item?.id ?? '?'}"]`;
			if (!nonEmpty(item?.id)) at(where, 'item id must be a non-empty string');
			if (!INFO_NET_KINDS.includes(item?.kind))
				at(where, `kind must be one of ${INFO_NET_KINDS.join(' | ')}`);
			if (!nonEmpty(item?.headline)) at(where, 'headline must be a non-empty string');
			if (!nonEmpty(item?.summary)) at(where, 'summary must be a non-empty string');
			if (!nonEmpty(item?.timestamp)) at(where, 'timestamp must be a non-empty string');
		}
	}

	if (config.profileFields !== undefined) {
		if (!Array.isArray(config.profileFields)) {
			at('profileFields', 'must be an array when provided');
		} else {
			for (const field of config.profileFields) {
				const where = `profileFields["${field?.label ?? '?'}"]`;
				if (!nonEmpty(field?.label)) at(where, 'field label must be a non-empty string');
				if (typeof field?.value !== 'string') at(where, 'field value must be a string');
			}
		}
	}

	return problems;
}

function isLegacyDraft(input: DraftProductConfig | ProductIdentity): input is DraftProductConfig {
	return 'id' in input || 'navigation' in input || 'hotActions' in input || 'infoNet' in input;
}

/**
 * Validate a draft config and return it as a ProductConfig (legacy registry
 * product), or normalize a simplified ProductIdentity without any registry.
 * Throws on invalid legacy drafts or invalid accent tokens.
 */
export function defineProduct(draft: DraftProductConfig): ProductConfig;
export function defineProduct(identity: ProductIdentity): ProductIdentity;
export function defineProduct(input: DraftProductConfig | ProductIdentity): ProductConfig | ProductIdentity {
	if (isLegacyDraft(input)) {
		const problems = validateProduct(input);
		if (problems.length > 0) {
			throw new Error(`[defineProduct] invalid product "${input.id}":\n- ${problems.join('\n- ')}`);
		}
		return input;
	}
	const problems: string[] = [];
	validateAccent(input.accent, (where, msg) => problems.push(`${where}: ${msg}`));
	if (problems.length > 0) {
		throw new Error(`[defineProduct] invalid product identity:\n- ${problems.join('\n- ')}`);
	}
	return { ...input };
}

/** Apply a simplified product identity's accent tokens to <html>. */
export function applyProductTheme(identity: ProductIdentity, theme?: ThemeId): void {
	if (typeof document === 'undefined') return;
	const resolved: ThemeId =
		theme ?? (document.documentElement.classList.contains('theme-dark') ? 'dark' : 'light');
	applyProductAccent(identity.accent, resolved);
}

/**
 * Validate and insert a product into the live registry. Overwriting an
 * existing id is allowed (documented) so HMR and tests can re-register.
 */
export function registerProduct(config: ProductConfig): void {
	const problems = validateProduct(config);
	if (problems.length > 0) {
		throw new Error(`[registerProduct] invalid product "${config.id}":\n- ${problems.join('\n- ')}`);
	}
	products[config.id] = config;
	productsVersion.update((v) => v + 1);
}
