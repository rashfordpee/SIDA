import { GraduationCap } from '@lucide/svelte';
import type { ProductConfig, NavGroup, InfoNetItem } from '$lib/sida/config/types';

export const oneSchoolNav: NavGroup[] = [
	{
		id: '1school-overview',
		label: 'Overview',
		items: [{ id: 'home', label: 'Home', icon: 'home' }]
	},
	{
		id: '1school-governance',
		label: 'Governance',
		items: [{ id: 'governance', label: 'Governance', icon: 'shield-check' }]
	}
];

// No fabricated hot actions yet: 1School workflows arrive with the mock data
// they belong to. The Command Centre renders an empty action set fine.
export const oneSchoolHotActions = [] as ProductConfig['hotActions'];

export const oneSchoolInfoNetItems: InfoNetItem[] = [
	{
		id: '1school-001',
		kind: 'notice',
		headline: '1School is coming soon',
		summary: 'School management for parents, teachers and admin — placeholders until official notices are available.',
		timestamp: 'Today',
		read: false
	},
	{
		id: '1school-002',
		kind: 'news',
		headline: '1School service update',
		summary: 'Service status and updates will appear here as the rollout begins.',
		timestamp: 'Today',
		read: true
	}
];

export const oneSchoolConfig: ProductConfig = {
	id: '1school',
	name: '1School',
	monogram: '1',
	accentLabel: 'Rose accent',
	accent: {
		accent: '#b62f5b',
		accentHover: '#9e2a50',
		accentActive: '#862344',
		accentSubtle: '#f9e9ef',
		accentBorder: '#e6b4c7',
		accentText: '#a52a52',
		accentContrast: '#ffffff',
		accentSubtle40: 'rgba(249, 233, 239, 0.4)',
		dark: {
			subtle: '#3a1424',
			border: '#6b2a45',
			text: '#f08cb0',
			subtle40: 'rgba(58, 20, 36, 0.4)'
		}
	},
	brand: '1School, a YOUreka product',
	tagline: 'School, in one place',
	members: 0,
	logo: GraduationCap,
	navigation: oneSchoolNav,
	hotActions: oneSchoolHotActions,
	infoNet: {
		items: oneSchoolInfoNetItems,
		counts: { news: 1, notice: 1, alert: 0 }
	}
};
