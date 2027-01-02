<script lang="ts">
	import { onDestroy, tick, untrack } from 'svelte';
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
		/** Hover-enter delay in milliseconds (default 100); focus and touch open immediately */
		enterDelayMs?: number;
		/** optional id override for the tooltip element (also used by aria-describedby) */
		tooltipId?: string;
		/** allow multi-line tooltip content (retained for API compat — bubble sizes to max-content) */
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
		enterDelayMs = 100,
		tooltipId,
		size = 'sm',
		class: klass = '',
		children
	}: Props = $props();

	const MARGIN = 8;
	const VERTICAL_GAP = 8;
	const SIDE_GAP = 10;
	const CLOSE_DELAY = 150;
	const CARET_INSET = 8;
	const autoId = `sida-tooltip-${crypto.randomUUID()}`;
	const resolvedId = $derived(tooltipId ?? autoId);

	let wrapEl = $state<HTMLElement>();
	let tipEl = $state<HTMLElement>();
	let live = $state<Direction>(untrack(() => direction));
	let positioned = $state(false);
	let panelLeft = $state(0);
	let panelTop = $state(0);
	let panelWidth = $state(0);
	let panelMaxHeight = $state(0);
	let caretLeft = $state<number | null>(null);

	let hoverActive = $state(false);
	let hoverTrigger = $state(false);
	let hoverTip = $state(false);
	let focused = $state(false);
	let touchOpen = $state(false);
	let dismissed = $state(false);

	let closeTimer: ReturnType<typeof setTimeout> | null = null;
	let openTimer: ReturnType<typeof setTimeout> | null = null;
	let lastTouchAt = 0;
	let measureSeq = 0;
	let ariaSeq = 0;
	let restoreAria: (() => void) | null = null;
	let focusFromMouse = false;

	const open = $derived(show && !dismissed && (hoverActive || focused || touchOpen));

	onDestroy(() => {
		clearCloseTimer();
		clearOpenTimer();
	});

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

	function clearOpenTimer() {
		if (openTimer !== null) {
			clearTimeout(openTimer);
			openTimer = null;
		}
	}

	function scheduleClose() {
		clearCloseTimer();
		closeTimer = setTimeout(() => {
			closeTimer = null;
			if (!hoverTrigger && !hoverTip) hoverActive = false;
		}, CLOSE_DELAY);
	}

	function scheduleOpen() {
		clearOpenTimer();
		openTimer = setTimeout(() => {
			openTimer = null;
			if (hoverTrigger) hoverActive = true;
		}, Math.max(0, enterDelayMs));
	}

	function onWrapEnter() {
		if (Date.now() - lastTouchAt < 500) return;
		clearCloseTimer();
		hoverTrigger = true;
		dismissed = false;
		if (!hoverActive) scheduleOpen();
	}

	function onWrapLeave(event: MouseEvent) {
		const related = event.relatedTarget;
		if (wrapEl && related instanceof Node && wrapEl.contains(related)) return;
		clearOpenTimer();
		hoverTrigger = false;
		if (!hoverTip && hoverActive) scheduleClose();
	}

	function onTipEnter() {
		clearCloseTimer();
		clearOpenTimer();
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
		if (hoverActive) scheduleClose();
	}

	function onFocusIn() {
		if (focusFromMouse) {
			focusFromMouse = false;
			return;
		}
		if (Date.now() - lastTouchAt < 500) return;
		focused = true;
		dismissed = false;
		clearCloseTimer();
	}

	function onFocusOut(event: FocusEvent) {
		focusFromMouse = false;
		const related = event.relatedTarget;
		if (wrapEl && related instanceof Node && wrapEl.contains(related)) return;
		focused = false;
	}

	function onMouseDown(event: MouseEvent) {
		if (event.button === 0) focusFromMouse = true;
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
			clearOpenTimer();
		}
	}

	function dismiss() {
		dismissed = true;
		hoverActive = false;
		hoverTrigger = false;
		hoverTip = false;
		touchOpen = false;
		clearCloseTimer();
		clearOpenTimer();
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !open) return;
		if (event.isComposing || event.keyCode === 229) return;
		event.preventDefault();
		event.stopPropagation();
		dismiss();
	}

	const sizeClass = $derived(size === 'sm' ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-sm');

	function caretClass(): string {
		switch (live) {
			case 'bottom':
				return 'bottom-full border-x-4 border-b-4 border-x-transparent border-b-inverse';
			case 'left':
				return 'top-1/2 right-0 -mr-1 border-y-4 border-r-4 border-y-transparent border-r-inverse';
			case 'right':
				return 'top-1/2 left-0 -ml-1 border-y-4 border-l-4 border-y-transparent border-l-inverse';
			default:
				return 'top-full border-x-4 border-t-4 border-x-transparent border-t-inverse';
		}
	}

	function place() {
		if (!tipEl || !wrapEl) return;
		const wrapRect = wrapEl.getBoundingClientRect();
		const tipRect = tipEl.getBoundingClientRect();
		const panelNaturalWidth = tipRect.width || tipEl.offsetWidth;
		const panelNaturalHeight = tipRect.height || tipEl.offsetHeight;
		const viewportWidth = window.innerWidth;
		const viewportHeight = window.innerHeight;
		const maxPanelHeight = Math.max(0, viewportHeight - MARGIN * 2);
		const triggerCenterX = wrapRect.left + wrapRect.width / 2;

		let side: Direction = direction;
		let left = 0;
		let top = 0;
		let width = panelNaturalWidth;
		let maxHeight = maxPanelHeight;
		let caret: number | null = null;

		const placeVertical = (preferred: 'up' | 'down') => {
			const placementResult = resolveMenuPlacement({
				prefer: preferred,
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
				margin: MARGIN,
				preserveWidth: true
			});
			width = horizontal.width;
			const viewportTop =
				side === 'top'
					? wrapRect.top - VERTICAL_GAP - height
					: wrapRect.bottom + VERTICAL_GAP;
			left = horizontal.left;
			top = viewportTop;
			const maxCaret = Math.max(CARET_INSET, width - CARET_INSET);
			caret = Math.min(Math.max(triggerCenterX - left, CARET_INSET), maxCaret) - 4;
		};

		if (direction === 'top' || direction === 'bottom') {
			placeVertical(direction === 'top' ? 'up' : 'down');
		} else {
			const preferredLeft = direction === 'left';
			const leftPos = wrapRect.left - SIDE_GAP - panelNaturalWidth;
			const rightPos = wrapRect.right + SIDE_GAP;
			const fitsLeft = leftPos >= MARGIN;
			const fitsRight = rightPos + panelNaturalWidth <= viewportWidth - MARGIN;
			const preferredFits = preferredLeft ? fitsLeft : fitsRight;
			const otherFits = preferredLeft ? fitsRight : fitsLeft;

			if (preferredFits || otherFits) {
				side = preferredFits ? direction : preferredLeft ? 'right' : 'left';
				width = panelNaturalWidth;
				left = side === 'left' ? leftPos : rightPos;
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
				caret = null;
			} else {
				// Neither side fits: fall back below, or above when that has more room.
				placeVertical('down');
			}
		}

		live = side;
		panelLeft = left;
		panelTop = top;
		panelWidth = width;
		panelMaxHeight = maxHeight;
		caretLeft = caret;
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
			if (typeof document !== 'undefined' && document.fonts?.ready) {
				void document.fonts.ready.then(() => {
					if (seq === measureSeq && open) place();
				});
			}
		})();
		return () => {
			if (measureSeq === seq) measureSeq += 1;
		};
	});

	$effect(() => {
		const isOpen = open;
		const id = resolvedId;
		if (!wrapEl) return;
		const seq = ++ariaSeq;
		void tick().then(() => {
			if (seq !== ariaSeq || !wrapEl) return;
			const controls = Array.from(
				wrapEl.querySelectorAll<HTMLElement>(
					'button, a[href], input, select, textarea, [tabindex], [role="button"], [role="link"]'
				)
			);
			const targets = controls.length
				? controls
				: Array.from(wrapEl.children).filter(
						(child): child is HTMLElement => child instanceof HTMLElement
					);
			const restores: Array<() => void> = [];
			for (const el of targets) {
				const describedby = el.getAttribute('aria-describedby');
				const tokens = (describedby ?? '')
					.split(/\s+/)
					.filter((token) => token && token !== id);
				if (isOpen) tokens.push(id);
				if (tokens.length) el.setAttribute('aria-describedby', tokens.join(' '));
				else el.removeAttribute('aria-describedby');
				restores.push(() => {
					if (describedby === null) el.removeAttribute('aria-describedby');
					else el.setAttribute('aria-describedby', describedby);
				});
				if (!el.hasAttribute('aria-expanded')) {
					el.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
					restores.push(() => el.removeAttribute('aria-expanded'));
				}
			}
			restoreAria = () => {
				for (const restore of restores) restore();
			};
		});
		return () => {
			ariaSeq += 1;
			restoreAria?.();
			restoreAria = null;
		};
	});

	$effect(() => {
		if (!open) return;
		window.addEventListener('keydown', onKeydown, true);
		return () => window.removeEventListener('keydown', onKeydown, true);
	});

	$effect(() => {
		if (!open) return;
		function reposition() {
			place();
		}
		window.addEventListener('resize', reposition);
		window.addEventListener('scroll', reposition, true);
		return () => {
			window.removeEventListener('resize', reposition);
			window.removeEventListener('scroll', reposition, true);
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
	onmousedown={onMouseDown}
	onfocusin={onFocusIn}
	onfocusout={onFocusOut}
	onpointerdown={onPointerDown}
	onclick={onWrapperClick}
>
	{@render children()}
	{#if open}
		<span
			role="tooltip"
			id={resolvedId}
			data-direction={live}
			bind:this={tipEl}
			use:portal
			onmouseenter={onTipEnter}
			onmouseleave={onTipLeave}
			class="pointer-events-auto fixed z-50 w-max overflow-hidden rounded-[var(--sida-radius-xs)] bg-inverse {sizeClass} font-medium break-words text-pretty text-on-contrast shadow-md transition-opacity duration-fast {positioned
				? 'opacity-100'
				: 'invisible opacity-0'}"
			style:left={panelWidth > 0 ? `${panelLeft}px` : undefined}
			style:top={panelWidth > 0 ? `${panelTop}px` : undefined}
			style:max-height={panelMaxHeight > 0 ? `${panelMaxHeight}px` : undefined}
		>
			{content}
			<span
				aria-hidden="true"
				class="absolute {caretClass()}"
				style:left={caretLeft !== null ? `${caretLeft}px` : undefined}
			></span>
		</span>
	{/if}
</span>
