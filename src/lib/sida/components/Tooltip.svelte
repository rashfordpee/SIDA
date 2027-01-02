<script lang="ts">
	import { tick, untrack } from 'svelte';
	import type { Snippet } from 'svelte';
	import { resolveMenuHorizontal, resolveMenuPlacement } from '$lib/sida/foundation/menuPlacement';

	type Direction = 'top' | 'bottom' | 'left' | 'right';

	interface Props {
		/** The hint text */
		content: string;
		/** preferred horizontal alignment for top/bottom bubbles; clamped inside the viewport */
		placement?: 'center' | 'right' | 'left';
		/** preferred side of the trigger; flips when there is no viewport room */
		direction?: Direction;
		/** set false to suppress the tooltip (e.g. while a related menu is open) */
		show?: boolean;
		/** optional id on the tooltip element (e.g. for aria-describedby linkage) */
		tooltipId?: string;
		/** allow multi-line tooltip content (retained for API compat — content now always wraps) */
		wrap?: boolean;
		/** How big: small or medium */
		size?: 'sm' | 'md';
		/** Extra classes on the root element. */
		class?: string;
		/** The control it attaches to */
		children: Snippet;
	}

	let {
		content,
		placement = 'center',
		direction = 'top',
		show = true,
		tooltipId,
		size = 'sm',
		class: klass = '',
		children
	}: Props = $props();

	const MARGIN = 8;
	const VERTICAL_GAP = 8;
	const SIDE_GAP = 10;
	const CLOSE_DELAY = 150;

	let wrapEl = $state<HTMLElement>();
	let tipEl = $state<HTMLElement>();
	let live = $state<Direction>(untrack(() => direction));
	let positioned = $state(false);
	let panelLeft = $state(0);
	let panelTop = $state(0);
	let panelWidth = $state(0);
	let panelMaxHeight = $state(0);

	let hoverActive = $state(false);
	let hoverTrigger = $state(false);
	let hoverTip = $state(false);
	let focused = $state(false);
	let touchOpen = $state(false);
	let dismissed = $state(false);

	let closeTimer: ReturnType<typeof setTimeout> | null = null;
	let lastTouchAt = 0;
	let measureSeq = 0;

	const open = $derived(show && !dismissed && (hoverActive || focused || touchOpen));

	function portal(node: HTMLElement) {
		if (typeof document === 'undefined') return;
		document.body.appendChild(node);
		return {
			destroy() {
				node.remove();
			}
		};
	}

	function clearCloseTimer() {
		if (closeTimer !== null) {
			clearTimeout(closeTimer);
			closeTimer = null;
		}
	}

	function scheduleClose() {
		clearCloseTimer();
		closeTimer = setTimeout(() => {
			closeTimer = null;
			if (!hoverTrigger && !hoverTip) hoverActive = false;
		}, CLOSE_DELAY);
	}

	function onWrapEnter() {
		if (Date.now() - lastTouchAt < 500) return;
		clearCloseTimer();
		hoverTrigger = true;
		hoverActive = true;
		dismissed = false;
	}

	function onWrapLeave(event: MouseEvent) {
		const related = event.relatedTarget;
		if (wrapEl && related instanceof Node && wrapEl.contains(related)) return;
		hoverTrigger = false;
		if (!hoverTip) scheduleClose();
	}

	function onTipEnter() {
		clearCloseTimer();
		hoverTip = true;
		hoverActive = true;
		dismissed = false;
	}

	function onTipLeave(event: MouseEvent) {
		const related = event.relatedTarget;
		if (wrapEl && related instanceof Node && wrapEl.contains(related)) {
			hoverTrigger = true;
			hoverTip = false;
			clearCloseTimer();
			return;
		}
		hoverTip = false;
		hoverTrigger = false;
		scheduleClose();
	}

	function onFocusIn() {
		if (Date.now() - lastTouchAt < 500) return;
		focused = true;
		dismissed = false;
		clearCloseTimer();
	}

	function onFocusOut(event: FocusEvent) {
		const related = event.relatedTarget;
		if (wrapEl && related instanceof Node && wrapEl.contains(related)) return;
		focused = false;
	}

	function onPointerDown(event: PointerEvent) {
		if (event.pointerType === 'touch') lastTouchAt = Date.now();
	}

	function onWrapperClick(event: MouseEvent) {
		if (Date.now() - lastTouchAt >= 600) return;
		const target = event.target;
		if (tipEl && target instanceof Node && tipEl.contains(target)) return;
		touchOpen = !touchOpen;
		if (touchOpen) {
			dismissed = false;
			hoverActive = false;
			hoverTrigger = false;
			hoverTip = false;
			clearCloseTimer();
		}
	}

	function dismiss() {
		dismissed = true;
		hoverActive = false;
		hoverTrigger = false;
		hoverTip = false;
		touchOpen = false;
		clearCloseTimer();
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !open) return;
		event.preventDefault();
		event.stopPropagation();
		dismiss();
	}

	const sizeClass = $derived(size === 'sm' ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-sm');

	function caretClass(): string {
		switch (live) {
			case 'bottom':
				return 'left-1/2 bottom-full -ml-1 border-x-4 border-b-4 border-x-transparent border-b-inverse';
			case 'left':
				return 'top-1/2 right-0 -mr-1 border-y-4 border-r-4 border-y-transparent border-r-inverse';
			case 'right':
				return 'top-1/2 left-0 -ml-1 border-y-4 border-l-4 border-y-transparent border-l-inverse';
			default:
				return 'left-1/2 top-full -ml-1 border-x-4 border-t-4 border-x-transparent border-t-inverse';
		}
	}

	function place() {
		if (!tipEl || !wrapEl) return;
		const wrapRect = wrapEl.getBoundingClientRect();
		const tipRect = tipEl.getBoundingClientRect();
		const panelNaturalWidth = tipRect.width || tipEl.offsetWidth;
		const panelNaturalHeight = tipRect.height || tipEl.offsetHeight;
		const vv = window.visualViewport;
		const viewportWidth = vv?.width ?? window.innerWidth;
		const viewportHeight = vv?.height ?? window.innerHeight;
		const maxPanelWidth = Math.max(0, viewportWidth - MARGIN * 2);
		const maxPanelHeight = Math.max(0, viewportHeight - MARGIN * 2);

		let side: Direction = direction;
		let left = 0;
		let top = 0;
		let width = Math.min(panelNaturalWidth, maxPanelWidth);
		let maxHeight = maxPanelHeight;

		if (direction === 'top' || direction === 'bottom') {
			const placementResult = resolveMenuPlacement({
				prefer: direction === 'top' ? 'up' : 'down',
				triggerTop: wrapRect.top,
				triggerBottom: wrapRect.bottom,
				viewportHeight,
				panelHeight: panelNaturalHeight,
				maxHeight: maxPanelHeight,
				gap: VERTICAL_GAP
			});
			side = placementResult.openUp ? 'top' : 'bottom';
			maxHeight = placementResult.maxHeight;
			const height = Math.min(panelNaturalHeight, maxHeight);
			const horizontal = resolveMenuHorizontal({
				align: placement === 'left' ? 'left' : placement === 'right' ? 'right' : 'center',
				triggerLeft: wrapRect.left,
				triggerRight: wrapRect.right,
				viewportWidth,
				panelWidth: panelNaturalWidth,
				margin: MARGIN
			});
			width = horizontal.width;
			const viewportTop =
				side === 'top'
					? wrapRect.top - VERTICAL_GAP - height
					: wrapRect.bottom + VERTICAL_GAP;
			left = horizontal.left;
			top = viewportTop;
		} else {
			const widthCap = Math.min(panelNaturalWidth, maxPanelWidth);
			const leftSpace = Math.max(0, wrapRect.left - SIDE_GAP - MARGIN);
			const rightSpace = Math.max(0, viewportWidth - MARGIN - wrapRect.right - SIDE_GAP);
			const preferLeft = direction === 'left';
			const preferSpace = preferLeft ? leftSpace : rightSpace;
			const otherSpace = preferLeft ? rightSpace : leftSpace;
			if (preferSpace < widthCap && otherSpace > preferSpace) {
				side = preferLeft ? 'right' : 'left';
			}
			const available = side === 'left' ? leftSpace : rightSpace;
			width = Math.min(widthCap, available > 0 ? available : widthCap);
			const rawLeft =
				side === 'left' ? wrapRect.left - SIDE_GAP - width : wrapRect.right + SIDE_GAP;
			const horizontal = resolveMenuHorizontal({
				align: 'left',
				triggerLeft: rawLeft,
				triggerRight: rawLeft + width,
				viewportWidth,
				panelWidth: width,
				margin: MARGIN
			});
			left = horizontal.left;
			const height = Math.min(panelNaturalHeight, maxPanelHeight);
			const rawTop = wrapRect.top + (wrapRect.height - height) / 2;
			const vertical = resolveMenuHorizontal({
				align: 'left',
				triggerLeft: rawTop,
				triggerRight: rawTop + height,
				viewportWidth: viewportHeight,
				panelWidth: height,
				margin: MARGIN
			});
			top = vertical.left;
			width = horizontal.width;
		}

		live = side;
		panelLeft = left;
		panelTop = top;
		panelWidth = width;
		panelMaxHeight = maxHeight;
	}

	$effect(() => {
		const isOpen = open;
		void direction;
		void placement;
		void content;
		void size;
		if (!isOpen) {
			positioned = false;
			return;
		}
		const seq = ++measureSeq;
		positioned = false;
		void (async () => {
			await tick();
			await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
			if (seq !== measureSeq || !open) return;
			place();
			positioned = true;
		})();
		return () => {
			if (measureSeq === seq) measureSeq += 1;
		};
	});

	$effect(() => {
		if (!open) return;
		function reposition() {
			if (!tipEl || !wrapEl) return;
			place();
		}
		const vv = window.visualViewport;
		window.addEventListener('resize', reposition);
		window.addEventListener('scroll', reposition, true);
		vv?.addEventListener('resize', reposition);
		vv?.addEventListener('scroll', reposition);
		return () => {
			window.removeEventListener('resize', reposition);
			window.removeEventListener('scroll', reposition, true);
			vv?.removeEventListener('resize', reposition);
			vv?.removeEventListener('scroll', reposition);
		};
	});

	$effect(() => {
		if (!touchOpen) return;
		function onOutside(event: PointerEvent) {
			const target = event.target;
			if (wrapEl && target instanceof Node && wrapEl.contains(target)) return;
			if (tipEl && target instanceof Node && tipEl.contains(target)) return;
			touchOpen = false;
		}
		document.addEventListener('pointerdown', onOutside, true);
		return () => document.removeEventListener('pointerdown', onOutside, true);
	});
</script>

<svelte:window onkeydown={onKeydown} />

<!-- svelte-ignore a11y_no_static_element_interactions: the wrapper relays
     hover/focus for varied trigger content; the trigger keeps its own
     semantics and the bubble is role=tooltip -->
<!-- svelte-ignore a11y_click_events_have_key_events: click is only a touch
     tap toggle; keyboard users get focus/blur and Escape. -->
<span
	bind:this={wrapEl}
	class="group relative inline-flex {klass}"
	onmouseenter={onWrapEnter}
	onmouseleave={onWrapLeave}
	onfocusin={onFocusIn}
	onfocusout={onFocusOut}
	onpointerdown={onPointerDown}
	onclick={onWrapperClick}
>
	{@render children()}
	{#if open}
		<span
			role="tooltip"
			id={tooltipId}
			data-direction={live}
			bind:this={tipEl}
			use:portal
			onmouseenter={onTipEnter}
			onmouseleave={onTipLeave}
			class="pointer-events-auto fixed z-50 w-max overflow-hidden rounded-[var(--sida-radius-xs)] bg-inverse {sizeClass} font-medium break-words text-pretty text-on-contrast shadow-md transition-opacity duration-fast {positioned
				? 'opacity-100'
				: 'opacity-0'}"
			style:left={panelWidth > 0 ? `${panelLeft}px` : undefined}
			style:top={panelWidth > 0 ? `${panelTop}px` : undefined}
			style:width={panelWidth > 0 ? `${panelWidth}px` : undefined}
			style:max-height={panelMaxHeight > 0 ? `${panelMaxHeight}px` : undefined}
		>
			{content}
			<span aria-hidden="true" class="absolute {caretClass()}"></span>
		</span>
	{/if}
</span>
