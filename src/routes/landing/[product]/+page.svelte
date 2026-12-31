<script lang="ts">
	import type { LandingContent } from '$lib/sida/landing/content/types';
	import LandingHero from '$lib/sida/landing/LandingHero.svelte';
	import TrustStrip from '$lib/sida/landing/TrustStrip.svelte';
	import LandingFeatureSplit from '$lib/sida/landing/LandingFeatureSplit.svelte';
	import { demoFeatureSplits } from '$demo/landing-content/featureSplits';

	let { data }: { data: { content: LandingContent } } = $props();

	const content = $derived(data.content);
	const feature = $derived(demoFeatureSplits[content.product]);
</script>

<LandingHero {content} id={feature ? 'hero' : 'top'} />
{#if content.trust?.items.length}
	<TrustStrip
		id={feature ? 'trust' : undefined}
		product={content.name}
		items={content.trust.items}
	/>
{/if}
{#if feature}
	<LandingFeatureSplit
		id="feature"
		mediaPosition="left"
		eyebrow={feature.eyebrow}
		title={feature.title}
		body={feature.body}
		bullets={feature.bullets}
		action={feature.action}
	>
		{#snippet media()}
			<img
				src={feature.media.src}
				alt={feature.media.alt}
				loading="lazy"
				class="w-full rounded-[var(--sida-radius-sm)] border border-line-subtle object-cover"
			/>
		{/snippet}
	</LandingFeatureSplit>
{/if}
