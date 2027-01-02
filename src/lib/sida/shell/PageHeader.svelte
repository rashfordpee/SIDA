<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Page title. */
		title: string;
		/** Supporting copy under the title. */
		description?: string;
		/** Right-side actions (stack below on narrow screens). */
		actions?: Snippet;
		/** Extra classes on the heading block. */
		class?: string;
	}

	let { title, description = '', actions, class: klass = '' }: Props = $props();
</script>

<header class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between {klass}">
	<div class="min-w-0">
		<h1 class="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
		{#if description}
			<p class="mt-1 max-w-2xl text-sm leading-relaxed text-ink-secondary">{description}</p>
		{/if}
	</div>
	{#if actions}
		<div class="flex shrink-0 flex-wrap items-center gap-2">{@render actions()}</div>
	{/if}
</header>
