<script lang="ts">
	import { ChevronDown, ArrowUpDown, ArrowUp, ArrowDown, Search, ReceiptText, Trash2 } from '@lucide/svelte';
	import { payiqueTransactions } from '$mock/payiqueMock';
	import { formatNaira } from '$lib/sida/foundation/format';
	import Table, { type TableColumn } from '$lib/sida/components/Table.svelte';
	import type { MenuItem } from '$lib/sida/components/Menu.svelte';
	import PILL from '../pills/PILL-02.svelte';

	let query = $state('');
	let sortDir: 'asc' | 'desc' | null = $state(null);
	let expanded = $state<string | null>(null);
	let selected = $state<Set<string>>(new Set());

	const rows = $derived(
		[...payiqueTransactions]
			.filter((t) =>
				`${t.beneficiary} ${t.purpose} ${t.reference} ${t.status}`
					.toLowerCase()
					.includes(query.toLowerCase().trim())
			)
			.sort((a, b) =>
				sortDir === 'asc' ? a.amount - b.amount : sortDir === 'desc' ? b.amount - a.amount : 0
			)
	);

	const allSelected = $derived(rows.length > 0 && rows.every((r) => selected.has(r.id)));
	const selectedCount = $derived(selected.size);

	function toggleSelect(id: string) {
		const next = new Set(selected);
		if (next.has(id)) next.delete(id);
		else next.add(id);
		selected = next;
	}
	function toggleAll() {
		selected = allSelected ? new Set() : new Set(rows.map((r) => r.id));
	}
	function toggleSort() {
		sortDir = sortDir === 'asc' ? 'desc' : sortDir === 'desc' ? null : 'asc';
	}

	const statusTone = (s: string) =>
		s === 'confirmed' ? 'success' : s === 'pending' ? 'warning' : 'danger';
	const statusLabel = (s: string) =>
		s === 'confirmed' ? 'Confirmed' : s === 'pending' ? 'Pending' : 'Failed';

	// Production Table audit block: the same rows through the published
	// Table with rowActions (vertical 3-dot trigger, promoted from OVL-03).
	const auditColumns: TableColumn[] = [
		{ id: 'beneficiary', label: 'Beneficiary' },
		{ id: 'amount', label: 'Amount', sortable: true },
		{ id: 'status', label: 'Status' }
	];
	const auditRows = $derived(
		rows.map((t) => ({
			id: t.id,
			beneficiary: t.beneficiary,
			amount: formatNaira(t.amount),
			status: statusLabel(t.status)
		}))
	);
	const auditActions = (row: Record<string, unknown>): MenuItem[] => [
		{ id: 'receipt', label: 'View receipt', icon: ReceiptText },
		{ id: 'delete', label: 'Delete record', icon: Trash2, danger: true }
	];
	let lastAuditAction = $state<string | null>(null);
</script>

