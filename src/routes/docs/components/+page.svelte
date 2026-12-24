<script lang="ts">
	import { getComponentsByCategory } from '$docs/componentRegistry';
	import Table from '$lib/sida/components/Table.svelte';
	import type { TableColumn } from '$lib/sida/components/Table.svelte';

	const grouped = getComponentsByCategory();
	const allComponents = grouped.flatMap((g) => g.components);

	const columns: TableColumn[] = [
		{ id: 'name', label: 'Component' },
		{ id: 'category', label: 'Category' },
		{ id: 'description', label: 'Description' }
	];

	const rows = allComponents.map((c) => ({
		id: c.id,
		name: c.name,
		category: c.category,
		description: c.tagline
	}));

	function getRowId(row: Record<string, unknown>): string {
		return String(row.id);
	}
</script>

<svelte:head>
	<title>Components — SIDA</title>
</svelte:head>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section class="mb-8 flex flex-col gap-3">
		<h1 class="text-3xl font-semibold tracking-tight text-ink">Components</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			The full production library. Use the sidebar to browse by category, or open
			a component for its import, props, guidelines, and live example.
		</p>
	</section>

	<section id="components" class="scroll-mt-6">
		<Table
			{columns}
			{rows}
			{getRowId}
			minWidth="36rem"
			emptyText="No components yet"
		>
			{#snippet cell(row, column)}
				{#if column.id === 'name'}
					<a
						href="/docs/components/{row.id}"
						class="inline-flex items-center font-medium text-accent-text transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						{String(row.name)}
					</a>
				{:else if column.id === 'category'}
					<span class="text-ink-secondary">{String(row.category)}</span>
				{:else}
					<span class="text-ink-tertiary">{String(row.description)}</span>
				{/if}
			{/snippet}
		</Table>
	</section>
</div>
