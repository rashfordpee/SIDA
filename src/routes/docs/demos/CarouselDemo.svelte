<script lang="ts">
	import Carousel from '$lib/sida/components/Carousel.svelte';

	const slides = [{ id: 'workspace' }, { id: 'counter' }, { id: 'receipt' }];

	const captions: Record<string, { title: string; tone: string }> = {
		workspace: { title: 'Command centre', tone: 'bg-accent-subtle text-accent-text' },
		counter: { title: 'Point of sale', tone: 'bg-information-subtle text-information' },
		receipt: { title: 'Receipts', tone: 'bg-success-subtle text-success' }
	};
</script>

<div class="max-w-md">
	<Carousel {slides} ariaLabel="Featured stories demo">
		{#snippet children(slide)}
			{@const caption = captions[slide.id]}
			<div class="flex size-full items-center justify-center bg-panel">
				<span class="rounded-[var(--sida-radius-xs)] px-2 py-1 text-xs font-semibold {caption.tone}">
					{caption.title}
				</span>
			</div>
		{/snippet}
	</Carousel>
</div>
