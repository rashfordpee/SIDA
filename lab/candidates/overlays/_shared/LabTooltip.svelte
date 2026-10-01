<script lang="ts">
	import type { Snippet } from 'svelte';
	import { tick } from 'svelte';

	type Placement = 'top' | 'right' | 'bottom' | 'left';

	interface Props {
		placement?: Placement;
		label?: string;
		class?: string;
		children?: Snippet;
	}

	let { placement = 'top', label = '', class: klass = '', children }: Props = $props();

	const opposite: Record<Placement, Placement> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

	let open = $state(false);
	let live = $state<Placement>('top');
	let positioned = $state(false);
	let tipEl = $state<HTMLElement>();

	/** one tooltip component; the placement moves the bubble and its caret together */
	function tipClassFor(place: Placement): string {
		return {
			top: 'bottom-full left-1/2 mb-2.5 -translate-x-1/2',
			bottom: 'top-full left-1/2 mt-2.5 -translate-x-1/2',
			right: 'left-full top-1/2 ml-2.5 -translate-y-1/2',
			left: 'right-full top-1/2 mr-2.5 -translate-y-1/2'
		}[place];
	}

	function caretClassFor(place: Placement): string {
		return {
			top: 'left-1/2 top-full -ml-1 border-x-4 border-t-4 border-x-transparent border-t-inverse',
			bottom: 'left-1/2 bottom-full -ml-1 border-x-4 border-b-4 border-x-transparent border-b-inverse',
			right: 'top-1/2 left-full -mt-1 border-y-4 border-l-4 border-y-transparent border-l-inverse',
			left: 'top-1/2 right-full -mt-1 border-y-4 border-r-4 border-y-transparent border-r-inverse'
		}[place];
	}

	const MARGIN = 8;

	function overflows(rect: DOMRect): boolean {
		return (
			rect.left < MARGIN ||
			rect.top < MARGIN ||
			rect.right > document.documentElement.clientWidth - MARGIN ||
			rect.bottom > document.documentElement.clientHeight - MARGIN
		);
	}

	async function show() {
		open = true;
		live = placement;
		positioned = false;
		// Render hidden first so measurement never flashes a misplaced bubble.
		await tick();
		await new Promise((resolve) => requestAnimationFrame(resolve));
		if (!open || !tipEl) return;
		if (overflows(tipEl.getBoundingClientRect())) {
			const flipped = opposite[placement];
			live = flipped;
			await tick();
			// If the flipped side overflows too (corner case), keep the
			// flipped side — it is never worse than the preferred one here.
		}
		if (open) positioned = true;
	}

	function hide() {
		open = false;
		positioned = false;
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions: the wrapper is a
     hover/focus relay for varied trigger content (buttons, links, text);
     the trigger itself keeps its own semantics and the bubble is role=tooltip -->
<span
	class="group relative inline-flex {klass}"
	onmouseenter={show}
	onmouseleave={hide}
	onfocusin={show}
	onfocusout={hide}
>
	{@render children?.()}
	{#if open}
		<span
			role="tooltip"
			bind:this={tipEl}
			class="pointer-events-none absolute z-40 max-w-[15rem] break-words rounded-[var(--sida-radius-xs)] bg-inverse px-3 py-2 text-xs font-medium text-on-contrast shadow-md transition-opacity duration-150 {positioned ? 'opacity-100' : 'opacity-0'} {tipClassFor(live)}"
		>
			{label}
			<span aria-hidden="true" class="absolute {caretClassFor(live)}"></span>
		</span>
	{/if}
</span>
