<script lang="ts">
	import type { LandingContent } from './content/types';
	import HeroMedia from './HeroMedia.svelte';
	import HeroCarousel from './HeroCarousel.svelte';
	import HeroCopyRegion from './HeroCopyRegion.svelte';
	import HeroStage from './HeroStage.svelte';

	interface Props {
		content: LandingContent;
	}

	let { content }: Props = $props();

	const carousel = $derived(
		content.hero.media.mode === 'carousel' && (content.hero.media.slides?.length ?? 0) > 0
	);
</script>

{#if carousel}
	<section id="top" class="flex flex-1 flex-col">
		<div class="m-auto w-full max-w-[76rem] px-gutter pt-8 pb-6 md:px-8 md:pt-12 md:pb-9 lg:pt-16">
			<HeroCarousel
				media={content.hero.media}
				mobileMediaPosition={content.hero.mobileMediaPosition}
				copyPosition={content.hero.copyPosition}
			/>
		</div>
	</section>
{:else}
	<HeroStage copyPosition={content.hero.copyPosition}>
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
	</HeroStage>
{/if}
