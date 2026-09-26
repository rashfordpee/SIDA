import { writable } from 'svelte/store';
import type { LabFamilyId, LabUi } from './types';

/**
 * Transient lab UI state (search query + the single active family + a candidate
 * to flash). In-memory only — not persisted; refresh resets browsing state but
 * keeps selections and preview settings.
 */
export const labUi = writable<LabUi>({ query: '', family: 'inputs', focusCandidate: null });

/** Switch the main workspace to a family (clears any pending candidate flash). */
export function openFamily(family: LabFamilyId) {
	labUi.update((u) => ({ ...u, family, focusCandidate: null }));
}

/** Request the card for `id` be scrolled to and briefly emphasised. */
export function focusCandidate(id: string) {
	labUi.update((u) => ({ ...u, focusCandidate: id }));
}

/** Clear the candidate flash after the emphasis window. */
export function clearFocus() {
	labUi.update((u) => ({ ...u, focusCandidate: null }));
}