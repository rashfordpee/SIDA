<script lang="ts">
	import { X, TriangleAlert } from '@lucide/svelte';
	import { lockScroll, unlockScroll } from '$lib/sida/foundation/scrollLock';

	interface Props {
		/** Whether it is visible (two-way) */
		open?: boolean;
		/** The dialog title */
		title?: string;
		/** What is about to happen */
		description?: string;
		/** danger callout body (empty = hidden) */
		dangerNote?: string;
		/** word the user must type exactly to enable the confirm button */
		confirmWord?: string;
		/** The confirm button label */
		confirmLabel?: string;
		/** The cancel button label */
		cancelLabel?: string;
		/** Runs when confirmed */
		onConfirm?: () => void;
		/** Runs when cancelled */
		onCancel?: () => void;
		/** Footer button alignment on wide screens: end (default, right-aligned) or center */
		footerAlign?: 'end' | 'center';
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		open = $bindable(false),
		title = 'Delete record',
		description = 'This permanently removes the record and its audit trail from this workspace.',
		dangerNote = 'This action cannot be undone.',
		confirmWord = 'DELETE',
		confirmLabel = 'Delete permanently',
		cancelLabel = 'Cancel',
		onConfirm,
		onCancel,
		footerAlign = 'end',
		class: klass = ''
	}: Props = $props();

	let shown = $state(open);
	let reveal = $state(false);
	let panel = $state<HTMLElement>();
	let confirmInput = $state<HTMLInputElement>();
	let confirmation = $state('');
	let previouslyFocused: HTMLElement | null = null;

	const titleId = crypto.randomUUID();
	const descId = crypto.randomUUID();

	const match = $derived(confirmation.trim().toUpperCase() === confirmWord.toUpperCase());

	$effect(() => {
		if (open) {
			lockScroll();
			shown = true;
			previouslyFocused = document.activeElement as HTMLElement | null;
			requestAnimationFrame(() => {
				reveal = true;
				confirmInput?.focus();
			});
			return () => unlockScroll();
		} else {
			reveal = false;
			confirmation = '';
			const t = setTimeout(() => {
				shown = false;
				previouslyFocused?.focus?.();
				previouslyFocused = null;
			}, 200);
			return () => clearTimeout(t);
		}
	});

	function close() {
		open = false;
		onCancel?.();
	}

	function confirm() {
		if (!match) return;
		open = false;
		onConfirm?.();
	}

	function onKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') {
			close();
			return;
		}
		if (e.key !== 'Tab' || !panel) return;
		const focusables = Array.from(
			panel.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, select, textarea')
		).filter((el) => !el.hasAttribute('disabled'));
		if (!focusables.length) return;
		const first = focusables[0];
		const last = focusables[focusables.length - 1];
		const active = document.activeElement;
		if (e.shiftKey && (active === first || !panel.contains(active))) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && active === last) {
			e.preventDefault();
			first.focus();
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />

{#if shown}
	<div class="fixed inset-0 z-50 flex items-end justify-center pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))] pl-4 pr-4 sm:items-center sm:p-5">
		<div
			class="absolute inset-0 bg-(--sida-surface-overlay) transition-opacity duration-base {reveal ? 'opacity-100' : 'opacity-0'}"
			onclick={close}
			aria-hidden="true"
		></div>
		<div
			bind:this={panel}
			tabindex="-1"
			role="alertdialog"
			aria-modal="true"
			aria-labelledby={titleId}
			aria-describedby={descId}
			class="relative flex max-h-full w-full max-w-md flex-col rounded-[var(--sida-radius-sm)] bg-panel shadow-lg transition-[transform,opacity] duration-base ease-standard {reveal ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0'} {klass}"
		>
			<header class="flex items-start gap-3 border-b border-line-subtle px-5 py-4">
				<div class="min-w-0 flex-1">
					<h2 id={titleId} class="break-words text-base font-semibold text-ink">{title}</h2>
					<p id={descId} class="mt-1 break-words text-sm leading-relaxed text-ink-secondary">{description}</p>
				</div>
				<button
					type="button"
					aria-label="Close dialog"
					onclick={close}
					class="flex size-11 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-state-hover hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<X class="size-4" aria-hidden="true" />
				</button>
			</header>

			<div class="flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-y-auto break-words px-5 py-4">
				{#if dangerNote}
					<div class="flex items-start gap-2.5 rounded-[var(--sida-radius-xs)] border border-danger/30 bg-danger-subtle px-3 py-2.5 text-sm text-danger">
						<TriangleAlert class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
						<p class="break-words leading-relaxed">{dangerNote}</p>
					</div>
				{/if}

				<label class="block text-sm font-medium text-ink">
					Type <span class="font-mono text-danger">{confirmWord}</span> to confirm
					<input
						bind:this={confirmInput}
						bind:value={confirmation}
						type="text"
						autocomplete="off"
						placeholder={confirmWord}
						class="mt-1.5 block min-h-11 w-full rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas px-3 py-2 text-[16px] text-ink placeholder:text-ink-tertiary transition focus:border-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
					/>
				</label>
			</div>

			<footer class="flex flex-col-reverse gap-2 border-t border-line-subtle px-5 py-4 sm:flex-row {footerAlign === 'center' ? 'sm:justify-center' : 'sm:justify-end'}">
				<button
					type="button"
					onclick={close}
					class="inline-flex min-h-[44px] select-none items-center justify-center whitespace-nowrap rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas px-4 text-sm font-medium text-ink transition hover:bg-elevated active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					<span class="truncate">{cancelLabel}</span>
				</button>
				<button
					type="button"
					disabled={!match}
					onclick={confirm}
					class="inline-flex min-h-[44px] select-none items-center justify-center whitespace-nowrap rounded-[var(--sida-radius-xs)] bg-danger px-4 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 active:brightness-90 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					<span class="truncate">{confirmLabel}</span>
				</button>
			</footer>
		</div>
	</div>
{/if}
