<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		description?: string;
		children: Snippet;
	}

	let { title, description = '', children }: Props = $props();
</script>

<section>
	<div class="mx-auto w-full max-w-[64rem] px-gutter pt-10 pb-12 md:px-8 md:pt-14 md:pb-16">
		<h1 class="text-3xl font-bold tracking-tight text-ink md:text-4xl">{title}</h1>
		{#if description}
			<p class="mt-4 text-base leading-relaxed text-ink-secondary md:text-lg">{description}</p>
		{/if}
		<div class="mt-8 space-y-4">{@render children()}</div>
	</div>
</section>