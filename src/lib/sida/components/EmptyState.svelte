<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		description?: string;
		icon?: Snippet;
		action?: Snippet;
		class?: string;
	}

	let {
		title,
		description = '',
		icon,
		action,
		class: klass = ''
	}: Props = $props();
</script>

<div class="flex flex-col items-center justify-center gap-3 py-12 text-center {klass}">
	{#if icon}
		<div class="flex size-14 items-center justify-center rounded-full bg-accent-subtle text-accent-text">
			{@render icon()}
		</div>
	{/if}
	<h3 class="text-base font-semibold text-ink">{title}</h3>
	{#if description}<p class="max-w-xs text-sm text-ink-tertiary">{description}</p>{/if}
	{#if action}<div class="mt-2">{@render action()}</div>{/if}
</div>