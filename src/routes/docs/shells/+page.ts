import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'shell', label: 'The Shell' },
		{ id: 'regions', label: 'Regions' },
		{ id: 'responsive', label: 'Responsive behaviour' },
		{ id: 'usage', label: 'Usage' },
		{ id: 'pieces', label: 'Shell pieces' },
		{ id: 'scope', label: 'What’s not included' }
	]
});
