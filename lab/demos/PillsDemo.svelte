<script lang="ts">
	import PILL_01 from '../candidates/pills/PILL-01.svelte';
	import PILL_02 from '../candidates/pills/PILL-02.svelte';
	import PILL_03 from '../candidates/pills/PILL-03.svelte';
	import type { LabPillTone } from '../candidates/pills/PILL-01.svelte';
	import type { LabStatusTone } from '../candidates/pills/PILL-02.svelte';

	interface Props {
		variant?: 'count' | 'status' | 'tag';
	}

	let { variant = 'count' }: Props = $props();

	const countSpecs: Array<{ count: number; tone: LabPillTone }> = [
		{ count: 3, tone: 'accent' },
		{ count: 12, tone: 'warning' },
		{ count: 108, tone: 'danger' },
		{ count: 4, tone: 'neutral' }
	];

	const statusTones: LabStatusTone[] = ['success', 'warning', 'danger', 'information', 'neutral'];
</script>

{#if variant === 'count'}
	<div class="flex w-full flex-col gap-5">
		<div class="flex flex-wrap items-center gap-3">
			{#each countSpecs as spec (spec.count + spec.tone)}
				<PILL_01 count={spec.count} tone={spec.tone} />
			{/each}
		</div>
		<div class="flex flex-col gap-3 rounded-[4px] border border-line-subtle bg-canvas px-4 py-3">
			<p class="text-sm text-ink">Text + pill visual centre alignment — the row centres the pill, never baseline.</p>
			<div class="flex items-center gap-2">
				<span class="text-sm font-medium text-ink">InfoNET</span>
				<PILL_01 count={3} tone="accent" />
				<span class="text-sm text-ink-tertiary">· 2 unread alerts</span>
			</div>
			<div class="flex items-center gap-2">
				<span class="text-sm font-medium text-ink">Pending requests</span>
				<PILL_01 count={12} tone="warning" />
			</div>
		</div>
	</div>
{:else if variant === 'status'}
	<div class="flex w-full flex-col gap-4">
		<div class="flex flex-wrap items-center gap-2">
			{#each statusTones as tone (tone)}
				<PILL_02 status={tone} label={tone} />
			{/each}
		</div>
		<div class="flex flex-col gap-2 rounded-[4px] border border-line-subtle bg-canvas px-4 py-3">
			<div class="flex items-center gap-2"><span class="text-sm text-ink">Payment confirmed</span><PILL_02 status="success" label="Confirmed" size="sm" /></div>
			<div class="flex items-center gap-2"><span class="text-sm text-ink">Appointment request</span><PILL_02 status="warning" label="Tentative" size="sm" /></div>
			<div class="flex items-center gap-2"><span class="text-sm text-ink">Device sign-in</span><PILL_02 status="danger" label="Needs review" size="sm" /></div>
		</div>
	</div>
{:else}
	<div class="flex w-full flex-col gap-4">
		<div class="flex flex-wrap items-center gap-2">
			<PILL_03 label="Finance" />
			<PILL_03 label="Q3 2026" tone="accent" />
			<PILL_03 label="Approved" tone="accent" />
			<PILL_03 label="Draft" />
		</div>
		<div class="flex flex-col gap-3">
			<p class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Filter chips (selectable)</p>
			<div class="flex flex-wrap items-center gap-2">
				<PILL_03 label="All" role="chip" selected={true} />
				<PILL_03 label="Payments" role="chip" />
				<PILL_03 label="Requests" role="chip" />
				<PILL_03 label="Reports" role="chip" />
			</div>
		</div>
	</div>
{/if}