<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ChevronDown, ArrowUpDown, ArrowUp, ArrowDown, EllipsisVertical } from '@lucide/svelte';
	import Menu, { type MenuItem } from './Menu.svelte';
	import Checkbox from './Checkbox.svelte';

	export interface TableColumn {
		id: string;
		label: string;
		/** allow sorting on this column via its header (tri-state: none → asc → desc) */
		sortable?: boolean;
	}

	export type SortDirection = 'asc' | 'desc';

	interface Props {
		/** The columns: { id, label, align? } */
		columns: TableColumn[];
		/** The row data */
		rows?: Record<string, unknown>[];
		/** stable id for each row (keys the each block and drives selection) */
		getRowId: (row: Record<string, unknown>) => string;
		/** custom cell content (status pill, formatted value, etc.); default renders the raw value */
		cell?: Snippet<[row: Record<string, unknown>, column: TableColumn]>;
		/** Shows row checkboxes */
		selectable?: boolean;
		/** Checked row ids (two-way) */
		selected?: string[];
		/** currently sorted column id and direction (bindable; parent owns the actual row sorting) */
		sort?: { column: string; direction: SortDirection } | null;
		/** human label per row, used for the select checkbox aria-label (e.g. "Select {name}") */
		getRowLabel?: (row: Record<string, unknown>) => string;
		/** Rows open a detail row */
		expandable?: boolean;
		/** The open row id (two-way) */
		expandedId?: string | null;
		/** expanded-row content */
		detail?: Snippet<[row: Record<string, unknown>]>;
		/**
		 * Per-row overflow actions. When provided, a trailing actions column
		 * renders a vertical-ellipsis Menu per row (promoted from Lab trial
		 * OVL-03 — approved orientation for row actions). The callback decides
		 * each row's items, so different pages/rows get different menus; Table
		 * owns the trigger, direction flip and labelling.
		 */
		rowActions?: (row: Record<string, unknown>) => MenuItem[];
		/** fired with the row and the chosen action id */
		onRowAction?: (row: Record<string, unknown>, id: string) => void;
		/** base accessible name for row menus (row label appended when known) */
		rowActionsLabel?: string;
		/** Text when there are no rows */
		emptyText?: string;
		/** minimum width for the <table> (e.g. "40rem"); the table stays a table
		 *  and scrolls horizontally instead of squeezing its columns */
		minWidth?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		columns,
		rows = [],
		getRowId,
		cell,
		selectable = false,
		selected = $bindable([]),
		sort = $bindable(null),
		getRowLabel,
		expandable = false,
		expandedId = $bindable(null),
		detail,
		rowActions,
		onRowAction,
		rowActionsLabel = 'Row actions',
		emptyText = 'No rows to show',
		minWidth = '',
		class: klass = ''
	}: Props = $props();

	const allSelected = $derived(rows.length > 0 && rows.every((r) => selected.includes(getRowId(r))));
	const hasActions = $derived(rowActions !== undefined);
	const colSpan = $derived(
		columns.length + (selectable ? 1 : 0) + (expandable ? 1 : 0) + (hasActions ? 1 : 0)
	);
	const selectedCount = $derived(selected.length);

	function toggleSelect(id: string) {
		selected = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
	}
	function toggleAll() {
		selected = allSelected ? [] : rows.map((r) => getRowId(r));
	}

	/** tri-state sort toggle on a sortable header */
	function toggleSort(columnId: string) {
		if (sort && sort.column === columnId) {
			sort =
				sort.direction === 'asc'
					? { column: columnId, direction: 'desc' }
					: null;
		} else {
			sort = { column: columnId, direction: 'asc' };
		}
	}

	function sortIcon(columnId: string) {
		if (sort && sort.column === columnId) {
			return sort.direction === 'asc' ? ArrowUp : ArrowDown;
		}
		return ArrowUpDown;
	}

	function ariaSort(columnId: string) {
		if (sort && sort.column === columnId) {
			return sort.direction === 'asc' ? 'ascending' : 'descending';
		}
		return 'none';
	}
</script>

