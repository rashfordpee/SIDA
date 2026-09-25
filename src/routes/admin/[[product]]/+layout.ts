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
	// Real-deployment shape: bare /admin resolves the deployment's single
	// registered internal product. Zero or ambiguous registrations are a
	// deployment misconfiguration — fail loudly (500), not silently.
	const internal = Object.values(products).filter((p) => !p.externalUrl);
	if (internal.length !== 1) {
		throw error(
			500,
			`/admin needs exactly one registered internal product, found ${internal.length}. Pass an explicit /admin/<slug> or fix the deployment's registrations.`
		);
	}
	return { productId: internal[0].id, productName: internal[0].name };
};