<div class="flex w-full flex-col gap-3">
	<div class="flex flex-wrap items-center gap-2">
		<div class="relative min-w-0 flex-1 basis-56">
			<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-tertiary">
				<Search class="size-4" />
			</span>
			<input
				type="search"
				aria-label="Filter transactions"
				bind:value={query}
				placeholder="Filter by name, reference or status…"
				class="min-h-10 w-full rounded-[4px] border border-line-default bg-canvas py-2 pl-9 pr-3 text-[16px] text-ink placeholder:text-ink-tertiary transition focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			/>
		</div>
		<button
			type="button"
			onclick={toggleSort}
			class="inline-flex min-h-10 items-center gap-2 rounded-[4px] border border-line-default bg-canvas px-3 text-sm font-medium text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			{#if sortDir === 'asc'}
				<ArrowUp class="size-4" aria-hidden="true" />
			{:else if sortDir === 'desc'}
				<ArrowDown class="size-4" aria-hidden="true" />
			{:else}
				<ArrowUpDown class="size-4" aria-hidden="true" />
			{/if}
			Amount
		</button>
		{#if selectedCount > 0}
			<span class="text-sm text-ink-secondary">{selectedCount} selected</span>
		{/if}
	</div>

	<div class="w-full overflow-x-auto rounded-[4px] border border-line-subtle bg-canvas shadow-sm">
		<table class="w-full min-w-[40rem] border-collapse text-sm">
			<thead>
				<tr class="border-b border-line-subtle bg-panel text-left text-xs uppercase tracking-wide text-ink-tertiary">
					<th class="w-10 px-3 py-3">
						<input
							type="checkbox"
							aria-label="Select all rows"
							checked={allSelected}
							onchange={toggleAll}
							class="size-4 accent-[var(--sida-product-accent)]"
						/>
					</th>
					<th class="min-w-[11rem] px-3 py-3 font-medium">Beneficiary</th>
					<th class="min-w-[8rem] px-3 py-3 text-left font-medium">Amount</th>
					<th class="min-w-[6.5rem] px-3 py-3 font-medium">Status</th>
					<th class="whitespace-nowrap px-3 py-3 font-medium">Date</th>
					<th class="w-12 px-3 py-3"><span class="sr-only">Details</span></th>
				</tr>
			</thead>
			<tbody>
				{#each rows as t (t.id)}
					{@const isSelected = selected.has(t.id)}
					{@const isExpanded = expanded === t.id}
					<tr
						class="border-b border-line-subtle transition-colors last:border-b-0 {isSelected
							? 'bg-accent-subtle shadow-[inset_2px_0_0_0_var(--sida-product-accent)] hover:shadow-[inset_2px_0_0_0_var(--sida-product-accent),inset_0_0_0_1px_var(--sida-product-accent-border)]'
							: 'hover:bg-elevated'}"
					>
						<td class="px-3 py-3 align-middle">
							<input
								type="checkbox"
								aria-label={`Select ${t.beneficiary}`}
								checked={isSelected}
								onchange={() => toggleSelect(t.id)}
								class="size-4 accent-[var(--sida-product-accent)]"
							/>
						</td>
					<td class="min-w-0 px-3 py-3 align-middle">
						<p class="truncate font-medium text-ink">{t.beneficiary}</p>
						<p class="truncate text-xs text-ink-tertiary">{t.reference}</p>
					</td>
					<td class="whitespace-nowrap px-3 py-3 text-left font-semibold tabular-nums text-ink">{formatNaira(t.amount)}</td>
					<td class="px-3 py-3 align-middle">
						<PILL status={statusTone(t.status)} label={statusLabel(t.status)} size="sm" />
					</td>
					<td class="whitespace-nowrap px-3 py-3 text-ink-tertiary">{t.date}</td>
						<td class="px-3 py-3 text-right">
							<button
								type="button"
								aria-label={isExpanded ? 'Hide details' : 'Show details'}
								aria-expanded={isExpanded}
								onclick={() => (expanded = isExpanded ? null : t.id)}
								class="inline-flex size-9 items-center justify-center rounded-[4px] text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
							>
								<ChevronDown class="size-4 transition-transform {isExpanded ? 'rotate-180' : ''}" aria-hidden="true" />
							</button>
						</td>
					</tr>
					{#if isExpanded}
						<tr class="border-b border-line-subtle bg-panel last:border-b-0">
							<td colspan="6" class="px-3 py-3">
								<div class="grid gap-2 sm:grid-cols-3">
									<div>
										<p class="text-xs uppercase tracking-wide text-ink-tertiary">Purpose</p>
										<p class="text-sm text-ink">{t.purpose}</p>
									</div>
									<div>
										<p class="text-xs uppercase tracking-wide text-ink-tertiary">Counterparty</p>
										<p class="text-sm text-ink">{t.counterparty}</p>
									</div>
									<div>
										<p class="text-xs uppercase tracking-wide text-ink-tertiary">Reference</p>
										<p class="text-sm text-ink">{t.reference}</p>
									</div>
								</div>
							</td>
						</tr>
					{/if}
				{:else}
					<tr>
						<td colspan="6" class="px-4 py-10 text-center text-sm text-ink-tertiary">
							No transactions match “{query}”.
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<p class="text-xs text-ink-tertiary">
		On mobile the table stays a table and scrolls horizontally inside its own viewport — it is not
		converted into cards.
	</p>

	<div class="mt-6 flex w-full flex-col gap-2 border-t border-line-subtle pt-4">
		<p class="text-sm font-semibold text-ink">Production Table + row actions (promoted)</p>
		<p class="text-xs text-ink-tertiary">
			The same rows through the published Table component with per-row overflow menus (vertical
			3-dot trigger). Pick an action to verify the callback path.
		</p>
		<Table
			columns={auditColumns}
			rows={auditRows}
			getRowId={(row) => String(row.id)}
			getRowLabel={(row) => String(row.beneficiary)}
			rowActions={auditActions}
			onRowAction={(row, id) => (lastAuditAction = `${id} on ${String(row.beneficiary)}`)}
		/>
		{#if lastAuditAction}
			<p class="text-xs text-ink-tertiary">Last action: {lastAuditAction}</p>
		{/if}
	</div>
</div>