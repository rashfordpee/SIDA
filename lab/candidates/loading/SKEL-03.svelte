<script lang="ts">
	import Skeleton, { type SkeletonMotion } from './_shared/Skeleton.svelte';

	type DataVariant = 'table' | 'list' | 'profile' | 'dashboard';

	interface Props {
		variant?: DataVariant;
		rows?: number;
		motion?: SkeletonMotion;
		class?: string;
	}

	let { variant = 'table', rows = 5, motion = 'pulse', class: klass = '' }: Props = $props();
</script>

<div role="status" class="w-full {klass}">
	<span class="sr-only">Loading data…</span>

	{#if variant === 'table'}
		<div class="overflow-hidden rounded-[4px] border border-line-subtle bg-canvas">
			<div class="grid grid-cols-[2fr_1fr_1fr] gap-3 border-b border-line-subtle bg-panel px-4 py-3">
				<Skeleton {motion} class="h-3 w-2/3" />
				<Skeleton {motion} class="h-3 w-1/2" />
				<Skeleton {motion} class="h-3 w-1/3" />
			</div>
			{#each Array(rows) as _, i (i)}
				<div class="grid grid-cols-[2fr_1fr_1fr] items-center gap-3 border-b border-line-subtle px-4 py-3.5 last:border-b-0">
					<Skeleton {motion} class="h-3.5 w-3/4" />
					<Skeleton {motion} class="h-3.5 w-2/3" />
					<Skeleton {motion} class="h-3.5 w-1/2" />
				</div>
			{/each}
		</div>
	{:else if variant === 'list'}
		<div class="flex flex-col gap-1.5">
			{#each Array(rows) as _, i (i)}
				<div class="flex items-center gap-3 rounded-[4px] px-2 py-2.5">
					<Skeleton {motion} class="size-8 shrink-0 rounded-full" />
					<div class="min-w-0 flex-1">
						<Skeleton {motion} class="mb-1.5 h-3.5 w-1/2" />
						<Skeleton {motion} class="h-3 w-2/3" />
					</div>
				</div>
			{/each}
		</div>
	{:else if variant === 'profile'}
		<div class="flex items-center gap-4 rounded-[4px] border border-line-subtle bg-canvas p-4">
			<Skeleton {motion} class="size-12 shrink-0 rounded-full" />
			<div class="min-w-0 flex-1">
				<Skeleton {motion} class="mb-2 h-4 w-1/3" />
				<Skeleton {motion} class="h-3.5 w-1/2" />
			</div>
			<Skeleton {motion} class="h-3.5 w-16" />
		</div>
	{:else}
		<div class="grid grid-cols-2 gap-3 @md:grid-cols-4">
			{#each Array(4) as _, i (i)}
				<div class="rounded-[4px] border border-line-subtle bg-canvas p-4">
					<Skeleton {motion} class="mb-2 h-3 w-1/3" />
					<Skeleton {motion} class="h-5 w-2/3" />
				</div>
			{/each}
		</div>
		<div class="mt-3 rounded-[4px] border border-line-subtle bg-canvas p-4">
			<Skeleton {motion} class="mb-3 h-3 w-1/4" />
			<Skeleton {motion} class="mb-2 h-3 w-full" />
			<Skeleton {motion} class="mb-2 h-3 w-5/6" />
			<Skeleton {motion} class="h-3 w-2/3" />
		</div>
	{/if}
</div>