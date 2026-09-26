<script lang="ts">
	import LabLayout from '$lab/chrome/LabLayout.svelte';
	import Section from '$lab/chrome/Section.svelte';
	import { families, candidatesForFamily } from '$lab/registry';
	import { labUi } from '$lab/foundation/labUi';

	const q = $derived($labUi.query.trim().toLowerCase());

	const visible = $derived(
		families
			.filter((f) => f.id === $labUi.family)
			.map((f) => ({
				family: f,
				candidates: candidatesForFamily(f.id).filter(
					(c) => !q || `${c.id} ${c.name} ${c.thesis} ${c.purpose} ${c.character}`.toLowerCase().includes(q)
				)
			}))
			.filter((g) => g.candidates.length > 0)
	);

	$effect(() => {
		$labUi.family;
		window.scrollTo({ top: 0 });
	});
</script>

<LabLayout
	title="SIDA Component Audition Lab"
	subtitle="Every candidate is a real interactive component, rendered live against SIDA's own semantic tokens. Pick a family on the left, resize the preview, switch theme, product accent and tone, and mark the treatments worth building."
>
	{#if visible.length === 0}
		<div class="py-24 text-center">
			<p class="text-sm font-medium text-ink">No candidates match “{$labUi.query}”</p>
			<p class="mt-1 text-xs text-ink-tertiary">Try a different search within this family.</p>
		</div>
	{:else}
		{#each visible as group (group.family.id)}
			<Section
				id={group.family.id}
				index={0}
				label={group.family.label}
				blurb={group.family.blurb}
				spec={group.family.stage}
				docs={group.family.docs}
				candidates={group.candidates}
			/>
		{/each}
	{/if}
</LabLayout>