import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [{ id: 'components', label: 'Components' }]
});
