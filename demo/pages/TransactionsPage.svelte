<script lang="ts">
	import Table, { type TableColumn, type SortDirection } from '$lib/sida/components/Table.svelte';
	import SearchField from '$lib/sida/components/SearchField.svelte';
	import Status from '$lib/sida/components/Status.svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import { formatNaira } from '$lib/sida/config/format';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';

	export interface TransactionRow {
		id: string;
		reference: string;
		beneficiary: string;
		amount: number;
		status: 'confirmed' | 'pending' | 'failed';
		date: string;
		purpose: string;
	}

	interface Props {
		data: TransactionRow[];
	}

	let { data }: Props = $props();

	let query = $state('');
	let sort = $state<{ column: string; direction: SortDirection } | null>(null);
	let selected = $state<string[]>([]);

	const columns: TableColumn[] = [
		{ id: 'beneficiary', label: 'Beneficiary' },
		{ id: 'amount', label: 'Amount', sortable: true },
		{ id: 'status', label: 'Status' }
	];

	const filtered = $derived(
		query.trim()
			? data.filter((t) =>
					`${t.beneficiary} ${t.reference} ${t.purpose} ${t.amount} ${formatNaira(t.amount)}`
						.toLowerCase()
						.includes(query.trim().toLowerCase())
				)
			: data
	);

	const sorted = $derived(
		[...filtered].sort((a, b) => {
			if (!sort) return 0;
			const dir = sort.direction === 'asc' ? 1 : -1;
			if (sort.column === 'amount') return (a.amount - b.amount) * dir;
			return 0;
		})
	);
</script>

<div class="flex flex-col gap-5">
	<BackNavigation parent="Home" href="/" />
	<SearchField bind:value={query} class="flex-1" placeholder="Search transactions" />
	{#if sorted.length === 0}
		<EmptyState
			variant="search"
			{query}
			description="Try a different search within transactions."
			actionLabel="Clear search"
			onAction={() => (query = '')}
		/>
	{:else}
		<Table
			columns={columns}
			rows={sorted as unknown as Record<string, unknown>[]}
			getRowId={(r) => String(r.id)}
			selectable
			bind:selected
			bind:sort
			getRowLabel={(r) => String(r.beneficiary)}
			minWidth="40rem"
			emptyText="No transactions to show"
		>
			{#snippet cell(row, column)}
				{#if column.id === 'beneficiary'}
					<div class="min-w-0">
						<p title={`${row.beneficiary}`} class="truncate text-sm font-medium text-ink">{row.beneficiary}</p>
						<p title={`${row.reference}, ${row.date}, ${row.purpose}`} class="truncate text-xs text-ink-tertiary">{row.reference}, {row.date}, {row.purpose}</p>
					</div>
				{:else if column.id === 'amount'}
					<span class="whitespace-nowrap text-sm font-semibold tabular-nums text-ink">{formatNaira(Number(row.amount))}</span>
				{:else if column.id === 'status'}
					{@const status = row.status as 'confirmed' | 'pending' | 'failed'}
					<Status
						status={status === 'confirmed' ? 'success' : status === 'pending' ? 'warning' : 'danger'}
						label={status === 'confirmed' ? 'Confirmed' : status === 'pending' ? 'Pending' : 'Failed'}
						size="sm"
					/>
				{/if}
			{/snippet}
		</Table>
	{/if}
</div>