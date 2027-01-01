export interface ComponentBadgeMeta {
	status?: 'beta';
	since?: string;
	updated?: string;
}

export type ComponentBadge = {
	label: 'Beta' | 'New' | 'Updated';
	tone: 'warning' | 'success' | 'information';
};

/** Recent minor release window used for the New badge. */
const RECENT_SINCE = new Set(['0.7.0', '0.6.0']);

/** Badges shown on a component page heading. */
export function componentBadges(meta: ComponentBadgeMeta): ComponentBadge[] {
	const badges: ComponentBadge[] = [];
	if (meta.status === 'beta') badges.push({ label: 'Beta', tone: 'warning' });
	if (meta.since && RECENT_SINCE.has(meta.since)) badges.push({ label: 'New', tone: 'success' });
	if (meta.updated) badges.push({ label: 'Updated', tone: 'information' });
	return badges;
}
