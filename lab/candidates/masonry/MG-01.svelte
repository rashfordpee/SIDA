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

<div class="flex w-full flex-col gap-4">
	<PropBar label="State" options={stateOptions} value={mode} onchange={(v) => (mode = v as 'content' | 'loading')} />

	<div class="columns-1 gap-4 sm:columns-2 lg:columns-3">
		{#each masonryImages as item (item.id)}
			<div class="mb-4 break-inside-avoid overflow-hidden rounded-[8px] border border-line-subtle bg-canvas shadow-sm">
				<div class="{item.aspect} w-full bg-panel">
					{#if mode === 'loading'}
						<Skeleton motion="pulse" class="h-full w-full" />
					{:else}
						<img src={item.image} alt={item.alt} loading="lazy" class="h-full w-full object-cover" />
					{/if}
				</div>
				<div class="px-4 py-3">
					{#if mode === 'loading'}
						<Skeleton motion="pulse" class="mb-1.5 h-2.5 w-1/3" />
						<Skeleton motion="pulse" class="mb-1.5 h-3 w-full" />
						<Skeleton motion="pulse" class="h-2.5 w-2/3" />
					{:else}
						<p class="text-xs font-semibold uppercase tracking-wide text-accent-text">{item.category}</p>
						<h3 class="mt-1 text-[15px] font-semibold leading-snug text-ink">{item.title}</h3>
						<p class="mt-1 text-xs text-ink-tertiary">{item.meta}</p>
					{/if}
				</div>
			</div>
		{/each}
	</div>
</div>
