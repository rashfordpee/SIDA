import type { Component } from 'svelte';
import type { LucideProps } from '@lucide/svelte';

/**
 * Product identity is a plain string slug. The package ships zero products;
 * hosts register their own via defineProduct + registerProduct and any slug
 * is accepted. Looking up an id with no registered product throws — fail
 * loudly, never silently render another product's shell.
 */
export type ProductId = string;

/** Svelte 5 function component reference for Lucide icons. */
export type IconComponent = Component<LucideProps>;

export interface NavGroup {
	id: string;
	label: string;
	items: NavItem[];
}

export interface NavItem {
	id: string;
	label: string;
	icon: string;
	/** page id in pageRegistry when this nav item opens a registered dashboard
	 *  screen; validated at startup so a dangling reference fails loudly */
	pageId?: string;
	/** badge that renders over the icon corner in the nav rail */
	badge?: number;
}

export interface HotAction {
	id: string;
	label: string;
	icon: string;
	/** command clause used when launching through the command composer */
	command: string;
}

export type InfoNetKind = 'news' | 'notice' | 'alert';

export interface InfoNetItem {
	id: string;
	kind: InfoNetKind;
	headline: string;
	summary: string;
	timestamp: string;
	priority?: boolean;
	read?: boolean;
	actionLabel?: string;
	/** command clause resolved by the command centre when the card action fires */
	action?: string;
}

export interface ProductConfig {
	id: ProductId;
	name: string;
	monogram: string;
	/** accent role label for the presentation controls (optional, unrendered) */
	accentLabel?: string;
	/** Runtime brand accent — the supported alternative to authoring a
	 * `.sida-product-<slug>` CSS scope by hand. When present, the shell
	 * sets these tokens as custom properties on `<html>` whenever this
	 * product is active (light values always, `dark` overrides under the
	 * dark theme), so no accent CSS is needed. */
	accent?: ProductAccentTokens;
	/** community/ecosystem sub-brand, e.g. PayIQue by YOUreka */
	brand: string;
	/** one-line description of the product's focus for switch/card surfaces */
	tagline: string;
	/** member count (optional, unrendered — kept for future surfaces) */
	members?: number;
	logo: IconComponent;
	/** Deployed URL of this product when it lives on its own domain/site
	 *  (the real deployment model: one product per domain). Absent = internal
	 *  product coexisting in this running app. An external product's
	 *  ProductSwitcher entry is a hyperlink to this URL, never an internal
	 *  state change. Validated as an absolute https:// URL when present. */
	externalUrl?: string;
	navigation: NavGroup[];
	hotActions: HotAction[];
	infoNet: {
		items: InfoNetItem[];
		counts: Record<InfoNetKind, number>;
	};
	/** product-specific profile fields rendered in the Profile Identity section */
	profileFields?: ProfileField[];
}

/** Extra field shown in the Profile Identity section, supplied by a product config. */
export interface ProfileField {
	label: string;
	value: string;
}

/** Runtime product accent: 8 light tokens + 4 dark overrides — the same
 * shape as the `.sida-product-<slug>` CSS template in the docs. Every
 * value is a CSS color (any format); the shell writes them to the
 * `--sida-product-*` custom properties on `<html>`. */
export interface ProductAccentTokens {
	accent: string;
	accentHover: string;
	accentActive: string;
	accentSubtle: string;
	accentBorder: string;
	accentText: string;
	accentContrast: string;
	accentSubtle40: string;
	dark?: {
		subtle: string;
		border: string;
		text: string;
		subtle40: string;
	};
}

/** helper: count InfoNet items by kind and imply read/unread */
export function summarizeInfoNet(items: InfoNetItem[]): { unread: number; counts: Record<InfoNetKind, number> } {
	const counts: Record<InfoNetKind, number> = {
		news: 0,
		notice: 0,
		alert: 0
	};
	for (const item of items) counts[item.kind] += 1;
	const unread = items.filter((i) => !i.read).length;
	return { unread, counts };
}