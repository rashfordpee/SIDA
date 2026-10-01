<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { CopyPosition } from './content/types';

	/**
	 * The responsive hero composition. Below `lg` the media is a full-bleed
	 * layer that touches the viewport edges and the navigation, the copy sits
	 * over its lower portion, and a vertical fade dissolves the image into the
	 * page background. At `lg` it returns to the framed two-column layout.
	 */
	interface Props {
		media: Snippet;
		copy: Snippet;
		/** vertical anchor of the copy block (default centers it against the image) */
		copyPosition?: CopyPosition;
		class?: string;
	}

	let { media, copy, copyPosition = 'center', class: klass = '' }: Props = $props();

	const lower = $derived(copyPosition === 'lower');
</script>

<section id="top" class="flex flex-1 flex-col">
	<div
		class="relative flex min-h-[70svh] w-full flex-col {lower ? 'justify-end' : 'justify-center'} lg:m-auto lg:min-h-0 lg:max-w-[76rem] lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] {lower ? 'lg:items-end' : 'lg:items-center'} lg:gap-12 lg:px-8 lg:pt-16 {lower ? 'lg:pb-16' : 'lg:pb-9'} {klass}"
	>
		<!-- media: full-bleed background below lg, framed grid column at lg -->
		<div class="absolute inset-0 lg:relative lg:inset-auto lg:order-2">
			{@render media()}
		</div>

		<!-- vertical fade: clear across the top so the image reads primary,
		     fading to page canvas only near the bottom where the copy sits,
		     so the image bleeds into the page with no rectangular edge -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-transparent via-transparent via-60% to-canvas lg:hidden"
		></div>

		<!-- copy: lower three-quarters on mobile when lower (top quarter stays
		     clean image), vertically centered by default; first grid column
		     at lg, anchored per copyPosition -->
		<div class="relative z-10 w-full px-gutter {lower ? 'pt-[18svh] pb-12' : 'py-8'} lg:order-1 lg:px-0 lg:pt-0 lg:pb-0">
			{@render copy()}
		</div>
	</div>
</section>
