<script lang="ts">
	import type { HeroMedia, MobileMediaPosition, CopyPosition } from './content/types';
	import Carousel from '$lib/sida/components/Carousel.svelte';
	import HeroCopyRegion from './HeroCopyRegion.svelte';

	interface Props {
		media: HeroMedia;
		mobileMediaPosition?: MobileMediaPosition;
		/** vertical anchor of the copy column on desktop (mobile stacks) */
		copyPosition?: CopyPosition;
		/** Which side the carousel sits on at desktop width. */
		mediaPosition?: 'left' | 'right';
	}

	let {
		media,
		mobileMediaPosition = 'after-copy',
		copyPosition = 'center',
		mediaPosition = 'right'
	}: Props = $props();

	const lower = $derived(copyPosition === 'lower');

	const mediaFirst = $derived(mobileMediaPosition === 'before-copy');
	const mediaLeft = $derived(mediaPosition === 'left');
	const slides = $derived(media.slides ?? []);
	const aspect = $derived(media.aspect ?? 'aspect-[4/3] md:aspect-[16/10]');
	const intervalMs = 7000;

	// Current slide stays local so the copy column tracks the official
	// Carousel; all autoplay, keyboard, drag and position-bar behaviour
	// lives in the library component (thumbnail previews were removed).
	let index = $state(0);
	let broken: Record<string, boolean> = $state({});

	const slide = $derived(slides[index]);
</script>

<div
	class="flex flex-col {mediaLeft
		? 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'
		: 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'} lg:grid {lower ? 'lg:items-end' : 'lg:items-center'} lg:gap-12 {lower ? 'lg:pb-16' : ''}"
>
	<div class="{mediaFirst ? 'order-2 mt-8' : 'order-1'} lg:mt-0 {mediaLeft ? 'lg:order-2' : 'lg:order-1'}">
		{#if slide}
			<HeroCopyRegion
				heading={slide.heading}
				description={slide.copy}
				primaryCta={slide.cta}
			/>
		{/if}
	</div>

	<div class="{mediaFirst ? 'order-1' : 'order-2 mt-8'} lg:mt-0 {mediaLeft ? 'lg:order-1' : 'lg:order-2'}">
		<Carousel {slides} {intervalMs} {aspect} ariaLabel="Product highlights" bind:index>
			{#snippet children(item, i)}
				{#if broken[item.id]}
					<div class="absolute inset-0 flex items-center justify-center">
						<div
							aria-hidden="true"
							class="h-1/2 w-3/4 rounded-[var(--sida-radius-sm)] bg-elevated animate-pulse"
						></div>
					</div>
				{:else}
					<img
						src={item.media.src}
						alt={item.media.alt}
						loading={i === 0 ? 'eager' : 'lazy'}
						onerror={() => (broken[item.id] = true)}
						class="absolute inset-0 h-full w-full object-cover"
						style:object-position={item.media.focal}
					/>
				{/if}
			{/snippet}
		</Carousel>
	</div>
</div>
