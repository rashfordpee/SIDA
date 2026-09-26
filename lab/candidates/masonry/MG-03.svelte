<script lang="ts">
	import PropBar from '../_shared/PropBar.svelte';
	import Skeleton from '../loading/_shared/Skeleton.svelte';
	import { masonryItems } from './_shared/masonryFixture';

	let mode = $state<'content' | 'loading'>('content');

	const stateOptions = [
		{ value: 'content', label: 'Content' },
		{ value: 'loading', label: 'Loading' }
	];
</script>

<div class="flex w-full flex-col gap-4">
	<PropBar label="State" options={stateOptions} value={mode} onchange={(v) => (mode = v as 'content' | 'loading')} />

	<div class="columns-1 gap-4 sm:columns-2 lg:columns-3">
		{#each masonryItems as item (item.id)}
			{#if item.kind === 'image'}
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
			{:else if item.kind === 'text'}
				<div class="mb-4 break-inside-avoid rounded-[8px] border border-line-subtle bg-canvas p-4 shadow-sm">
					{#if mode === 'loading'}
						<Skeleton motion="pulse" class="mb-2 h-2.5 w-1/4" />
						<Skeleton motion="pulse" class="mb-2 h-3.5 w-3/4" />
						<Skeleton motion="pulse" class="mb-1.5 h-2.5 w-full" />
						<Skeleton motion="pulse" class="h-2.5 w-full" />
					{:else}
						<p class="text-xs font-semibold uppercase tracking-wide text-accent-text">{item.category}</p>
						<h3 class="mt-1.5 text-[15px] font-semibold leading-snug text-ink">{item.title}</h3>
						<p class="mt-1.5 text-sm leading-relaxed text-ink-secondary line-clamp-3">{item.body}</p>
						<p class="mt-2 text-xs text-ink-tertiary">{item.meta}</p>
					{/if}
				</div>
			{:else if item.kind === 'quote'}
				<div class="mb-4 break-inside-avoid rounded-[8px] bg-accent-subtle p-4 shadow-sm">
					{#if mode === 'loading'}
						<Skeleton motion="pulse" class="mb-2 h-3 w-full bg-accent-border/40" />
						<Skeleton motion="pulse" class="mb-2 h-3 w-5/6 bg-accent-border/40" />
						<Skeleton motion="pulse" class="h-2.5 w-1/3 bg-accent-border/40" />
					{:else}
						<p class="text-[15px] font-medium leading-snug text-accent-text">“{item.quote}”</p>
						<p class="mt-2 text-xs font-medium text-ink-secondary">{item.attribution}</p>
					{/if}
				</div>
			{:else}
				<div class="mb-4 break-inside-avoid rounded-[8px] border border-line-subtle bg-canvas p-4 shadow-sm">
					{#if mode === 'loading'}
						<Skeleton motion="pulse" class="mb-2 h-8 w-1/2" />
						<Skeleton motion="pulse" class="mb-2 h-2.5 w-2/3" />
						<Skeleton motion="pulse" class="h-2.5 w-1/3" />
					{:else}
						<p class="text-3xl font-bold tabular-nums text-accent-text">{item.value}</p>
						<p class="mt-1 text-sm font-medium text-ink">{item.label}</p>
						<p class="mt-1 text-xs text-ink-tertiary">{item.meta}</p>
					{/if}
				</div>
			{/if}
		{/each}
	</div>
</div>
