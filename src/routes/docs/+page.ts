import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'start-here', label: 'Start here' },
		{ id: 'go-deeper', label: 'Go deeper' }
	]
});
