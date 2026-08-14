<script lang="ts">
	import type { NavDestination } from './content/types';
	import PublicWorkspace from './PublicWorkspace.svelte';
	import Accordion from '$lib/sida/components/Accordion.svelte';

	interface Props {
		page: NavDestination;
	}

	let { page }: Props = $props();
</script>

<PublicWorkspace title={page.title} description={page.description}>
	{#each page.body as paragraph (paragraph)}
		<p class="text-base leading-relaxed text-ink-secondary">{paragraph}</p>
	{/each}
	{#if page.accordion}
		<Accordion items={page.sections ?? []} />
	{:else}
		{#each page.sections ?? [] as section (section.heading)}
			<div>
				<h2 class="mt-8 text-lg font-semibold text-ink">{section.heading}</h2>
				<div class="mt-2 space-y-3">
					{#each section.body as paragraph (paragraph)}
						<p class="text-base leading-relaxed text-ink-secondary">{paragraph}</p>
					{/each}
				</div>
			</div>
		{/each}
	{/if}
</PublicWorkspace>