import { error } from '@sveltejs/kit';
import { getComponentById, getAllComponents } from '$docs/componentRegistry';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const comp = getComponentById(params.slug);
	if (!comp) {
		const available = getAllComponents().map((c) => c.id);
		error(404, {
			message: `Component "${params.slug}" not found. Available: ${available.slice(0, 10).join(', ')}${available.length > 10 ? '…' : ''}`
		});
	}

	const toc = [
		{ id: 'import', label: 'Import' },
		...(comp.useWhen.length > 0 || comp.avoidWhen.length > 0 ? [{ id: 'usage', label: 'Guidelines' }] : []),
		...(comp.props.length > 0 ? [{ id: 'props', label: 'Props' }] : []),
		{ id: 'example', label: 'Live example' }
	];

	return { comp, toc };
};