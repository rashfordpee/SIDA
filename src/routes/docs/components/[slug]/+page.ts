import { error } from '@sveltejs/kit';
import { getComponentById, getAllComponents, getComponentsByCategory } from '$docs/componentRegistry';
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

	const ordered = getComponentsByCategory().flatMap((group) => group.components);
	const index = ordered.findIndex((item) => item.id === comp.id);
	const prev =
		index > 0 ? { id: ordered[index - 1].id, name: ordered[index - 1].name } : null;
	const next =
		index >= 0 && index < ordered.length - 1
			? { id: ordered[index + 1].id, name: ordered[index + 1].name }
			: null;

	return { comp, toc, prev, next };
};