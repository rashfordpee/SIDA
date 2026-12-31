<script lang="ts">
	import Table, { type TableColumn } from '$lib/sida/components/Table.svelte';
	import SearchField from '$lib/sida/components/SearchField.svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';

	export interface PatientRow {
		id: string;
		name: string;
		idNumber: string;
		careGiver: string;
		lastVisit: string;
		record: string;
	}

	interface Props {
		data: PatientRow[];
	}

	let { data }: Props = $props();

	let query = $state('');

	const columns: TableColumn[] = [{ id: 'name', label: 'Patient' }, { id: 'record', label: 'Record' }];

	const filtered = $derived(
		query.trim()
			? data.filter((p) =>
					`${p.name} ${p.record} ${p.careGiver}`.toLowerCase().includes(query.trim().toLowerCase())
				)
			: data
	);
</script>

<div class="flex flex-col gap-2">
	<BackNavigation parent="Home" href="/" />
	<SearchField bind:value={query} placeholder="Search patients" />
	{#if filtered.length === 0}
		<EmptyState
			variant="search"
			{query}
			description="Try a different search within patients."
			actionLabel="Clear search"
			onAction={() => (query = '')}
		/>
	{:else}
		<Table
			columns={columns}
			rows={filtered as unknown as Record<string, unknown>[]}
			getRowId={(r) => String(r.id)}
			minWidth="40rem"
			emptyText="No patients to show"
		>
			{#snippet cell(row, column)}
				{#if column.id === 'name'}
					<p title={`${row.name}`} class="truncate text-sm font-medium text-ink">{row.name}</p>
				{:else if column.id === 'record'}
					<p title={`${row.record}, ${row.careGiver}`} class="truncate text-xs text-ink-tertiary">{row.record}, {row.careGiver}</p>
				{/if}
			{/snippet}
		</Table>
	{/if}
</div>