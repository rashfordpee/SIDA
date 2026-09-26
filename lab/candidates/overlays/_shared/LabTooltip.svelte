<script lang="ts">
	import type { Snippet } from 'svelte';

	type Placement = 'top' | 'right' | 'bottom' | 'left';

	interface Props {
		placement?: Placement;
		label?: string;
		class?: string;
		children?: Snippet;
	}

	let { placement = 'top', label = '', class: klass = '', children }: Props = $props();

	/** one tooltip component; the placement moves the bubble and its caret together */
	const tipClass = $derived(
		{
			top: 'bottom-full left-1/2 mb-2.5 -translate-x-1/2',
			bottom: 'top-full left-1/2 mt-2.5 -translate-x-1/2',
			right: 'left-full top-1/2 ml-2.5 -translate-y-1/2',
			left: 'right-full top-1/2 mr-2.5 -translate-y-1/2'
		}[placement]
	);

	const caretClass = $derived(
		{
			top: 'left-1/2 top-full -ml-1 border-x-4 border-t-4 border-x-transparent border-t-inverse',
			bottom: 'left-1/2 bottom-full -ml-1 border-x-4 border-b-4 border-x-transparent border-b-inverse',
			right: 'top-1/2 left-full -mt-1 border-y-4 border-l-4 border-y-transparent border-l-inverse',
			left: 'top-1/2 right-full -mt-1 border-y-4 border-r-4 border-y-transparent border-r-inverse'
		}[placement]
	);
</script>

<span class="group relative inline-flex {klass}">
	{@render children?.()}
	<span
		role="tooltip"
		class="pointer-events-none absolute z-40 max-w-[15rem] break-words rounded-[var(--sida-radius-xs)] bg-inverse px-3 py-2 text-xs font-medium text-on-contrast shadow-md opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 {tipClass}"
	>
		{label}
		<span aria-hidden="true" class="absolute {caretClass}"></span>
	</span>
</span>