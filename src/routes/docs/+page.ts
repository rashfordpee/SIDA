import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'what-is-sida', label: 'Overview' },
		{ id: 'install', label: 'Install' },
		{ id: 'update', label: 'Update' },
		{ id: 'sveltekit', label: 'SvelteKit setup' },
		{ id: 'components', label: 'Components' },
		{ id: 'stats', label: 'At a glance' },
		{ id: 'migration', label: 'Migration notes' },
		{ id: 'go-deeper', label: 'Go deeper' }
	]
});
