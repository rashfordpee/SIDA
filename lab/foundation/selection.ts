import { writable } from 'svelte/store';
import { candidateById } from '$lab/registry';

/**
 * Selected candidate ids, in insertion order. Persisted locally so a page
 * refresh never loses the audition work. This persistence belongs ONLY to
 * the Component Lab — it is not introduced into production state architecture.
 *
 * Retired/merged candidate ids are dropped on read so a stale selection never
 * breaks the Lab; the manifest builders already skip unknown ids.
 */
const KEY = 'sida:lab:selection';

function read(): string[] {
	if (typeof localStorage === 'undefined') return [];
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		const list = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
		return list.filter((id) => candidateById(id) !== undefined);
	} catch {
		return [];
	}
}

export const labSelection = writable<string[]>(read());

if (typeof window !== 'undefined') {
	labSelection.subscribe((list) => {
		try {
			localStorage.setItem(KEY, JSON.stringify(list));
		} catch {
			/* storage may be unavailable (private mode) — ignore */
		}
	});
}

export function isSelected(id: string): boolean {
	let found = false;
	labSelection.subscribe((list) => {
		if (list.includes(id)) found = true;
	})();
	return found;
}

export function toggleSelection(id: string) {
	labSelection.update((list) =>
		list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
	);
}

export function removeSelection(id: string) {
	labSelection.update((list) => list.filter((x) => x !== id));
}

export function clearSelection() {
	labSelection.set([]);
}