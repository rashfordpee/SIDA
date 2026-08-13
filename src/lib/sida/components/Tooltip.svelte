<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		content: string;
		/** horizontal alignment of the tooltip relative to the trigger */
		placement?: 'center' | 'right' | 'left';
		/** vertical side of the trigger the tooltip appears on */
		direction?: 'top' | 'bottom';
		/** set false to suppress the tooltip (e.g. while a related menu is open) */
		show?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		content,
		placement = 'center',
		direction = 'top',
		show = true,
		class: klass = '',
		children
	}: Props = $props();

	const align = $derived(
		placement === 'right' ? 'right-0' : placement === 'left' ? 'left-0' : 'left-1/2 -translate-x-1/2'
	);
	const edge = $derived(direction === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2');
</script>

<span class="group relative inline-flex {klass}">
	{@render children()}
	{#if show}
		<span
			role="tooltip"
			class="pointer-events-none absolute z-50 whitespace-nowrap rounded-[var(--sida-radius-xs)] bg-inverse px-3 py-2 text-xs font-medium text-on-contrast shadow-md opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 {edge} {align}"
		>
			{content}
		</span>
	{/if}
</span>
