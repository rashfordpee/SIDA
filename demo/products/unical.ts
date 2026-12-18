import { FingerprintPattern } from '@lucide/svelte';
import type { ProductConfig, NavGroup, InfoNetItem } from '$lib/sida/config/types';

export const unicalNav: NavGroup[] = [
	{
		id: 'unical-overview',
		label: 'Overview',
		items: [{ id: 'home', label: 'Home', icon: 'home' }]
	},
	{
		id: 'unical-governance',
		label: 'Governance',
		items: [{ id: 'governance', label: 'Governance', icon: 'shield-check', pageId: 'governance' }]
	}
];

// No fabricated hot actions yet: UNICAL IDID workflows arrive with the mock
// data they belong to. The Command Centre renders an empty action set fine.
export const unicalHotActions = [] as ProductConfig['hotActions'];

export const unicalInfoNetItems: InfoNetItem[] = [
	{
		id: 'unical-001',
		kind: 'notice',
		headline: 'Digital identity enrolment',
		summary: 'One UNICAL identity connects every service — placeholders until official notices are available.',
		timestamp: 'Today',
		read: false
	},
	{
		id: 'unical-002',
		kind: 'news',
		headline: 'IDID service update',
		summary: 'Service status and updates will appear here as the campus rolls out.',
		timestamp: 'Today',
		read: true
	}
];

export const unicalConfig: ProductConfig = {
	id: 'unical',
	name: 'UNICAL IDID',
	monogram: 'U',
	accentLabel: 'Royal blue accent',
	accent: {
		accent: '#003893',
		accentHover: '#003077',
		accentActive: '#002a68',
		accentSubtle: '#e0e7f2',
		accentBorder: '#adbfdc',
		accentText: '#003580',
		accentContrast: '#ffffff',
		accentSubtle40: 'rgba(224, 231, 242, 0.4)',
		dark: {
			subtle: '#12264a',
			border: '#1e3d70',
			text: '#85a4de',
			subtle40: 'rgba(18, 38, 74, 0.4)'
		}
	},
	brand: 'UNICAL IDID, a YOUreka product',
	tagline: 'University of Calabar digital identity',
	members: 0,
	logo: FingerprintPattern,
	navigation: unicalNav,
	hotActions: unicalHotActions,
	infoNet: {
		items: unicalInfoNetItems,
		counts: { news: 1, notice: 1, alert: 0 }
	}
};
