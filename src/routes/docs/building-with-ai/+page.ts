import type { PageLoad } from './$types';

type View = 'authors' | 'developers';

export const load: PageLoad = ({ url }) => {
	const view: View = url.searchParams.get('view') === 'developers' ? 'developers' : 'authors';
	return {
		view,
		toc: []
	};
};
