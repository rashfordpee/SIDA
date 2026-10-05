import { error } from '@sveltejs/kit';
import { getProduct, products } from '$lib/sida/config';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params }) => {
	const slug = params.product;
	if (slug) {
		// Explicit product: unknown slugs 404 (branded NotFound), never
		// silently redirect to a product that implies it exists.
		if (!(slug in products)) throw error(404, `No admin surface for product "${slug}"`);
		return { productId: slug, productName: getProduct(slug).name };
	}
	// Unreachable: [product] always supplies a slug; bare /admin is owned
	// by src/routes/admin/+page.ts. Kept as a fail-loud guard.
	throw error(500, '/admin requires a product slug — use /admin/<slug>.');
};
