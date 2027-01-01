<script lang="ts">
	import type { LandingContent } from './content/types';
	import HeroMedia from './HeroMedia.svelte';
	import HeroCarousel from './HeroCarousel.svelte';
	import HeroCopyRegion from './HeroCopyRegion.svelte';
	import MediaCopy from './MediaCopy.svelte';

	interface Props {
		content: LandingContent;
		/** Which side the media sits on at desktop width. */
		mediaPosition?: 'left' | 'right';
		/** Mobile layout for image heroes: stacked by default, or full-bleed media behind copy. */
		mobileLayout?: 'stacked' | 'full-bleed';
		/** Optional anchor id for the hero section (defaults to the legacy `top`). */
		id?: string;
	}

	let {
		content,
		mediaPosition = 'right',
		mobileLayout = 'stacked',
		id = 'top'
	}: Props = $props();

	const carousel = $derived(
		content.hero.media.mode === 'carousel' && (content.hero.media.slides?.length ?? 0) > 0
	);
</script>

{#if carousel}
	<section id={id} class="flex flex-1 flex-col">
		<div class="m-auto w-full max-w-[76rem] px-gutter pt-8 pb-6 md:px-8 md:pt-12 md:pb-9 lg:pt-16">
			<HeroCarousel
				media={content.hero.media}
				mobileMediaPosition={content.hero.mobileMediaPosition}
				copyPosition={content.hero.copyPosition}
				{mediaPosition}
			/>
		</div>
	</section>
{:else}
	<MediaCopy
		{id}
		{mediaPosition}
		{mobileLayout}
		class="flex flex-1 flex-col {mobileLayout === 'full-bleed' &&
		content.hero.copyPosition === 'lower'
			? 'hero-media-copy-lower'
			: ''}"
	>
		{#snippet media()}
			<HeroMedia media={content.hero.media} />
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
{/if}
