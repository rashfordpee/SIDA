<script lang="ts">
	import type { LandingContent } from '$lib/sida/landing/content/types';
	import LandingHero from '$lib/sida/landing/LandingHero.svelte';
	import TrustStrip from '$lib/sida/landing/TrustStrip.svelte';
	import LandingFeatureSplit from '$lib/sida/landing/LandingFeatureSplit.svelte';
	import {
		demoFeatureSplits,
		demoHeroIds,
		demoHeroMobileLayouts,
		demoHeroPositions
	} from '$demo/landing-content/featureSplits';

	let { data }: { data: { content: LandingContent } } = $props();

	const content = $derived(data.content);
	const feature = $derived(demoFeatureSplits[content.product]);
	const heroId = $derived(demoHeroIds[content.product] ?? 'top');
	const heroPosition = $derived(demoHeroPositions[content.product] ?? 'right');
	const heroMobileLayout = $derived(demoHeroMobileLayouts[content.product] ?? 'stacked');
</script>

<LandingHero
	{content}
	id={heroId}
	mediaPosition={heroPosition}
	mobileLayout={heroMobileLayout}
/>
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
			{#if feature.media.kind === 'video'}
				<video
					src={feature.media.src}
					poster={feature.media.poster}
					controls
					muted
					playsinline
					loop
					aria-label={feature.media.alt}
					class="aspect-video w-full rounded-[var(--sida-radius-sm)] border border-line-subtle object-cover"
				></video>
			{:else}
				<img
					src={feature.media.src}
					alt={feature.media.alt}
					loading="lazy"
					class="w-full rounded-[var(--sida-radius-sm)] border border-line-subtle object-cover"
				/>
			{/if}
		{/snippet}
	</LandingFeatureSplit>
{/if}
