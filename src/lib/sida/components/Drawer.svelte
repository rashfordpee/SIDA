<script lang="ts">
	import type { Snippet } from 'svelte';
	import { X } from '@lucide/svelte';
	import { lockScroll, unlockScroll } from '$lib/sida/foundation/scrollLock';

	interface Props {
		/** Whether it is visible (two-way) */
		open: boolean;
		/** The body content */
		children: Snippet;
		/** The drawer title */
		title?: string;
		/** Runs when it asks to close */
		onclose?: () => void;
		/** Which edge it slides from */
		position?: 'left' | 'right' | 'bottom';
		/** How wide: small, medium, or large */
		width?: 'sm' | 'md' | 'lg';
		/** Accessible label for the close button */
		closeLabel?: string;
		/** classes applied to the scrollable body (defaults to p-4) */
		bodyClass?: string;
		/** optional pinned footer below the scrolling body */
		footer?: Snippet;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		open = $bindable(),
		children,
		title = '',
		onclose,
		position = 'left',
		width = 'md',
		closeLabel,
		bodyClass = 'p-4',
		footer,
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
			// Wait a frame so the panel can mount before transitioning in.
			requestAnimationFrame(() => (reveal = true));
			return () => unlockScroll();
		} else {
			reveal = false;
			const t = setTimeout(() => {
				shown = false;
				previouslyFocused?.focus?.();
				previouslyFocused = null;
			}, 260);
			return () => clearTimeout(t);
		}
	});

	function autofocus() {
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

	function close() {
		open = false;
		onclose?.();
	}

	const widthClass = $derived(
		{ sm: 'w-[min(20rem,92vw)]', md: 'w-[min(24rem,92vw)]', lg: 'w-[min(32rem,92vw)]' }[width]
	);

	const positionClass = $derived(
		{
			left: `inset-y-0 left-0 ${widthClass}`,
			right: `inset-y-0 right-0 ${widthClass}`,
			bottom:
				'inset-x-0 bottom-0 rounded-t-[var(--sida-radius-sm)] max-h-[85vh] supports-[height:100dvh]:max-h-[85dvh]'
		}[position]
	);

	const slideIn = $derived(
		position === 'bottom'
			? reveal
				? 'translate-y-0'
				: 'translate-y-full'
			: position === 'right'
				? reveal
					? 'translate-x-0'
					: 'translate-x-full'
				: reveal
					? 'translate-x-0'
					: '-translate-x-full'
	);
</script>

<svelte:window onkeydown={onKeydown} />

{#if shown}
	<div
		class="fixed inset-0 z-40 bg-(--sida-surface-overlay) transition-opacity duration-base {reveal ? 'opacity-100' : 'opacity-0'}"
		onclick={close}
		aria-hidden="true"
	></div>
<div
		bind:this={panel}
		tabindex="-1"
		role="dialog"
		aria-modal="true"
		aria-label={title}
		class="fixed z-50 flex flex-col bg-panel pt-[env(safe-area-inset-top)] shadow-lg transition-transform duration-base ease-standard {positionClass} {slideIn} {klass}"
	>
		<header class="flex items-center gap-3 border-b border-line-subtle px-4 py-3">
			<h2 class="flex-1 truncate text-base font-semibold text-ink">{title}</h2>
			<button
				type="button"
				aria-label={closeLabel ?? `Close ${title}`}
				onclick={close}
				class="-mr-3 flex size-11 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-state-hover hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<X size={18} aria-hidden="true" />
			</button>
		</header>
		<div class="drawer-body min-w-0 flex-1 overflow-y-auto overscroll-contain break-words [scrollbar-gutter:stable] {bodyClass}" data-sida-scroll-lock-allow>{@render children()}</div>
		{#if footer}
			<footer data-sida-drawer-footer class="shrink-0 border-t border-line-subtle bg-panel px-4 py-3">{@render footer()}</footer>
		{/if}
	</div>
{/if}

<!-- Drawer scroll region always uses the SIDA restrained scrollbar, matching the
     desktop rails — independent of the pointer type, so a touch-first drawer never
     falls back to a chunky native scrollbar. -->
<style>
	.drawer-body {
		scrollbar-width: thin;
		scrollbar-color: var(--sida-scrollbar-thumb) transparent;
	}
	.drawer-body::-webkit-scrollbar {
		width: 6px;
		height: 6px;
	}
	.drawer-body::-webkit-scrollbar-track {
		background: transparent;
	}
	.drawer-body::-webkit-scrollbar-thumb {
		background-color: var(--sida-scrollbar-thumb);
		border-radius: 3px;
	}
	.drawer-body::-webkit-scrollbar-thumb:hover {
		background-color: var(--sida-scrollbar-thumb-hover);
	}
</style>