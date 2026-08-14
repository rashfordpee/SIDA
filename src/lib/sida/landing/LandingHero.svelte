<script lang="ts">
	import type { LandingContent } from './content/types';
	import HeroMedia from './HeroMedia.svelte';
	import HeroCarousel from './HeroCarousel.svelte';
	import HeroCopyRegion from './HeroCopyRegion.svelte';

	interface Props {
		content: LandingContent;
	}

	let { content }: Props = $props();

	const carousel = $derived(
		content.hero.media.mode === 'carousel' && (content.hero.media.slides?.length ?? 0) > 0
	);
	const mediaFirst = $derived(content.hero.mobileMediaPosition === 'before-copy');
</script>

<section id="top">
	<div
		class="mx-auto w-full max-w-[76rem] px-gutter pt-10 pb-12 md:px-8 md:pt-12 md:pb-16 lg:pt-16 lg:pb-20"
	>
		{#if carousel}
			<HeroCarousel
				media={content.hero.media}
				mobileMediaPosition={content.hero.mobileMediaPosition}
			/>
		{:else}
			<div
				class="flex flex-col lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-12"
			>
				<div class="{mediaFirst ? 'order-2 mt-8 lg:order-none lg:mt-0' : 'order-1 lg:order-none'}">
					<HeroCopyRegion
						heading={content.hero.title}
						description={content.hero.description}
						primaryCta={content.hero.primaryCta}
						secondaryCta={content.hero.secondaryCta}
					/>
				</div>

				<div class="{mediaFirst ? 'order-1 lg:order-none' : 'order-2 mt-8 lg:order-none lg:mt-0'}">
					<HeroMedia media={content.hero.media} />
				</div>
			</div>
		{/if}
	</div>
</section>