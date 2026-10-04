import { error } from '@sveltejs/kit';
import type { LayoutLoad } from './$types';

// The Lab is a dev-only workbench (candidates, stages, demos). It ships
// in dev for review and 404s in production builds.
export const load: LayoutLoad = () => {
	if (import.meta.env.PROD) {
		throw error(404, 'Not found');
	}
};
