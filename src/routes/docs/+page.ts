import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'installation', label: 'Installation' },
		{ id: 'principles', label: 'Principles' },
		{ id: 'components', label: 'Components' }
	]
});