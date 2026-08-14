import { redirect } from '@sveltejs/kit';
import { getLandingContent } from '$lib/sida/landing/content';

export const load = ({ params }) => {
	const content = getLandingContent(params.product ?? '');
	if (!content) throw redirect(307, '/landing');
	if (!content.pages.some((p) => p.id === params.page)) {
		throw redirect(307, `/landing/${content.product}`);
	}
	return { content };
};