import type { IconComponent } from '../config/types';

export interface SideNavItem {
	/** Destination path (leaf) or representative path (expandable group). */
	href: string;
	label: string;
	/** Lucide icon component shown before the label. */
	icon?: IconComponent;
	/** Optional row badge text. */
	badge?: string;
	/** Child rows; presence makes this item an expandable group. */
	children?: SideNavItem[];
}
