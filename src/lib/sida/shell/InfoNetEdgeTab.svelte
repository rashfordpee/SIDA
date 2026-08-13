<script lang="ts">
	import { Newspaper } from 'lucide-svelte';

	interface Props {
		unread?: number;
		onopen?: () => void;
		/** responsive visibility applied to the button (e.g. lg:hidden, hidden lg:flex) */
		class?: string;
	}

	let { unread = 0, onopen, class: klass = '' }: Props = $props();

	const STORAGE_KEY = 'sida:infonet-tab-y';
	const TAB = 44;
	const MIN_TOP = 72; // below the 56px context bar with clearance
	const CLEAR = 16;

	let top = $state(0);

	// Clamp against the visible viewport height so the tab never sits under the
	// software keyboard (visualViewport shrinks while window.innerHeight stays).
	function availableHeight() {
		const vv = typeof window !== 'undefined' ? window.visualViewport : undefined;
		if (vv && vv.height < window.innerHeight) return vv.height;
		return window.innerHeight;
	}

	function clampTop(v: number) {
		const max = availableHeight() - TAB - CLEAR;
		return Math.min(Math.max(v, MIN_TOP), Math.max(max, MIN_TOP));
	}

	$effect(() => {
		if (typeof window === 'undefined') return;
		const stored = Number(localStorage.getItem(STORAGE_KEY) ?? '');
		top = Number.isFinite(stored) && stored > 0 ? clampTop(stored) : clampTop((availableHeight() - TAB) / 2);
		const onResize = () => (top = clampTop(top));
		window.addEventListener('resize', onResize);
		const vv = window.visualViewport;
		vv?.addEventListener('resize', onResize);
		vv?.addEventListener('scroll', onResize);
		return () => {
			window.removeEventListener('resize', onResize);
			vv?.removeEventListener('resize', onResize);
			vv?.removeEventListener('scroll', onResize);
		};
	});

	// Vertical-only dragging via Pointer Events (mouse, touch, pen). Clicking or
	// pressing Enter/Space always opens InfoNET, so dragging is never required.
	let dragging = $state(false);
	let startY = 0;
	let startTop = 0;
	let moved = 0;

	function onPointerDown(e: PointerEvent) {
		dragging = true;
		moved = 0;
		startY = e.clientY;
		startTop = top;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function onPointerMove(e: PointerEvent) {
		if (!dragging) return;
		const dy = e.clientY - startY;
		moved = Math.max(moved, Math.abs(dy));
		if (moved >= 4) hovering = false;
		top = clampTop(startTop + dy);
	}

	function onPointerUp() {
		if (!dragging) return;
		dragging = false;
		if (moved >= 4) localStorage.setItem(STORAGE_KEY, String(top));
	}

	function onClick() {
		if (moved < 4) onopen?.();
	}

	// Hover/focus hint. Repeats the drag affordance explicitly (a thin edge tab
	// does not communicate it) and the click-to-open action; the native title is
	// removed so only this one label ever appears.
	let hovering = $state(false);
	function showTip() {
		if (!dragging) hovering = true;
	}
	function hideTip() {
		hovering = false;
	}
	const tipY = $derived(top + TAB / 2);
</script>

<button
	type="button"
	aria-label="Open InfoNET"
	onclick={onClick}
	onpointerdown={onPointerDown}
	onpointermove={onPointerMove}
	onpointerup={onPointerUp}
	onpointercancel={onPointerUp}
	onpointerenter={showTip}
	onpointerleave={hideTip}
	onfocus={showTip}
	onblur={hideTip}
	style:top="{top}px"
	class="fixed right-0 z-30 flex size-11 cursor-ns-resize touch-none items-center justify-center rounded-l-[var(--sida-radius-sm)] border border-r-0 border-line-subtle bg-panel text-ink-secondary shadow-md transition-colors hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {klass}"
>
	<Newspaper size={18} aria-hidden="true" />
	{#if unread > 0}
		<span class="pointer-events-none absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-xs font-bold text-white">{unread}</span>
	{/if}
</button>

{#if hovering && !dragging}
	<span
		role="tooltip"
		class="pointer-events-none fixed z-50 -translate-y-1/2 rounded-[var(--sida-radius-xs)] bg-inverse px-3 py-2 text-xs font-medium text-on-contrast shadow-md"
		style="top: {tipY}px; right: 52px"
	>InfoNET — click to open, drag vertically to reposition</span>
{/if}