<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Which side the media sits on at desktop width. */
		mediaPosition?: 'left' | 'right';
		/** Mobile layout: stacked by default, or full-bleed media behind copy. */
		mobileLayout?: 'stacked' | 'full-bleed';
		/** Optional anchor id applied to the root section. */
		id?: string;
		/** Extra classes on the root section. */
		class?: string;
		/** Arbitrary media: image, video, iframe, or any other content. */
		media?: Snippet;
		/** Copy content paired with the media. */
		copy?: Snippet;
	}

	let {
		mediaPosition = 'right',
		mobileLayout = 'stacked',
		id,
		class: klass = '',
		media,
		copy
	}: Props = $props();
</script>

<section
	{id}
	data-media-position={mediaPosition}
	data-mobile-layout={mobileLayout}
	class="w-full {mobileLayout === 'full-bleed' ? 'hero-media-copy' : ''} {klass}"
>
	<div
		class="media-copy-grid mx-auto grid w-full max-w-[76rem] grid-cols-1 items-center gap-8 px-gutter py-10 md:px-8 lg:gap-12 lg:py-16 {mediaPosition === 'left'
			? 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'
			: 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'}"
	>
		<div class="media-copy-copy min-w-0 {mediaPosition === 'right' ? 'lg:order-1' : 'lg:order-2'}">
			{@render copy?.()}
		</div>
		<div class="media-copy-media min-w-0 {mediaPosition === 'right' ? 'lg:order-2' : 'lg:order-1'}">
			{@render media?.()}
		</div>
	</div>
</section>

<style>
	/* Hero treatment: below lg the media bleeds full width behind the copy with
	 * a vertical fade into the canvas; at lg it returns to the framed split. */
	@media (max-width: 1023px) {
		.hero-media-copy {
			display: flex;
			flex: 1 1 0%;
			flex-direction: column;
		}

		.hero-media-copy .media-copy-grid {
			position: relative;
			display: flex;
			flex-direction: column;
			justify-content: center;
			min-height: 70svh;
			max-width: none;
			gap: 0;
			margin: 0;
			padding: 0;
		}

		.hero-media-copy.hero-media-copy-lower .media-copy-grid {
			justify-content: flex-end;
		}

		.hero-media-copy .media-copy-media {
			position: absolute;
			inset: 0;
			order: 0;
		}

		.hero-media-copy .media-copy-copy {
			position: relative;
			z-index: 10;
			order: 1;
			width: 100%;
			padding: var(--sida-space-8) var(--sida-page-gutter-mobile);
		}

		.hero-media-copy.hero-media-copy-lower .media-copy-copy {
			padding-top: 18svh;
			padding-bottom: var(--sida-space-12);
		}

		.hero-media-copy .media-copy-grid::after {
			content: '';
			pointer-events: none;
			position: absolute;
			inset-inline: 0;
			bottom: 0;
			z-index: 5;
			height: 45%;
			background-image: linear-gradient(
				to bottom,
				transparent 0%,
				transparent 60%,
				var(--sida-surface-canvas) 100%
			);
		}
	}

	@media (min-width: 1024px) {
		.hero-media-copy .media-copy-grid {
			margin: auto;
			padding: var(--sida-space-16) var(--sida-space-8) var(--sida-space-9);
		}

		.hero-media-copy.hero-media-copy-lower .media-copy-grid {
			align-items: end;
			padding-bottom: var(--sida-space-16);
		}

		.hero-media-copy .media-copy-copy {
			padding: 0;
		}
	}
</style>
