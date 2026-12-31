<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import type { HeroMedia } from './content/types';

	interface Props {
		/** Structured hero media data (image/video). Omit when using the children slot. */
		media?: HeroMedia;
		/** Arbitrary media content (video, iframe, image) overriding the structured media. */
		children?: Snippet;
	}

	let { media, children }: Props = $props();

	const aspect = $derived(media?.aspect ?? 'aspect-[4/3] md:aspect-[16/10]');

	let broken = $state(false);
	let reduced = $state(false);

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	const videoAutoplay = $derived(media?.mode === 'video' && !reduced);
</script>

{#if children}
	<div class="h-full w-full overflow-hidden bg-panel lg:h-auto lg:rounded-[var(--sida-radius-sm)] lg:border lg:border-line-subtle {aspect}">
		{@render children()}
	</div>
{:else if media?.mode === 'video' && media.video}
	<div class="h-full w-full overflow-hidden bg-panel lg:h-auto lg:rounded-[var(--sida-radius-sm)] lg:border lg:border-line-subtle {aspect}">
		<video
			src={media.video.src}
			poster={media.video.poster}
			controls
			muted
			playsinline
			loop
			autoplay={videoAutoplay}
			aria-label={media.video.alt}
			class="h-full w-full object-cover"
		></video>
	</div>
{:else if media?.image && !broken}
	<div class="h-full w-full overflow-hidden bg-panel lg:h-auto lg:rounded-[var(--sida-radius-sm)] lg:border lg:border-line-subtle {aspect}">
		<img
			src={media.image.src}
			alt={media.image.alt}
			loading="lazy"
			onerror={() => (broken = true)}
			class="h-full w-full object-cover"
			style:object-position={media.image.focal}
		/>
	</div>
{:else}
	<div class="flex h-full w-full items-center justify-center bg-panel lg:h-auto lg:rounded-[var(--sida-radius-sm)] lg:border lg:border-line-subtle {aspect}">
		<div
			aria-hidden="true"
			class="h-1/2 w-3/4 rounded-[var(--sida-radius-sm)] bg-elevated animate-pulse"
		></div>
	</div>
{/if}