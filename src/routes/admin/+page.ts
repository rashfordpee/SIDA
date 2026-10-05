import { error, redirect } from '@sveltejs/kit';
import { products } from '$lib/sida/config';
import type { PageLoad } from './$types';

// Bare /admin owns the no-slug case (the [product] layout only ever sees
// explicit slugs). Single internal product: redirect to it. Anything else:
// a pass-a-slug error page listing the valid destinations.
export const load: PageLoad = () => {
	const internal = Object.values(products).filter((p) => !p.externalUrl);
	if (internal.length === 1) {
		throw redirect(307, `/admin/${internal[0].id}`);
	}
	const slugs = internal.map((p) => `/admin/${p.id}`).join(', ');
	throw error(
		500,
		`/admin needs a product slug — try ${slugs || 'registering a product first'}.`
	);
};
