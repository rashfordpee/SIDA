import type { PageLoad } from './$types';

type View = 'authors' | 'developers';

export const load: PageLoad = ({ url }) => {
	const view: View = url.searchParams.get('view') === 'developers' ? 'developers' : 'authors';
	return {
		view,
		toc: [
			{ id: 'mental-model', label: 'The mental model' },
			{ id: 'spec-builder', label: 'Fill out the spec', tab: 'authors' },
			{ id: 'template', label: 'The product spec template', tab: 'developers' },
			{ id: 'agent-prompt', label: 'The agent prompt', tab: 'developers' },
			{ id: 'accent', label: 'Give your product its accent', tab: 'developers' },
			{ id: 'registration', label: 'What the agent does', tab: 'developers' },
			{ id: 'view-wiring', label: 'Wire your views', tab: 'developers' },
			{ id: 'not-included', label: 'What the package doesn’t include', tab: 'developers' }
		]
	};
};
