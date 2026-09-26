import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'mental-model', label: 'The mental model' },
		{ id: 'template', label: 'The product spec template' },
		{ id: 'agent-prompt', label: 'The agent prompt' },
		{ id: 'accent', label: 'Give your product its accent' },
		{ id: 'registration', label: 'What the agent does' },
		{ id: 'view-wiring', label: 'Wire your views' },
		{ id: 'not-included', label: 'What the package doesn’t include' }
	]
});
