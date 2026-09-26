<script lang="ts">
	import Skeleton, { type SkeletonMotion } from '../candidates/loading/_shared/Skeleton.svelte';
	import PILL from '../candidates/pills/PILL-02.svelte';
	import { payiqueTransactions } from '$mock/payiqueMock';
	import { formatNaira } from '$lib/sida/foundation/format';
	import PropBar from '../candidates/_shared/PropBar.svelte';

	let motion = $state<SkeletonMotion>('pulse');
	let showFinal = $state(false);

	const motionOptions: Array<{ value: SkeletonMotion; label: string }> = [
		{ value: 'pulse', label: 'Pulse' },
		{ value: 'static', label: 'Static' },
		{ value: 'shimmer', label: 'Shimmer' }
	];

	const rows = payiqueTransactions.slice(0, 5);

	const statusTone = (s: string) => (s === 'confirmed' ? 'success' : s === 'pending' ? 'warning' : 'danger');
	const statusLabel = (s: string) => (s === 'confirmed' ? 'Confirmed' : s === 'pending' ? 'Pending' : 'Failed');
</script>

<div class="flex w-full flex-col gap-4">
	<div class="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[4px] border border-line-subtle bg-panel px-4 py-2.5">
		<PropBar label="Motion" options={motionOptions} value={motion} onchange={(v) => (motion = v as SkeletonMotion)} />
		<PropBar
			label="Reference"
			options={[
				{ value: 'skeleton', label: 'Skeleton' },
				{ value: 'final', label: 'Final data' }
			]}
			value={showFinal ? 'final' : 'skeleton'}
			onchange={(v) => (showFinal = v === 'final')}
		/>
	</div>

	<div class="w-full overflow-hidden rounded-[4px] border border-line-subtle bg-canvas shadow-sm">
		{#if showFinal}
			<table class="w-full border-collapse text-sm">
				<thead>
					<tr class="border-b border-line-subtle bg-panel text-left text-xs uppercase tracking-wide text-ink-tertiary">
						<th class="px-4 py-3 font-medium">Beneficiary</th>
						<th class="px-4 py-3 text-right font-medium">Amount</th>
						<th class="px-4 py-3 font-medium">Status</th>
						<th class="px-4 py-3 font-medium">Date</th>
					</tr>
				</thead>
				<tbody>
					{#each rows as t (t.id)}
						<tr class="border-b border-line-subtle last:border-b-0">
							<td class="px-4 py-3 font-medium text-ink">{t.beneficiary}</td>
							<td class="whitespace-nowrap px-4 py-3 text-right font-semibold tabular-nums text-ink">{formatNaira(t.amount)}</td>
							<td class="px-4 py-3"><PILL status={statusTone(t.status)} label={statusLabel(t.status)} size="sm" /></td>
							<td class="whitespace-nowrap px-4 py-3 text-ink-tertiary">{t.date}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		{:else}
			<div role="status" class="w-full">
				<span class="sr-only">Loading data…</span>
				<div class="grid grid-cols-[2fr_1fr_1fr_1fr] gap-3 border-b border-line-subtle bg-panel px-4 py-3">
					<Skeleton {motion} class="h-3 w-2/3" />
					<Skeleton {motion} class="h-3 w-1/2" />
					<Skeleton {motion} class="h-3 w-1/3" />
					<Skeleton {motion} class="h-3 w-1/3" />
				</div>
				{#each Array(5) as _, i (i)}
					<div class="grid grid-cols-[2fr_1fr_1fr_1fr] items-center gap-3 border-b border-line-subtle px-4 py-3.5 last:border-b-0">
						<Skeleton {motion} class="h-3.5 w-3/4" />
						<Skeleton {motion} class="h-3.5 w-2/3" />
						<Skeleton {motion} class="h-3.5 w-1/2" />
						<Skeleton {motion} class="h-3.5 w-1/2" />
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>