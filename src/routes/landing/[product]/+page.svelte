<script lang="ts">
	import type { LandingContent } from '$lib/sida/landing/content/types';
	import LandingHero from '$lib/sida/landing/LandingHero.svelte';
	import TrustStrip from '$lib/sida/landing/TrustStrip.svelte';
	import LandingFeatureSplit from '$lib/sida/landing/LandingFeatureSplit.svelte';
	import MediaCopy from '$lib/sida/landing/MediaCopy.svelte';
	import HeroCopyRegion from '$lib/sida/landing/HeroCopyRegion.svelte';
	import {
		demoFeatureSplits,
		demoHeroEmbeds,
		demoHeroPositions
	} from '$demo/landing-content/featureSplits';

	let { data }: { data: { content: LandingContent } } = $props();

	const content = $derived(data.content);
	const feature = $derived(demoFeatureSplits[content.product]);
	const heroEmbed = $derived(demoHeroEmbeds[content.product]);
	const heroPosition = $derived(demoHeroPositions[content.product] ?? 'right');
	const heroId = $derived(feature || heroEmbed ? 'hero' : 'top');
</script>

{#if heroEmbed}
	<MediaCopy id="hero" mediaPosition="right" class="flex-1">
		{#snippet media()}
			<iframe
				src={heroEmbed.src}
				title={heroEmbed.title}
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
				allowfullscreen
				class="aspect-video w-full rounded-[var(--sida-radius-sm)] border border-line-subtle"
			></iframe>
		{/snippet}
		{#snippet copy()}
			<HeroCopyRegion
				heading={content.hero.title}
				description={content.hero.description}
				primaryCta={content.hero.primaryCta}
				secondaryCta={content.hero.secondaryCta}
			/>
		{/snippet}
	</MediaCopy>
{:else}
	<LandingHero {content} id={heroId} mediaPosition={heroPosition} />
{/if}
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
