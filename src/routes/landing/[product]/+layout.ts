import { error } from '@sveltejs/kit';
import { getLandingContent } from '$lib/sida/landing/content';
import { resolveContentImages } from '../resolveHeroImages';

export const load = ({ params }) => {
	const content = getLandingContent(params.product ?? '');
	// Unknown slugs 404 (branded NotFound) — never silently redirect to an
	// index that implies the product exists.
	if (!content) throw error(404, `No landing for product "${params.product ?? ''}"`);
	return { content: resolveContentImages(content) };
};