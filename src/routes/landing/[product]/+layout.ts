import { redirect } from '@sveltejs/kit';
import { getLandingContent } from '$lib/sida/landing/content';

export const load = ({ params }) => {
	const content = getLandingContent(params.product ?? '');
	if (!content) throw redirect(307, '/landing');
	return { content };
};