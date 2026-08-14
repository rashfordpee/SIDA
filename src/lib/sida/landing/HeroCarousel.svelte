<script lang="ts">
	import { onMount } from 'svelte';
	import { ChevronLeft, ChevronRight } from 'lucide-svelte';
	import type { HeroMedia, MobileMediaPosition } from './content/types';
	import HeroCopyRegion from './HeroCopyRegion.svelte';

	interface Props {
		media: HeroMedia;
		mobileMediaPosition?: MobileMediaPosition;
	}

	let { media, mobileMediaPosition = 'after-copy' }: Props = $props();

	const mediaFirst = $derived(mobileMediaPosition === 'before-copy');
	const slides = $derived(media.slides ?? []);
	const aspect = $derived(media.aspect ?? 'aspect-[4/3] md:aspect-[16/10]');
	const intervalMs = 7000;

	let index = $state(0);
	let paused = $state(false);
	let reduced = $state(false);
	let broken: Record<string, boolean> = $state({});
	// Cumulative progress: completed = i < index, current = i === index, upcoming = i > index.
	// A full cycle reset happens naturally when index wraps from the last slide back to 0.
	let elapsedMs = $state(0);
	let fill = $state(0);
	let region: HTMLElement;

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	const currentFill = $derived(reduced ? 1 : fill);

	$effect(() => {
		if (reduced || paused || slides.length < 2) return;
		let last = performance.now();
		let raf: number;
		const tick = (now: number) => {
			const dt = now - last;
			last = now;
			elapsedMs += dt;
			fill = Math.min(elapsedMs / intervalMs, 1);
			if (elapsedMs >= intervalMs) {
				go(index + 1);
			} else {
				raf = requestAnimationFrame(tick);
			}
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	const slide = $derived(slides[index]);

	function go(i: number) {
		if (slides.length === 0) return;
		index = ((i % slides.length) + slides.length) % slides.length;
		elapsedMs = 0;
		fill = 0;
	}

	function onKeydown(e: KeyboardEvent) {
		if (!region?.contains(document.activeElement)) return;
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			go(index + 1);
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			go(index - 1);
		}
	}

	function onFocusIn() {
		if (region?.contains(document.activeElement)) paused = true;
	}

	function onFocusOut(e: FocusEvent) {
		if (!region?.contains(e.relatedTarget as Node | null)) paused = false;
	}
</script>

<svelte:window onkeydown={onKeydown} onfocusin={onFocusIn} onfocusout={onFocusOut} />

<div
	bind:this={region}
	class="flex flex-col lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-12"
	role="region"
	aria-roledescription="carousel"
	aria-label="Product highlights"
	onmouseenter={() => (paused = true)}
	onmouseleave={() => (paused = false)}
>
	<div class="{mediaFirst ? 'order-2 mt-8 lg:order-none lg:mt-0' : 'order-1 lg:order-none'}">
		{#if slide}
			<HeroCopyRegion
				heading={slide.heading}
				description={slide.copy}
				primaryCta={slide.cta}
			/>
		{/if}
	</div>

	<div class="{mediaFirst ? 'order-1 lg:order-none' : 'order-2 mt-8 lg:order-none lg:mt-0'}">
		<div class="relative">
			<div class="overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel {aspect}">
			{#each slides as item, i (item.id)}
				{#if broken[item.id]}
					<div
						aria-hidden={i !== index}
						class="absolute inset-0 flex items-center justify-center transition-opacity duration-300 {i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}"
					>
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
						aria-hidden={i !== index}
						onerror={() => (broken[item.id] = true)}
						class="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 {i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}"
						style:object-position={item.media.focal}
					/>
				{/if}
			{/each}
		</div>

		{#if slides.length > 1}
			<div class="absolute inset-x-4 top-4 flex gap-1">
				{#each slides as item, i (item.id)}
					{@const state = i < index ? 'completed' : i === index ? 'current' : 'upcoming'}
					<button
						type="button"
						aria-label="Go to slide {i + 1}"
						aria-current={i === index ? 'true' : undefined}
						onclick={() => go(i)}
						class="relative h-1 flex-1 cursor-pointer overflow-hidden rounded-full bg-ink/20"
					>
						{#if state !== 'upcoming'}
							<span
								class="absolute inset-0 rounded-full {state === 'completed' ? 'bg-ink/70' : 'bg-ink'}"
								style:transform="scaleX({state === 'current' ? currentFill : 1})"
								style:transform-origin="left center"
							></span>
						{/if}
					</button>
				{/each}
			</div>

			<button
				type="button"
				aria-label="Previous slide"
				onclick={() => go(index - 1)}
				class="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-default bg-panel text-ink-secondary shadow-md transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<ChevronLeft size={20} />
			</button>
			<button
				type="button"
				aria-label="Next slide"
				onclick={() => go(index + 1)}
				class="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-default bg-panel text-ink-secondary shadow-md transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<ChevronRight size={20} />
			</button>
		{/if}
		</div>
	</div>
</div>