<div class="w-full min-w-0 max-w-full overflow-x-auto rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas shadow-sm {klass}">
	{#if selectable && selectedCount > 0}
		<div class="border-b border-line-subtle bg-panel px-3 py-2 text-xs font-medium text-ink-secondary">
			{selectedCount} selected
		</div>
	{/if}
	<table class="w-full border-collapse text-sm" style:min-width={minWidth || undefined}>
		<thead>
			<tr class="border-b border-line-subtle bg-panel text-left text-xs uppercase tracking-wide text-ink-tertiary">
				{#if selectable}
					<th class="w-10 px-3 py-3">
						<Checkbox
							size="sm"
							checked={allSelected}
							indeterminate={selectedCount > 0 && !allSelected}
							aria-label="Select all rows"
							onchange={toggleAll}
							class="align-middle"
						/>
					</th>
				{/if}
				{#each columns as column (column.id)}
					{@const Icon = sortIcon(column.id)}
					<th
						class="px-3 py-3 font-medium"
						aria-sort={column.sortable ? ariaSort(column.id) : undefined}
					>
						{#if column.sortable}
							<button
								type="button"
								onclick={() => toggleSort(column.id)}
								class="inline-flex items-center gap-1 rounded-[var(--sida-radius-xs)] text-left font-medium uppercase tracking-wide text-ink-tertiary transition hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
							>
								{column.label}
								<Icon class="size-3.5" aria-hidden="true" />
							</button>
						{:else}
							{column.label}
						{/if}
					</th>
				{/each}
				{#if expandable}
					<th class="w-12 px-3 py-3"><span class="relative"><span class="sr-only">Details</span></span></th>
				{/if}
				{#if hasActions}
					<th class="w-12 px-3 py-3"><span class="relative"><span class="sr-only">Row actions</span></span></th>
				{/if}
			</tr>
		</thead>
		<tbody>
			{#each rows as row, i (getRowId(row))}
				{@const rowId = getRowId(row)}
				{@const isSelected = selected.includes(rowId)}
				{@const isExpanded = expandedId === rowId}
				{@const rowMenuLabel = getRowLabel ? `${rowActionsLabel}: ${getRowLabel(row)}` : rowActionsLabel}
				<tr
					class="border-b border-line-subtle transition-colors last:border-b-0 {isSelected
						? 'bg-accent-subtle shadow-[inset_2px_0_0_0_var(--sida-product-accent)]'
						: 'hover:bg-elevated'}"
				>
					{#if selectable}
						<td class="px-3 py-3 align-middle">
							<Checkbox
								size="sm"
								checked={isSelected}
								aria-label={getRowLabel ? `Select ${getRowLabel(row)}` : 'Select row'}
								onchange={() => toggleSelect(rowId)}
								class="align-middle"
							/>
						</td>
					{/if}
					{#each columns as column (column.id)}
						<td class="min-w-0 px-3 py-3 align-middle">
							{#if cell}
								{@render cell(row, column)}
							{:else}
								<span>{String(row[column.id] ?? '')}</span>
							{/if}
						</td>
					{/each}
					{#if expandable}
						<td class="px-3 py-3 text-right">
							<button
								type="button"
								aria-label={isExpanded ? 'Hide details' : 'Show details'}
								aria-expanded={isExpanded}
								onclick={() => (expandedId = isExpanded ? null : rowId)}
								class="inline-flex size-9 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-elevated hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
							>
								<ChevronDown class="size-4 transition-transform {isExpanded ? 'rotate-180' : ''}" aria-hidden="true" />
							</button>
						</td>
					{/if}
					{#if hasActions && rowActions}
						<td class="px-3 py-3 text-right">
							<Menu
								triggerIcon={EllipsisVertical}
								triggerVariant="icon"
								menuLabel={rowMenuLabel}
								items={rowActions(row)}
								direction={i < Math.ceil(rows.length / 2) ? 'down' : 'up'}
								onSelect={(id) => onRowAction?.(row, id)}
							/>
						</td>
					{/if}
				</tr>
				{#if expandable && isExpanded && detail}
					<tr class="border-b border-line-subtle bg-panel last:border-b-0">
						<td colspan={colSpan} class="px-3 py-3">
							{@render detail(row)}
						</td>
					</tr>
				{/if}
			{:else}
				<tr>
					<td colspan={colSpan} class="px-4 py-10 text-center text-sm text-ink-tertiary">{emptyText}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
