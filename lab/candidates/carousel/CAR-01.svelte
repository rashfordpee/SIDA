<script lang="ts">
	import Carousel from './_shared/Carousel.svelte';
	import { carouselFixture } from './_shared/carouselFixture';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	let intervalMs = $state(7000);
	let barTone = $state<'accent' | 'white' | 'soft'>('accent');

	const slides = $derived(carouselFixture.map((s) => ({ id: s.id })));
	const captions = $derived(Object.fromEntries(carouselFixture.map((s) => [s.id, s])));
	const thumbs = $derived(Object.fromEntries(carouselFixture.map((s) => [s.id, { src: s.src, alt: s.alt }])));

	const stepButton = (active: boolean) =>
		`rounded-[var(--sida-radius-xs)] px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) ${
			active ? 'bg-accent text-accent-contrast' : 'text-ink-secondary hover:bg-elevated hover:text-ink'
		}`;
</script>

<div class="flex w-full flex-col gap-4 {klass}">
	<Carousel {slides} {intervalMs} {barTone} ariaLabel="Featured stories">
		{#snippet children(slide)}
			{@const thumb = thumbs[slide.id]}
			{#if thumb}
				<img src={thumb.src} alt={thumb.alt} loading="lazy" class="size-full object-cover" />
			{/if}
			{#if captions[slide.id]}
				<span
					class="absolute top-6 left-3 rounded-[var(--sida-radius-xs)] bg-inverse/60 px-2 py-1 text-xs font-semibold text-on-contrast"
				>
					{captions[slide.id].caption}
				</span>
			{/if}
		{/snippet}
	</Carousel>

	<p class="text-xs leading-relaxed text-ink-tertiary">
		Position is read from a segmented progress-bar row across the top of the frame — one segment
		per slide, filling with the autoplay loop. Manual advance, drag and keyboard move between
		slides; hover or focus pauses the fill.
	</p>

	<div class="flex flex-wrap items-center gap-x-5 gap-y-2">
		<div class="flex items-center gap-1.5" role="group" aria-label="Progress bar tone">
			<span class="mr-1 text-xs font-medium text-ink-tertiary">Bar</span>
			{#each [['accent', 'Accent'], ['white', 'White'], ['soft', 'Soft']] as [tone, label] (tone)}
				<button
					type="button"
					onclick={() => (barTone = tone as 'accent' | 'white' | 'soft')}
					class={stepButton(barTone === tone)}
				>
					{label}
				</button>
			{/each}
		</div>
		<div class="flex items-center gap-1.5" role="group" aria-label="Autoplay interval">
			<span class="mr-1 text-xs font-medium text-ink-tertiary">Every</span>
			{#each [4000, 7000, 12000] as ms (ms)}
				<button type="button" onclick={() => (intervalMs = ms)} class={stepButton(intervalMs === ms)}>
					{ms / 1000}s
				</button>
			{/each}
		</div>
	</div>
</div>
