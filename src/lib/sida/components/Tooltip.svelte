<script lang="ts">
	import { tick } from 'svelte';
	import type { Snippet } from 'svelte';

	type Direction = 'top' | 'bottom' | 'left' | 'right';

	interface Props {
		/** The hint text */
		content: string;
		/** horizontal alignment for top/bottom bubbles; forced center for side bubbles */
		placement?: 'center' | 'right' | 'left';
		/** side of the trigger the bubble appears on */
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

	const opposite: Record<Direction, Direction> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

	let open = $state(false);
	let live = $state<Direction>('top');
	let positioned = $state(false);
	let tipEl = $state<HTMLElement>();
	let hovering = $state(false);

	// Re-run the reveal when suppression lifts mid-hover (e.g. a menu that
	// set show=false closes while the pointer never left the trigger).
	$effect(() => {
		if (show && hovering && !open) void reveal();
	});

	const isSide = $derived(live === 'left' || live === 'right');

	function edgeClass(): string {
		if (live === 'bottom') return `top-full mt-2 ${alignX()}`;
		if (live === 'left') return 'right-full top-1/2 mr-2.5 -translate-y-1/2';
		if (live === 'right') return 'left-full top-1/2 ml-2.5 -translate-y-1/2';
		return `bottom-full mb-2 ${alignX()}`;
	}

	function alignX(): string {
		if (isSide) return '';
		return placement === 'right' ? 'right-0' : placement === 'left' ? 'left-0' : 'left-1/2 -translate-x-1/2';
	}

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

	const sizeClass = $derived(size === 'sm' ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-sm');

	const MARGIN = 8;

	function overflows(rect: DOMRect): boolean {
		return (
			rect.left < MARGIN ||
			rect.top < MARGIN ||
			rect.right > document.documentElement.clientWidth - MARGIN ||
			rect.bottom > document.documentElement.clientHeight - MARGIN
		);
	}

	async function reveal() {
		hovering = true;
		if (!show) return;
		open = true;
		live = direction;
		positioned = false;
		// Render hidden first so measurement never flashes a misplaced bubble.
		await tick();
		await new Promise((resolve) => requestAnimationFrame(resolve));
		if (!open || !tipEl) return;
		if (overflows(tipEl.getBoundingClientRect())) live = opposite[direction];
		if (open) positioned = true;
	}

	function dismiss() {
		hovering = false;
		open = false;
		positioned = false;
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions: the wrapper relays
     hover/focus for varied trigger content; the trigger keeps its own
     semantics and the bubble is role=tooltip -->
<span
	class="group relative inline-flex {klass}"
	onmouseenter={reveal}
	onmouseleave={dismiss}
	onfocusin={reveal}
	onfocusout={dismiss}
>
	{@render children()}
	{#if open && show}
		<span
			role="tooltip"
			id={tooltipId}
			bind:this={tipEl}
			class="sida-tooltip pointer-events-none absolute z-50 w-max max-w-[300px] overflow-hidden rounded-[var(--sida-radius-xs)] bg-inverse {sizeClass} font-medium break-words text-pretty text-on-contrast shadow-md transition-opacity duration-fast {positioned ? 'opacity-100' : 'opacity-0'} {edgeClass()}"
		>
			{content}
			<span aria-hidden="true" class="absolute {caretClass()}"></span>
		</span>
	{/if}
</span>
