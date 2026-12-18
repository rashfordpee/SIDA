<script lang="ts">
	import Avatar from './_shared/LabAvatar.svelte';
	import EntityRow from './_shared/EntityRow.svelte';
	import { ChevronRight } from '@lucide/svelte';

	interface Row {
		name: string;
		meta: string;
	}

	const rows: Row[] = [
		{ name: 'Amaka Eze', meta: 'Finance · amaka.eze@youreka.io' },
		{ name: 'Lagos Industrial Suppliers', meta: 'Supplier · 42 active invoices' },
		{ name: 'UniCal School of Medicine', meta: 'Institution · 8,214 students' },
		{ name: 'Tunde Bakare', meta: 'Senior Analyst · Lagos' }
	];
</script>

<div
	class="flex w-full flex-col divide-y divide-line-subtle rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas shadow-sm"
>
	{#each rows as row (row.name)}
		<EntityRow class="px-4 py-3" name={row.name} meta={row.meta}>
			{#snippet avatar()}
				<Avatar name={row.name} size="md" />
			{/snippet}
			{#snippet action()}
				<button
					type="button"
					aria-label="Open {row.name}"
					class="flex size-9 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<ChevronRight class="size-4" aria-hidden="true" />
				</button>
			{/snippet}
		</EntityRow>
	{/each}
</div>