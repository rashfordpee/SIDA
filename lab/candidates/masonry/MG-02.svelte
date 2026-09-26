<script lang="ts">
	import PropBar from '../_shared/PropBar.svelte';
	import Skeleton from '../loading/_shared/Skeleton.svelte';
	import { masonryImages } from './_shared/masonryFixture';

	let mode = $state<'content' | 'loading'>('content');

	const stateOptions = [
		{ value: 'content', label: 'Content' },
		{ value: 'loading', label: 'Loading' }
	];
</script>

<!-- The bento template is authored for the fixed 8-image fixture: each cell is
     keyed to item.id via grid-area (m1..m8). It is not a general arbitrary-list
     masonry (that remains MG-01's columns job) — fewer items leave empty named
     cells, extra items auto-place into a new implicit row. -->
<div class="masonry-wall">
	{#each masonryImages as item (item.id)}
		<button
			type="button"
			style:grid-area={item.id}
			class="masonry-card relative block w-full overflow-hidden rounded-[8px] border border-line-subtle bg-canvas p-0 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			<div class="absolute inset-0 bg-panel">
				{#if mode === 'loading'}
					<Skeleton motion="pulse" class="h-full w-full" />
				{:else}
					<img src={item.image} alt={item.alt} loading="lazy" class="h-full w-full object-cover" />
				{/if}
			</div>
			{#if mode === 'loading'}
				<div class="absolute inset-x-0 bottom-0 p-4">
					<Skeleton motion="pulse" class="mb-1.5 h-2.5 w-1/3 bg-white/20" />
					<Skeleton motion="pulse" class="h-3 w-full bg-white/20" />
				</div>
			{:else}
				<div class="masonry-overlay absolute inset-0">
					<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
					<div class="absolute inset-x-0 bottom-0 p-4">
						<p class="text-xs font-semibold uppercase tracking-wide text-white/85">{item.category}</p>
						<h3 class="mt-1 text-[15px] font-semibold leading-snug text-white">{item.title}</h3>
						<p class="mt-1 text-xs text-white/70">{item.meta}</p>
					</div>
				</div>
			{/if}
		</button>
	{/each}
</div>

<style>
	.masonry-wall {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		grid-template-areas:
			'm1 m1'
			'm1 m1'
			'm2 m3'
			'm4 m5'
			'm6 m7'
			'm8 m8';
		grid-auto-rows: 150px;
		gap: 16px;
	}

	@container (min-width: 768px) {
		.masonry-wall {
			grid-template-columns: repeat(3, 1fr);
			grid-template-areas:
				'm1 m1 m2'
				'm1 m1 m3'
				'm4 m5 m6'
				'm7 m8 m8';
			grid-auto-rows: 176px;
		}
	}

	/* Mobile: overlay always visible on the scrim. */
	.masonry-overlay {
		opacity: 1;
		transform: none;
		transition:
			opacity 200ms ease-out,
			transform 200ms ease-out;
	}

	/* Desktop: overlay hidden by default, revealed on hover/focus. */
	@container (min-width: 768px) {
		.masonry-overlay {
			opacity: 0;
			transform: translateY(8px);
		}

		@media (hover: hover) {
			.masonry-card:hover .masonry-overlay {
				opacity: 1;
				transform: none;
			}
		}

		.masonry-card:focus-visible .masonry-overlay {
			opacity: 1;
			transform: none;
		}
	}
</style>
