<script lang="ts">
	import { Newspaper } from '@lucide/svelte';
	import Pill from '$lib/sida/components/Pill.svelte';

	interface Props {
		unread?: number;
		onopen?: () => void;
		/** responsive visibility applied to the button (e.g. lg:hidden, hidden lg:flex) */
		class?: string;
		/** which viewport edge the tab hugs by default; flips anchor, rounding and tooltip side */
		edge?: 'left' | 'right';
		/** when true the tab is dragged horizontally and snaps between the left and
		 *  right edges (mobile). When false it is dragged vertically (desktop). */
		sideDrag?: boolean;
		[key: string]: unknown;
	}

	let { unread = 0, onopen, class: klass = '', edge = 'right', sideDrag = false, ...rest }: Props = $props();

	const STORAGE_KEY = 'sida:infonet-tab-y';
	const SIDE_STORAGE_KEY = 'sida:infonet-tab-side';
	const TAB = 44;
	const MIN_TOP = 72; // below the 56px context bar with clearance
	const CLEAR = 16;
	const SNAP = 40; // horizontal drag distance that flips to the other edge
	const MAX_PULL = 96; // visual drag offset shown while pulling toward the other edge
	// Elements that genuinely need pointer/focus access, so the tab only moves
	// away from those instead of chasing every piece of static content.
	const INTERACTIVE =
		'a, button, input, select, textarea, [contenteditable], [tabindex]:not([tabindex="-1"]), [role="button"], [role="option"], [role="menuitem"], [role="menuitemradio"], [role="link"], [role="radio"], [role="checkbox"], [role="switch"], [role="tab"], label';

	let top = $state(0);
	let side = $state<'left' | 'right'>(initialSide());
	let tabEl = $state<HTMLElement>();
	let reduced = $state(false);

	// Initial side comes from the edge prop (never re-synced: after that the user
	// owns the side, and sideDrag stores their choice).
	function initialSide() {
		return edge === 'left' ? 'left' : 'right';
	}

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
		if (sideDrag) {
			const storedSide = localStorage.getItem(SIDE_STORAGE_KEY);
			if (storedSide === 'left' || storedSide === 'right') side = storedSide;
		}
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

	// Reduced motion: match the panel's motion-reduce treatment — no animated
	// repositioning or fade, the tab snaps instead of gliding.
	$effect(() => {
		if (typeof window === 'undefined') return;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reduced = mq.matches;
		const onChange = () => (reduced = mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	// Pointer Events (mouse, touch, pen). In sideDrag mode the tab is dragged
	// freely: vertically it repositions (clamped to the viewport), horizontally
	// it pulls and snaps to the opposite edge. Otherwise it is dragged
	// vertically. Clicking or pressing Enter/Space always opens InfoNET, so a
	// drag is never required.
	let dragging = $state(false);
	let startX = 0;
	let startY = 0;
	let startTop = 0;
	let dragX = $state(0);
	let moved = 0;

	function onPointerDown(e: PointerEvent) {
		dragging = true;
		moved = 0;
		startX = e.clientX;
		startY = e.clientY;
		startTop = top;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function onPointerMove(e: PointerEvent) {
		if (!dragging) return;
		const dx = e.clientX - startX;
		const dy = e.clientY - startY;
		moved = Math.max(moved, Math.abs(dx), Math.abs(dy));
		if (moved >= 4) hovering = false;
		top = clampTop(startTop + dy);
		if (sideDrag) dragX = Math.max(-MAX_PULL, Math.min(MAX_PULL, dx));
	}

	function onPointerUp() {
		if (!dragging) return;
		dragging = false;
		if (moved >= 4) {
			if (sideDrag) {
				if (Math.abs(dragX) >= SNAP) {
					side = side === 'left' ? 'right' : 'left';
					localStorage.setItem(SIDE_STORAGE_KEY, side);
				}
				dragX = 0;
			}
			localStorage.setItem(STORAGE_KEY, String(top));
			// Respect a deliberate drop: don't immediately re-nudge it elsewhere.
			nudgeCooldownUntil = performance.now() + 1500;
		} else {
			dragX = 0;
		}
	}

	function onPointerCancel() {
		if (!dragging) return;
		dragging = false;
		dragX = 0;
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
	const transition = $derived(
		reduced
			? 'none'
			: dragging
				? 'color var(--sida-duration-fast)'
				: 'top var(--sida-duration-base) var(--sida-ease-standard), transform var(--sida-duration-base) var(--sida-ease-standard), color var(--sida-duration-fast) var(--sida-ease-standard), opacity var(--sida-duration-fast) var(--sida-ease-standard)'
	);

	// ---- Auto-repositioning ------------------------------------------------
	// When the view changes or anything scrolls, an interactive element can end
	// up underneath the tab. Detect that and slide to the nearest clear spot.
	let raf = 0;
	let lastCheck = 0;
	let nudgeCooldownUntil = 0;

	function isBlocked(y: number) {
		if (!tabEl) return false;
		const rect = tabEl.getBoundingClientRect();
		const xs = [rect.left + 10, rect.left + rect.width / 2, rect.right - 10];
		const ys = [y + 6, y + TAB / 2, y + TAB - 6];
		const style = tabEl.style;
		style.visibility = 'hidden';
		try {
			return xs.some((x) =>
				ys.some((py) => {
					const el = document.elementFromPoint(x, py);
					if (!el) return false;
					const hit = (el as HTMLElement).closest?.(INTERACTIVE);
					return !!hit && hit !== tabEl;
				})
			);
		} finally {
			style.visibility = '';
		}
	}

	function findClear(y: number) {
		if (!isBlocked(y)) return y;
		const max = availableHeight() - TAB - CLEAR;
		const lo = MIN_TOP;
		const hi = Math.max(max, MIN_TOP);
		const span = Math.max(hi - lo, 0);
		let best = y;
		let bestDist = Infinity;
		for (let step = 16; step <= span + 16; step += 16) {
			for (const cand of [y + step, y - step]) {
				if (cand < lo || cand > hi) continue;
				if (!isBlocked(cand)) {
					const d = Math.abs(cand - y);
					if (d < bestDist) {
						bestDist = d;
						best = cand;
					}
				}
			}
			if (best !== y) break;
		}
		return best;
	}

	function scheduleAvoid() {
		if (dragging || typeof window === 'undefined' || !tabEl) return;
		const now = performance.now();
		if (now - lastCheck < 200) return;
		lastCheck = now;
		if (now < nudgeCooldownUntil) return;
		if (raf) return;
		raf = requestAnimationFrame(() => {
			raf = 0;
			if (dragging) return;
			const target = findClear(clampTop(top));
			if (Math.abs(target - top) > 0.5) {
				top = target;
				nudgeCooldownUntil = performance.now() + 600;
			}
		});
	}

	$effect(() => {
		if (typeof window === 'undefined') return;
		const onScroll = () => scheduleAvoid();
		const onResize = () => {
			top = clampTop(top);
			scheduleAvoid();
		};
		window.addEventListener('scroll', onScroll, true);
		window.addEventListener('resize', onResize);
		const vv = window.visualViewport;
		vv?.addEventListener('resize', onResize);
		vv?.addEventListener('scroll', onResize);
		const mo = new MutationObserver(() => scheduleAvoid());
		mo.observe(document.body, { childList: true, subtree: true });
		const t = setTimeout(() => scheduleAvoid(), 120);
		return () => {
			window.removeEventListener('scroll', onScroll, true);
			window.removeEventListener('resize', onResize);
			vv?.removeEventListener('resize', onResize);
			vv?.removeEventListener('scroll', onResize);
			mo.disconnect();
			clearTimeout(t);
			if (raf) cancelAnimationFrame(raf);
		};
	});
</script>

<button
	type="button"
	bind:this={tabEl}
	aria-label="Open InfoNET"
	onclick={onClick}
	onpointerdown={onPointerDown}
	onpointermove={onPointerMove}
	onpointerup={onPointerUp}
	onpointercancel={onPointerCancel}
	onpointerenter={showTip}
	onpointerleave={hideTip}
	onfocus={showTip}
	onblur={hideTip}
	style:top="{top}px"
	style:transform="translateX({dragX}px)"
	style:transition={transition}
	class="fixed z-30 flex size-11 {sideDrag ? 'cursor-grab active:cursor-grabbing' : 'cursor-ns-resize'} touch-none items-center justify-center border border-line-subtle bg-panel text-ink-secondary shadow-md hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {side === 'left' ? 'left-[env(safe-area-inset-left)] rounded-r-[var(--sida-radius-sm)] border-l-0' : 'right-[env(safe-area-inset-right)] rounded-l-[var(--sida-radius-sm)] border-r-0'} {klass}"
	{...rest}
>
	<Newspaper size={18} aria-hidden="true" />
	{#if unread > 0}
		<Pill tone="danger" variant="solid" size="xs" weight="bold" class="pointer-events-none absolute top-1 right-1">{unread}</Pill>
	{/if}
</button>

{#if hovering && !dragging}
	<span
		role="tooltip"
		class="sida-tooltip pointer-events-none fixed z-50 -translate-y-1/2 rounded-[var(--sida-radius-xs)] bg-inverse px-3 py-2 text-xs font-medium text-on-contrast shadow-md"
		style="top: {tipY}px; {side === 'left' ? 'left: 52px' : 'right: 52px'}"
	>{sideDrag ? 'InfoNET — click to open, drag to move (sideways switches edge)' : 'InfoNET — click to open, drag vertically to reposition'}</span>
{/if}
