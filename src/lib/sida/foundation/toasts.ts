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

function createToastStore() {
	const { subscribe, update } = writable<Toast[]>([]);

	function push(input: Omit<Toast, 'id'>, autoDismiss = true): string {
		const id = crypto.randomUUID();
		update((list) => [...list, { ...input, id }]);
		if (autoDismiss) {
			setTimeout(() => dismiss(id), 4200);
		}
		return id;
	}

	function dismiss(id: string) {
		update((list) => list.filter((t) => t.id !== id));
	}

	function clear() {
		update(() => []);
	}

	return { subscribe, push, dismiss, clear };
}

export const toasts = createToastStore();
