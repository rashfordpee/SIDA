<script lang="ts">
	import type { NavDestination } from './content/types';
	import PublicWorkspace from './PublicWorkspace.svelte';
	import Accordion from '$lib/sida/components/Accordion.svelte';
	import Tabs from '$lib/sida/components/Tabs.svelte';

	interface Props {
		page: NavDestination;
	}

	let { page }: Props = $props();

	let activeTab = $state('');

	// Keep the active tab valid: reset to the first tab whenever the page
	// (or its tab set) changes and the current id no longer exists.
	$effect(() => {
		const tabs = page.tabs;
		if (activeTab && tabs?.some((t) => t.id === activeTab)) return;
		activeTab = tabs?.[0]?.id ?? '';
	});
</script>

<PublicWorkspace title={page.title} description={page.description}>
	{#each page.body as paragraph (paragraph)}
		<p class="text-base leading-relaxed text-ink-secondary">{paragraph}</p>
	{/each}
	{#if page.tabs}
		<div class="mt-8">
			<Tabs
				items={page.tabs.map((t) => ({ id: t.id, label: t.label }))}
				bind:value={activeTab}
				label={`${page.label} sections`}
				idPrefix={`landing-${page.id}`}
			/>
			{#each page.tabs.filter((t) => t.id === activeTab) as tab (tab.id)}
				<div class="mt-6 space-y-8">
					{#each tab.sections as section (section.heading)}
						<div>
							<h2 class="text-base font-semibold text-ink">{section.heading}</h2>
							<div class="mt-2 space-y-3">
								{#each section.body as paragraph (paragraph)}
									<p class="text-base leading-relaxed text-ink-secondary">{paragraph}</p>
								{/each}
							</div>
						</div>
					{/each}
				</div>
			{/each}
		</div>
	{:else if page.accordion}
		<Accordion items={page.sections ?? []} />
	{:else}
		{#each page.sections ?? [] as section (section.heading)}
			<div>
				<h2 class="mt-8 text-base font-semibold text-ink">{section.heading}</h2>
				<div class="mt-2 space-y-3">
					{#each section.body as paragraph (paragraph)}
						<p class="text-base leading-relaxed text-ink-secondary">{paragraph}</p>
					{/each}
				</div>
			</div>
		{/each}
	{/if}
</PublicWorkspace>
