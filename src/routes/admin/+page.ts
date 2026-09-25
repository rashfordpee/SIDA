import { error, redirect } from '@sveltejs/kit';
import { products } from '$lib/sida/config';
import type { PageLoad } from './$types';

// The admin Content Editor is per-product; the bare /admin entry redirects to
// the deployment's first registered internal product (registry-driven —
// never a hardcoded slug). Use the product selector in the admin header to
// switch; /admin/<slug> addresses a product explicitly.
export const load: PageLoad = () => {
	const first = Object.values(products).find((p) => !p.externalUrl);
	if (!first) throw error(404, 'No registered internal product to administer');
	throw redirect(307, `/admin/${first.id}`);
};
