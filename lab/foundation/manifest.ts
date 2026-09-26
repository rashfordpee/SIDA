import { families, candidateById } from '$lab/registry';

/**
 * Builds the human-readable selection manifest that can be pasted back into
 * OpenCode later. No implementation code is generated — only the audited
 * selection itself.
 */
export function buildManifest(selected: string[]): string {
	const lines: string[] = ['SIDA Component Selection', ''];
	for (const family of families) {
		const ids = selected.filter((id) => candidateById(id)?.family === family.id);
		if (ids.length === 0) continue;
		lines.push(family.label);
		for (const id of ids) {
			const meta = candidateById(id);
			if (meta) lines.push(`- ${id} — ${meta.name}`);
		}
		lines.push('');
	}
	return lines.join('\n').trimEnd();
}

export function buildManifestJson(selected: string[]): string {
	const groups: Array<{ family: string; candidates: Array<{ id: string; name: string }> }> = [];
	for (const family of families) {
		const ids = selected.filter((id) => candidateById(id)?.family === family.id);
		if (ids.length === 0) continue;
		groups.push({
			family: family.label,
			candidates: ids.map((id) => {
				const meta = candidateById(id)!;
				return { id, name: meta.name };
			})
		});
	}
	return JSON.stringify({ manifest: 'sida-component-selection', families: groups }, null, 2);
}