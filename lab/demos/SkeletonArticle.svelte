<script lang="ts">
	import Skeleton, { type SkeletonMotion } from '../candidates/loading/_shared/Skeleton.svelte';
	import SKEL01 from '../candidates/loading/SKEL-01.svelte';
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
				{ value: 'final', label: 'Final content' }
			]}
			value={showFinal ? 'final' : 'skeleton'}
			onchange={(v) => (showFinal = v === 'final')}
		/>
	</div>

	<div class="rounded-[4px] border border-line-subtle bg-canvas shadow-sm">
		{#if showFinal}
			<article class="p-6">
				<p class="text-xs font-semibold uppercase tracking-wide text-accent-text">Hall of Fame</p>
				<h3 class="mt-1 text-xl font-semibold text-ink">Lagos Industrial Suppliers</h3>
				<p class="mt-2 text-sm leading-relaxed text-ink-secondary">
					Consistent weekly payroll and supplier settlements routed through PayIQue for over a year. The finance team
					reconciles every batch in the Command Centre before it leaves the wallet.
				</p>
				<p class="mt-2 text-sm leading-relaxed text-ink-secondary">
					This second paragraph keeps the reference article tall enough that the skeleton geometry and the loaded copy
					occupy the same vertical footprint — so the swap never shifts the layout.
				</p>
			</article>
		{:else}
			<div class="p-6">
				<SKEL01 {motion} lines={5} />
			</div>
		{/if}
	</div>
</div>