<script lang="ts">
	import { ArrowLeft, ArrowRight, CircleCheck, CircleX } from '@lucide/svelte';
	import type { ComponentDoc } from '$docs/componentRegistry';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Pill from '$lib/sida/components/Pill.svelte';
	import Table from '$lib/sida/components/Table.svelte';
	import type { TableColumn } from '$lib/sida/components/Table.svelte';
	import CodeBlock from '../../CodeBlock.svelte';
	import { componentBadges } from '../../componentBadges';
	import LiveDemo from '../../LiveDemo.svelte';

	interface ComponentLink {
		id: string;
		name: string;
	}

	interface Props {
		data: { comp: ComponentDoc; prev?: ComponentLink | null; next?: ComponentLink | null };
	}

	let { data }: Props = $props();
	let comp = $derived(data.comp);

	const propColumns: TableColumn[] = [
		{ id: 'name', label: 'Prop' },
		{ id: 'type', label: 'Type' },
		{ id: 'default', label: 'Default' },
		{ id: 'description', label: 'Description' }
	];

	const propRows = $derived(
		comp.props.map((p) => ({
			name: p.name,
			type: p.type,
			default: p.default ?? (p.required ? '(required)' : '—'),
			description: p.description + (p.bindable ? ' (bindable)' : '')
		}))
	);

	function getRowId(row: Record<string, unknown>): string {
		return String(row.name);
	}
</script>

<svelte:head>
	<title>{comp.name} — SIDA Components</title>
	<meta name="description" content={comp.tagline} />
</svelte:head>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<BackNavigation parent="Overview" href="/docs" />
	<!-- Title + tagline -->
	<div class="mb-8 flex flex-col gap-2">
		<div class="flex flex-wrap items-center gap-2">
			<h1 class="text-2xl font-semibold tracking-tight text-ink">{comp.name}</h1>
			<Pill tone="accent" size="sm" variant="subtle">{comp.category}</Pill>
			{#each componentBadges(comp) as badge (badge.label)}
				<Pill tone={badge.tone} size="sm" variant="subtle">{badge.label}</Pill>
			{/each}
		</div>
		<p class="text-sm leading-relaxed text-ink-secondary">{comp.tagline}</p>
	</div>

	<!-- Import -->
	<section id="import" class="mb-10 scroll-mt-16">
		<h2 class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Import</h2>
		<CodeBlock code={`import { ${comp.name} } from 'sida-design-system';`} label={`Copy import for ${comp.name}`} />
	</section>

	<!-- Guidelines -->
	{#if comp.useWhen.length > 0 || comp.avoidWhen.length > 0}
		<section id="usage" class="mb-10 scroll-mt-16">
			<h2 class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Guidelines</h2>
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{#if comp.useWhen.length > 0}
					<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
						<h3 class="mb-2 flex items-center gap-1.5 text-sm font-semibold text-success">
							<CircleCheck class="size-4" aria-hidden="true" />
							When to use
						</h3>
						<ul class="flex flex-col gap-1">
							{#each comp.useWhen as item, i (i)}
								<li class="text-xs leading-relaxed text-ink-secondary">- {item}</li>
							{/each}
						</ul>
					</div>
				{/if}
				{#if comp.avoidWhen.length > 0}
					<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
						<h3 class="mb-2 flex items-center gap-1.5 text-sm font-semibold text-danger">
							<CircleX class="size-4" aria-hidden="true" />
							When to avoid
						</h3>
						<ul class="flex flex-col gap-1">
							{#each comp.avoidWhen as item, i (i)}
								<li class="text-xs leading-relaxed text-ink-secondary">- {item}</li>
							{/each}
						</ul>
					</div>
				{/if}
			</div>
		</section>
	{/if}

	<!-- Props API table -->
	{#if comp.props.length > 0}
		<section id="props" class="mb-10 scroll-mt-16">
			<h2 class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Props</h2>
			<Table columns={propColumns} rows={propRows} {getRowId} minWidth="40rem" emptyText="No props defined">
				{#snippet cell(row, column)}
					{#if column.id === 'name'}
						<span class="font-mono text-xs font-medium text-ink">{String(row.name)}</span>
					{:else if column.id === 'type'}
						<span class="font-mono text-xs text-accent-text">{String(row.type)}</span>
					{:else if column.id === 'default'}
						<span class="font-mono text-xs text-ink-secondary">{String(row.default)}</span>
					{:else}
						<span class="text-ink-secondary">{String(row.description)}</span>
					{/if}
				{/snippet}
			</Table>
		</section>
	{/if}

	<!-- Live example -->
	<section id="example" class="scroll-mt-16">
		<h2 class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Live example</h2>
		<div class="max-w-full rounded-[var(--sida-radius-sm)] border border-line-subtle bg-canvas p-6">
			{#key comp.id}
				<LiveDemo slug={comp.id} />
			{/key}
		</div>
	</section>

	<nav aria-label="Component pagination" class="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line-subtle pt-6">
		{#if data.prev}
			<Button href={`/docs/components/${data.prev.id}`} variant="secondary">
				{#snippet startIcon()}<ArrowLeft size={16} aria-hidden="true" />{/snippet}
				Previous: {data.prev.name}
			</Button>
		{/if}
		{#if data.next}
			<Button href={`/docs/components/${data.next.id}`} class="ml-auto">
				{#snippet endIcon()}<ArrowRight size={16} aria-hidden="true" />{/snippet}
				Next: {data.next.name}
			</Button>
		{/if}
	</nav>
</div>