import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'dashboard-shell', label: 'Dashboard shell (props-driven)' },
		{ id: 'shell', label: 'The Shell export' },
		{ id: 'prerequisites', label: 'Prerequisites' },
		{ id: 'usage', label: 'Usage' },
		{ id: 'kit-props', label: 'Landing & kit props' },
		{ id: 'capabilities', label: 'What you might miss' },
		{ id: 'reference', label: 'Kit reference' }
	]
});
