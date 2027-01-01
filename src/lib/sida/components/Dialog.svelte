<script lang="ts">
	import type { Snippet } from 'svelte';
	import { X } from '@lucide/svelte';
	import Button from './Button.svelte';
	import { lockScroll, unlockScroll } from '$lib/sida/foundation/scrollLock';

	interface Props {
		/** Whether it is visible (two-way) */
		open: boolean;
		/** The dialog title */
		title: string;
		/** The body content */
		children: Snippet;
		/** The footer button slot */
		actions?: Snippet;
		/** Runs when the dialog asks to close */
		onclose?: () => void;
		/** How wide: small, medium, large, or full */
		width?: 'sm' | 'md' | 'lg' | 'full';
		/** Accessible label for the close button */
		closeLabel?: string;
		/** tapping the backdrop closes (default). Set false when closing would
		 *  discard in-progress work (e.g. the image editor). Escape/X still close. */
		dismissOnOverlayTap?: boolean;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		open = $bindable(),
		title,
		children,
		actions,
		onclose,
		width = 'md',
		closeLabel = 'Close dialog',
		dismissOnOverlayTap = true,
		class: klass = ''
	}: Props = $props();

	let shown = $state(open);
	let reveal = $state(false);
	let panel = $state<HTMLElement>();
	let previouslyFocused: HTMLElement | null = null;

	$effect(() => {
		if (open) {
			lockScroll();
			shown = true;
			previouslyFocused = document.activeElement as HTMLElement | null;
			requestAnimationFrame(() => (reveal = true));
			return () => unlockScroll();
		} else {
			reveal = false;
			const t = setTimeout(() => {
				shown = false;
				previouslyFocused?.focus?.();
				previouslyFocused = null;
			}, 200);
			return () => clearTimeout(t);
		}
	});

	function autofocus() {
		// Focus the first focusable element inside the dialog so keyboard and
		// screen-reader users land in it on open.
		const query =
			'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
		const first = panel?.querySelector<HTMLElement>(query);
		(first ?? panel)?.focus();
	}

	$effect(() => {
		if (shown && reveal) autofocus();
	});

	function onKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') {
			close();
			return;
		}
		if (e.key !== 'Tab' || !panel) return;
		const focusables = Array.from(
			panel.querySelectorAll<HTMLElement>(
				'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
			)
		).filter((el) => !el.hasAttribute('disabled'));
		if (focusables.length === 0) return;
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

	const widthClass = $derived(
		{ sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', full: 'max-w-full' }[width]
	);

	function close() {
		open = false;
		onclose?.();
	}
</script>

<svelte:window onkeydown={onKeydown} />

{#if shown}
	<div class="fixed inset-0 z-50 flex items-end justify-center pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))] pl-4 pr-4 sm:items-center sm:p-5">
		<div
			class="absolute inset-0 bg-(--sida-surface-overlay) transition-opacity duration-base {reveal ? 'opacity-100' : 'opacity-0'}"
			onclick={() => {
				if (dismissOnOverlayTap) close();
			}}
			aria-hidden="true"
		></div>
		<div
			bind:this={panel}
			tabindex="-1"
			role="dialog"
			aria-modal="true"
			aria-label={title}
			class="relative flex max-h-[min(90dvh,44rem)] w-full {widthClass} flex-col overflow-hidden rounded-[var(--sida-radius-sm)] bg-panel shadow-lg transition-[transform,opacity] duration-base ease-standard {reveal ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0'} {klass}"
		>
			<header class="flex items-center gap-3 border-b border-line-subtle px-5 py-4">
				<h2 class="min-w-0 flex-1 break-words text-base font-semibold text-ink">{title}</h2>
				<button type="button" aria-label={closeLabel} onclick={close} class="-mr-3 flex size-11 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-state-hover hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)">
					<X size={18} aria-hidden="true" />
				</button>
			</header>
			<div class="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain break-words px-5 py-4" data-sida-scroll-lock-allow>{@render children()}</div>
			{#if actions}
				<footer class="flex flex-col-reverse gap-2 border-t border-line-subtle px-5 py-4 sm:flex-row sm:justify-end">
					{@render actions()}
				</footer>
			{/if}
		</div>
	</div>
{/if}