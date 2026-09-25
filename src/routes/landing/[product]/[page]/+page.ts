import { error } from '@sveltejs/kit';
import { getLandingContent } from '$lib/sida/landing/content';

export const load = ({ params }) => {
	const content = getLandingContent(params.product ?? '');
	if (!content) throw error(404, `No landing for product "${params.product ?? ''}"`);
	if (!content.pages.some((p) => p.id === params.page)) {
		throw error(404, `No page "${params.page}" for product "${content.product}"`);
	}
	return { content };
};