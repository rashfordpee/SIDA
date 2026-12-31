<script lang="ts">
	import Table, { type TableColumn } from '$lib/sida/components/Table.svelte';
	import SearchField from '$lib/sida/components/SearchField.svelte';
	import Status from '$lib/sida/components/Status.svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';

	export interface AppointmentRow {
		id: string;
		patient: string;
		service: string;
		facility: string;
		date: string;
		time: string;
		status: 'confirmed' | 'tentative' | 'completed';
	}

	interface Props {
		data: AppointmentRow[];
	}

	let { data }: Props = $props();

	let query = $state('');

	const columns: TableColumn[] = [
		{ id: 'patient', label: 'Patient' },
		{ id: 'status', label: 'Status' }
	];

	const filtered = $derived(
		query.trim()
			? data.filter((a) =>
					`${a.patient} ${a.service} ${a.facility} ${a.date} ${a.time}`
						.toLowerCase()
						.includes(query.trim().toLowerCase())
				)
			: data
	);
</script>

<div class="flex flex-col gap-5">
	<BackNavigation parent="Home" href="/" />
	<SearchField bind:value={query} placeholder="Search appointments" />
	{#if filtered.length === 0}
		<EmptyState
			variant="search"
			{query}
			description="Try a different search within appointments."
			actionLabel="Clear search"
			onAction={() => (query = '')}
		/>
	{:else}
		<Table
			columns={columns}
			rows={filtered as unknown as Record<string, unknown>[]}
			getRowId={(r) => String(r.id)}
			minWidth="40rem"
			emptyText="No appointments to show"
		>
			{#snippet cell(row, column)}
				{#if column.id === 'patient'}
					<div class="min-w-0">
						<p title={`${row.patient}, ${row.service}`} class="truncate text-sm font-medium text-ink">{row.patient}, {row.service}</p>
						<p title={`${row.facility}, ${row.date} at ${row.time}`} class="truncate text-xs text-ink-tertiary">{row.facility}, {row.date} at {row.time}</p>
					</div>
				{:else if column.id === 'status'}
					{@const status = row.status as 'confirmed' | 'tentative' | 'completed'}
					<Status
						status={status === 'confirmed' ? 'success' : status === 'tentative' ? 'warning' : 'neutral'}
						label={status === 'confirmed' ? 'Confirmed' : status === 'tentative' ? 'Tentative' : 'Completed'}
						size="sm"
					/>
				{/if}
			{/snippet}
		</Table>
	{/if}
</div>