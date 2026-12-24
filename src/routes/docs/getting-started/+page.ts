import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'what-is-sida', label: 'What is SIDA' },
		{ id: 'requirements', label: 'Requirements' },
		{ id: 'installation', label: 'Install' },
		{ id: 'related-packages', label: 'Related packages' },
		{ id: 'pitfalls', label: 'Common pitfalls' },
		{ id: 'next-steps', label: 'Next steps' }
	]
});
