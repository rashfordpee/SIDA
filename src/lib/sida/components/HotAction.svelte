<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		icon?: Snippet;
		disabled?: boolean;
		size?: 'sm' | 'md';
		onclick?: (e: MouseEvent) => void;
		class?: string;
	}

	let {
		label,
		icon,
		disabled = false,
		size = 'md',
		onclick,
		class: klass = ''
	}: Props = $props();
</script>

<button
	type="button"
	{disabled}
	onclick={onclick}
	class="inline-flex {size === 'sm' ? 'min-h-9 px-2.5 text-xs' : 'min-h-11 px-3 text-sm'} max-w-full items-center gap-2 rounded-full border border-line-default bg-panel font-medium text-ink transition hover:border-accent-border hover:bg-accent-subtle hover:text-accent-text active:translate-y-px disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) {klass}"
>
	{#if icon}<span aria-hidden="true" class="inline-flex shrink-0 items-center text-accent-text">{@render icon()}</span>{/if}
	<span class="truncate">{label}</span>
</button>