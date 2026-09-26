<script lang="ts">
	import Skeleton, { type SkeletonMotion } from '../candidates/loading/_shared/Skeleton.svelte';
	import CARD01 from '../candidates/cards/CARD-01.svelte';
	import PropBar from '../candidates/_shared/PropBar.svelte';

	let motion = $state<SkeletonMotion>('pulse');
	let showFinal = $state(false);

	const motionOptions: Array<{ value: SkeletonMotion; label: string }> = [
		{ value: 'pulse', label: 'Pulse' },
		{ value: 'static', label: 'Static' },
		{ value: 'shimmer', label: 'Shimmer' }
	];
</script>

<div class="flex w-full flex-col gap-4">
	<div class="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[4px] border border-line-subtle bg-panel px-4 py-2.5">
		<PropBar label="Motion" options={motionOptions} value={motion} onchange={(v) => (motion = v as SkeletonMotion)} />
		<PropBar
			label="Reference"
			options={[
				{ value: 'skeleton', label: 'Skeleton' },
				{ value: 'final', label: 'Final card' }
			]}
			value={showFinal ? 'final' : 'skeleton'}
			onchange={(v) => (showFinal = v === 'final')}
		/>
	</div>

	{#if showFinal}
		<CARD01 radius="8" density="standard" />
	{:else}
		<div role="status" class="w-full overflow-hidden rounded-[8px] border border-line-subtle bg-canvas shadow-sm">
			<span class="sr-only">Loading media card…</span>
			<Skeleton {motion} class="aspect-[16/9] w-full" />
			<div class="space-y-2.5 p-5">
				<div class="flex items-center justify-between">
					<Skeleton {motion} class="h-3 w-1/4" />
					<Skeleton {motion} class="h-3 w-10" />
				</div>
				<Skeleton {motion} class="h-4 w-2/3" />
				<Skeleton {motion} class="h-3.5 w-full" />
				<Skeleton {motion} class="h-3.5 w-4/5" />
				<div class="flex items-center justify-between border-t border-line-subtle pt-3">
					<Skeleton {motion} class="h-3 w-16" />
					<Skeleton {motion} class="h-3 w-14" />
				</div>
			</div>
		</div>
	{/if}
</div>