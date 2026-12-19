<script lang="ts">
	export type SkeletonMotion = 'static' | 'pulse' | 'shimmer';
	export type SkeletonVariant = 'text' | 'card' | 'data';
	export type DataVariant = 'table' | 'list' | 'profile' | 'dashboard';

	interface Props {
		/** Which shape: text, card, or data */
		variant?: SkeletonVariant;
		/** Still, pulsing, or shimmering */
		motion?: SkeletonMotion;
		/** number of paragraph lines (variant="text") */
		lines?: number;
		/** number of rows (variant="data") */
		rows?: number;
		/** sub-layout for variant="data" */
		dataVariant?: DataVariant;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		variant = 'text',
		motion = 'pulse',
		lines = 4,
		rows = 5,
		dataVariant = 'table',
		class: klass = ''
	}: Props = $props();

	const barClass = $derived(
		motion === 'pulse' ? 'animate-pulse' : motion === 'shimmer' ? 'skeleton-bar--shimmer' : ''
	);
</script>

{#if variant === 'text'}
	<div role="status" class="w-full {klass}">
		<span class="relative"><span class="sr-only">Loading content…</span></span>
		<span aria-hidden="true" class="skeleton-bar mb-3 block h-5 w-1/3 {barClass}"></span>
		{#each Array(lines) as _, i (i)}
			<span
				aria-hidden="true"
				class="skeleton-bar mb-2 block h-3.5 last:mb-0 {barClass} {i === lines - 1 ? 'w-3/4' : 'w-full'}"
			></span>
		{/each}
	</div>
{:else if variant === 'card'}
	<div role="status" class="w-full overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-canvas shadow-sm {klass}">
		<span class="relative"><span class="sr-only">Loading media card…</span></span>
		<span aria-hidden="true" class="skeleton-bar block aspect-[16/9] w-full {barClass}"></span>
		<div class="space-y-2.5 p-4">
			<div class="flex items-center justify-between">
				<span aria-hidden="true" class="skeleton-bar block h-3 w-1/4 {barClass}"></span>
				<span aria-hidden="true" class="skeleton-bar block h-3 w-10 {barClass}"></span>
			</div>
			<span aria-hidden="true" class="skeleton-bar block h-4 w-2/3 {barClass}"></span>
			<span aria-hidden="true" class="skeleton-bar block h-3.5 w-full {barClass}"></span>
			<span aria-hidden="true" class="skeleton-bar block h-3.5 w-4/5 {barClass}"></span>
		</div>
	</div>
{:else if dataVariant === 'table'}
	<div role="status" class="w-full {klass}">
		<span class="relative"><span class="sr-only">Loading data…</span></span>
		<div class="overflow-hidden rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas">
			<div class="grid grid-cols-[2fr_1fr_1fr] gap-3 border-b border-line-subtle bg-panel px-4 py-3">
				<span aria-hidden="true" class="skeleton-bar block h-3 w-2/3 {barClass}"></span>
				<span aria-hidden="true" class="skeleton-bar block h-3 w-1/2 {barClass}"></span>
				<span aria-hidden="true" class="skeleton-bar block h-3 w-1/3 {barClass}"></span>
			</div>
			{#each Array(rows) as _, i (i)}
				<div class="grid grid-cols-[2fr_1fr_1fr] items-center gap-3 border-b border-line-subtle px-4 py-3.5 last:border-b-0">
					<span aria-hidden="true" class="skeleton-bar block h-3.5 w-3/4 {barClass}"></span>
					<span aria-hidden="true" class="skeleton-bar block h-3.5 w-2/3 {barClass}"></span>
					<span aria-hidden="true" class="skeleton-bar block h-3.5 w-1/2 {barClass}"></span>
				</div>
			{/each}
		</div>
	</div>
{:else if dataVariant === 'list'}
	<div role="status" class="w-full {klass}">
		<div class="relative">
			<span class="sr-only">Loading data…</span>
			<div class="flex w-full flex-col gap-1.5">
				{#each Array(rows) as _, i (i)}
					<div class="flex items-center gap-3 rounded-[var(--sida-radius-xs)] px-2 py-2.5">
						<span aria-hidden="true" class="skeleton-bar size-8 shrink-0 rounded-full {barClass}"></span>
						<div class="min-w-0 flex-1">
							<span aria-hidden="true" class="skeleton-bar mb-1.5 block h-3.5 w-1/2 {barClass}"></span>
							<span aria-hidden="true" class="skeleton-bar block h-3 w-2/3 {barClass}"></span>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
{:else if dataVariant === 'profile'}
	<div role="status" class="w-full {klass}">
		<span class="relative"><span class="sr-only">Loading data…</span></span>
		<div class="flex items-center gap-4 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-4">
			<span aria-hidden="true" class="skeleton-bar size-12 shrink-0 rounded-full {barClass}"></span>
			<div class="min-w-0 flex-1">
				<span aria-hidden="true" class="skeleton-bar mb-2 block h-4 w-1/3 {barClass}"></span>
				<span aria-hidden="true" class="skeleton-bar block h-3.5 w-1/2 {barClass}"></span>
			</div>
			<span aria-hidden="true" class="skeleton-bar block h-3.5 w-16 {barClass}"></span>
		</div>
	</div>
{:else}
	<div role="status" class="w-full {klass}">
		<span class="relative"><span class="sr-only">Loading data…</span></span>
		<div class="grid grid-cols-2 gap-3">
			{#each Array(4) as _, i (i)}
				<div class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-4">
					<span aria-hidden="true" class="skeleton-bar mb-2 block h-3 w-1/3 {barClass}"></span>
					<span aria-hidden="true" class="skeleton-bar block h-5 w-2/3 {barClass}"></span>
				</div>
			{/each}
		</div>
		<div class="mt-3 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-4">
			<span aria-hidden="true" class="skeleton-bar mb-3 block h-3 w-1/4 {barClass}"></span>
			<span aria-hidden="true" class="skeleton-bar mb-2 block h-3 w-full {barClass}"></span>
			<span aria-hidden="true" class="skeleton-bar mb-2 block h-3 w-5/6 {barClass}"></span>
			<span aria-hidden="true" class="skeleton-bar block h-3 w-2/3 {barClass}"></span>
		</div>
	</div>
{/if}

<style>
	.skeleton-bar {
		background: var(--sida-surface-elevated);
		border-radius: var(--sida-radius-xs);
	}

	.skeleton-bar--shimmer {
		background: linear-gradient(
			100deg,
			var(--sida-surface-elevated) 40%,
			color-mix(in srgb, var(--sida-surface-elevated) 55%, #ffffff 45%) 50%,
			var(--sida-surface-elevated) 60%
		);
		background-size: 200% 100%;
		animation: skeleton-sweep 2.4s ease-in-out infinite;
	}

	@keyframes skeleton-sweep {
		from {
			background-position: 120% 0;
		}
		to {
			background-position: -80% 0;
		}
	}
</style>
