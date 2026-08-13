import type { SvelteComponent } from 'svelte';

export type ProductId = 'payique' | 'cliniqx';

/** Component class reference (lucide-svelte style). */
export type IconComponent = new (...args: any[]) => SvelteComponent;

export interface NavGroup {
	id: string;
	label: string;
	items: NavItem[];
}

export interface NavItem {
	id: string;
	label: string;
	icon: string;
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
	/** accent role label for the presentation controls */
	accentLabel: string;
	/** community/ecosystem sub-brand, e.g. PayIQue by YOUreka */
	brand: string;
	/** one-line description of the product's focus for switch/card surfaces */
	tagline: string;
	members: number;
	logo: IconComponent;
	navigation: NavGroup[];
	hotActions: HotAction[];
	infoNet: {
		items: InfoNetItem[];
		counts: Record<InfoNetKind, number>;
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