import { writable } from 'svelte/store';

export type ToastTone = 'success' | 'information' | 'warning' | 'danger' | 'neutral';
export type ToastVariant = 'rounded' | 'sharp';

export interface Toast {
	id: string;
	title: string;
	description?: string;
	tone: ToastTone;
	variant?: ToastVariant;
	/** optional action button (e.g. "Review", "Copy reference") */
	actionLabel?: string;
	/** fired when the action button is clicked */
	onAction?: () => void;
}

/** Shared timeout for auto-dismissed toasts and their depleting progress bar. */
export const TOAST_AUTO_DISMISS_MS = 4200;

const autoDismissMeta = new Map<string, boolean>();
const exitHandlers = new Map<string, () => void>();

/** Internal: whether a toast auto-dismisses (defaults to true). */
export function isToastAutoDismiss(id: string): boolean {
	return autoDismissMeta.get(id) ?? true;
}

/** Internal: lets the mounted toast item run its exit motion before removal. */
export function registerToastExit(id: string, handler: () => void): () => void {
	exitHandlers.set(id, handler);
	return () => {
		if (exitHandlers.get(id) === handler) exitHandlers.delete(id);
	};
}

/** Internal: removes a toast from the store once its exit motion has finished. */
export function finalizeToastDismiss(id: string): void {
	exitHandlers.delete(id);
	autoDismissMeta.delete(id);
	updateList((list) => list.filter((t) => t.id !== id));
}

const { subscribe, update } = writable<Toast[]>([]);

function updateList(fn: (list: Toast[]) => Toast[]) {
	update(fn);
}

function createToastStore() {
	function push(input: Omit<Toast, 'id'>, autoDismiss = true): string {
		const id = crypto.randomUUID();
		autoDismissMeta.set(id, autoDismiss);
		updateList((list) => [...list, { ...input, id }]);
		return id;
	}

	function dismiss(id: string) {
		const requestExit = exitHandlers.get(id);
		if (requestExit) {
			requestExit();
			return;
		}
		finalizeToastDismiss(id);
	}

	function clear() {
		autoDismissMeta.clear();
		exitHandlers.clear();
		update(() => []);
	}

	return { subscribe, push, dismiss, clear };
}

export const toasts = createToastStore();
