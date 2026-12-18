<script lang="ts">
	import { ChevronLeft, ChevronRight, RefreshCw, Inbox } from '@lucide/svelte';
	import { payiqueTransactions } from '$mock/payiqueMock';
	import { formatNaira } from '$lib/sida/foundation/format';
	import Skeleton from '../loading/_shared/Skeleton.svelte';

	type TableState = 'data' | 'loading' | 'empty' | 'error';

	let tableState = $state<TableState>('data');
	let page = $state(1);
	const perPage = 3;
	const pages = $derived(Math.max(1, Math.ceil(payiqueTransactions.length / perPage)));
	const pageRows = $derived(payiqueTransactions.slice((page - 1) * perPage, page * perPage));
</script>

<div class="flex w-full flex-col gap-3">
	<div class="flex flex-wrap items-center gap-2">
		<span class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">State</span>
		{#each ['data', 'loading', 'empty', 'error'] as s (s)}
			<button
				type="button"
				onclick={() => { tableState = s as TableState; page = 1; }}
				class="rounded-[4px] px-2.5 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {tableState === s ? 'bg-accent text-accent-contrast' : 'bg-elevated text-ink-secondary hover:bg-elevated'}"
			>
				{s}
			</button>
		{/each}
	</div>

	<div class="w-full overflow-x-auto rounded-[4px] border border-line-subtle bg-canvas shadow-sm">
		{#if tableState === 'loading'}
			<div class="w-full min-w-[32rem] p-4">
				<Skeleton motion="pulse" class="mb-2 h-3 w-1/4" />
				<Skeleton motion="pulse" class="mb-2 h-8 w-full" />
				<Skeleton motion="pulse" class="mb-2 h-8 w-full" />
				<Skeleton motion="pulse" class="mb-2 h-8 w-full" />
			</div>
		{:else if tableState === 'empty'}
			<div class="flex min-w-[32rem] flex-col items-center justify-center gap-2 px-4 py-12 text-center">
				<span aria-hidden="true" class="flex size-10 items-center justify-center rounded-full bg-elevated text-ink-tertiary">
					<Inbox class="size-4" />
				</span>
				<p class="text-sm font-medium text-ink">No transactions yet</p>
				<p class="text-sm text-ink-tertiary">Transactions you make will appear here.</p>
			</div>
		{:else if tableState === 'error'}
			<div class="flex min-w-[32rem] flex-col items-center justify-center gap-2 px-4 py-12 text-center">
				<p class="text-sm font-semibold text-ink">Could not load transactions</p>
				<p class="text-sm text-ink-tertiary">Something interrupted the sync with your account.</p>
				<button
					type="button"
					onclick={() => (tableState = 'data')}
					class="mt-1 inline-flex min-h-9 items-center gap-2 rounded-[4px] px-3 text-sm font-semibold text-accent-text transition hover:bg-accent-subtle focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<RefreshCw class="size-4" aria-hidden="true" />
					Retry
				</button>
			</div>
		{:else}
			<table class="w-full min-w-[32rem] border-collapse text-sm">
				<thead>
					<tr class="border-b border-line-subtle bg-panel text-left text-xs uppercase tracking-wide text-ink-tertiary">
						<th class="px-3 py-3 font-medium">Beneficiary</th>
						<th class="px-3 py-3 font-medium">Amount</th>
						<th class="px-3 py-3 font-medium">Date</th>
					</tr>
				</thead>
				<tbody>
					{#each pageRows as t (t.id)}
						<tr class="border-b border-line-subtle last:border-b-0 hover:bg-elevated">
							<td class="px-3 py-3 font-medium text-ink">{t.beneficiary}</td>
							<td class="whitespace-nowrap px-3 py-3 font-semibold tabular-nums text-ink">{formatNaira(t.amount)}</td>
							<td class="whitespace-nowrap px-3 py-3 text-ink-tertiary">{t.date}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		{/if}
	</div>

	<nav aria-label="Pagination" class="flex items-center justify-between gap-3">
		<span class="text-xs text-ink-tertiary">Page {page} of {pages}</span>
		<div class="flex items-center gap-1">
			<button
				type="button"
				aria-label="Previous page"
				disabled={page <= 1}
				onclick={() => (page = Math.max(1, page - 1))}
				class="flex size-9 items-center justify-center rounded-[4px] border border-line-default bg-canvas text-ink-secondary transition hover:bg-elevated disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<ChevronLeft class="size-4" aria-hidden="true" />
			</button>
			{#each Array(pages) as _, i (i)}
				<button
					type="button"
					aria-current={page === i + 1 ? 'page' : undefined}
					onclick={() => (page = i + 1)}
					class="min-w-9 rounded-[4px] border px-2 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {page === i + 1 ? 'border-accent bg-accent text-accent-contrast' : 'border-line-default bg-canvas text-ink-secondary hover:bg-elevated'}"
				>
					{i + 1}
				</button>
			{/each}
			<button
				type="button"
				aria-label="Next page"
				disabled={page >= pages}
				onclick={() => (page = Math.min(pages, page + 1))}
				class="flex size-9 items-center justify-center rounded-[4px] border border-line-default bg-canvas text-ink-secondary transition hover:bg-elevated disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<ChevronRight class="size-4" aria-hidden="true" />
			</button>
		</div>
	</nav>
</div>