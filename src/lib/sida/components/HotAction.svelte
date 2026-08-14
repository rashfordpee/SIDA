<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		icon?: Snippet;
		disabled?: boolean;
		onclick?: (e: MouseEvent) => void;
		class?: string;
	}

	let {
		label,
		icon,
		disabled = false,
		onclick,
		class: klass = ''
	}: Props = $props();
</script>

<button
	type="button"
	{disabled}
	onclick={onclick}
	class="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-line-default bg-panel px-3 text-sm font-medium text-ink transition hover:border-accent-border hover:bg-accent-subtle hover:text-accent-text active:translate-y-px disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) {klass}"
>
	{#if icon}<span aria-hidden="true" class="shrink-0 text-accent-text">{@render icon()}</span>{/if}
	<span class="truncate">{label}</span>
</button>