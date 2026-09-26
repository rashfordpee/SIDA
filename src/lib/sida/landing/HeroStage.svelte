<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * The responsive hero composition. Below `lg` the media is a full-bleed
	 * layer that touches the viewport edges and the navigation, the copy sits
	 * over its lower portion, and a vertical fade dissolves the image into the
	 * page background. At `lg` it returns to the framed two-column layout.
	 */
	interface Props {
		media: Snippet;
		copy: Snippet;
		class?: string;
	}

	let { media, copy, class: klass = '' }: Props = $props();
</script>

<section id="top" class="flex flex-1 flex-col">
	<div
		class="relative flex min-h-[70svh] w-full flex-col justify-end lg:m-auto lg:min-h-0 lg:max-w-[76rem] lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-12 lg:px-8 lg:pt-16 lg:pb-9 {klass}"
	>
		<!-- media: full-bleed background below lg, framed grid column at lg -->
		<div class="absolute inset-0 lg:relative lg:inset-auto lg:order-2">
			{@render media()}
		</div>

		<!-- vertical fade: clear at the top, a soft mid-stop so the copy emerges
		     from the image, then opaque page canvas at the very bottom so the
		     image has no rectangular edge -->
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-b from-transparent via-canvas/65 via-55% to-canvas lg:hidden"
		></div>

		<!-- copy: overlaps the lower image on mobile, first grid column at lg -->
		<div class="relative z-10 w-full px-gutter pt-10 pb-12 lg:order-1 lg:px-0 lg:pt-0 lg:pb-0">
			{@render copy()}
		</div>
	</div>
</section>
