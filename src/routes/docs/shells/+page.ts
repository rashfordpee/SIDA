import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'shell', label: 'The Shell export' },
		{ id: 'prerequisites', label: 'Prerequisites' },
		{ id: 'usage', label: 'Usage' },
		{ id: 'reference', label: 'Kit reference' }
	]
});
