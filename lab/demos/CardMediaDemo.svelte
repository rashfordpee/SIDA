<script lang="ts">
	import type { Component } from 'svelte';
	import MediaAdjust from '../candidates/cards/_shared/MediaAdjust.svelte';
	import { cardFixture } from '../candidates/cards/_shared/cardFixture';

	interface Props {
		card: Component<any>;
	}

	let { card: Card }: Props = $props();

	let focusX = $state(50);
	let focusY = $state(50);
	let zoom = $state(1);
</script>

<div class="flex w-full flex-col gap-4">
	<Card imageFocusX={focusX} imageFocusY={focusY} imageZoom={zoom} />

	<div class="rounded-[4px] border border-line-subtle bg-panel p-4">
		<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Choose what part of the image is visible</p>
		<MediaAdjust
			image={cardFixture.image}
			alt={cardFixture.alt}
			bind:focusX
			bind:focusY
			bind:zoom
		/>
	</div>
</div>