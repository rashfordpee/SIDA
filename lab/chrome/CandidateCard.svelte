<script lang="ts">
	import { ChevronDown } from '@lucide/svelte';
	import type { CandidateMeta, LabStageSpec, LabViewport } from '../foundation/types';
	import { labSettings } from '../foundation/labSettings';
	import { labUi, clearFocus } from '../foundation/labUi';
	import { labSelection, toggleSelection } from '../foundation/selection';
	import Stage from './Stage.svelte';

	interface Props {
		meta: CandidateMeta;
		spec: LabStageSpec;
	}

	let { meta, spec }: Props = $props();

	const effectiveSpec = $derived(meta.stage ? { ...spec, ...meta.stage } : spec);

	const selected = $derived($labSelection.includes(meta.id));
	let override = $state<LabViewport | 'auto'>('auto');
	let detailsOpen = $state(false);
	let emphasized = $state(false);
	let focusTimer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		if ($labUi.focusCandidate !== meta.id) return;
		emphasized = true;
		document.getElementById(meta.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		clearTimeout(focusTimer);
		focusTimer = setTimeout(() => {
			emphasized = false;
			clearFocus();
		}, 1400);
		return () => clearTimeout(focusTimer);
	});

	const viewport = $derived(override === 'auto' ? $labSettings.viewport : override);

	const viewOptions: Array<{ value: LabViewport | 'auto'; label: string }> = [
		{ value: 'auto', label: 'Auto' },
		{ value: '375', label: 'Mobile' },
		{ value: '768', label: 'Tablet' },
		{ value: 'desktop', label: 'Desktop' }
	];

	const viewButton = (active: boolean) =>
		`rounded-[3px] px-2 py-1 text-[11px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) ${
			active ? 'bg-accent text-accent-contrast' : 'text-ink-tertiary hover:bg-elevated hover:text-ink'
		}`;
</script>

<article
		id={meta.id}
		class="flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-[4px] border bg-canvas shadow-sm transition-shadow {emphasized
			? 'border-accent ring-2 ring-accent/50 shadow-lg'
			: 'border-line-subtle'}"
	>
	<header class="flex flex-wrap items-center gap-2 border-b border-line-subtle px-4 py-3">
		<span class="rounded-[4px] bg-accent-subtle px-1.5 py-0.5 font-mono text-xs font-semibold text-accent-text">
			{meta.id}
		</span>
		<h3 class="text-[15px] font-semibold text-ink">{meta.name}</h3>
		{#if meta.character}
			<span class="rounded-full border border-line-subtle px-2 py-0.5 text-xs font-medium text-ink-tertiary">
				{meta.character}
			</span>
		{/if}
		<button
			type="button"
			role="switch"
			aria-checked={selected}
			onclick={() => toggleSelection(meta.id)}
			class="ml-auto inline-flex min-h-9 items-center gap-1.5 rounded-[4px] px-2.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {selected
				? 'bg-accent text-accent-contrast hover:bg-accent-hover'
				: 'border border-line-default bg-canvas text-ink-secondary hover:border-accent-border hover:bg-accent-subtle hover:text-accent-text'}"
		>
			{#if selected}
				<span aria-hidden="true" class="size-1.5 rounded-full bg-current"></span>
				Selected
			{:else}
				<span aria-hidden="true" class="size-1.5 rounded-full border border-current"></span>
				Select
			{/if}
		</button>
	</header>

	<div class="border-b border-line-subtle bg-panel px-4 py-2.5">
		<p class="text-[13px] leading-relaxed text-ink-secondary">
			<span class="font-semibold text-ink-tertiary">Thesis · </span>{meta.thesis}
		</p>
	</div>

	<div class="flex items-center justify-between gap-2 border-b border-line-subtle bg-canvas px-3 py-1.5">
		<span class="text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">View</span>
		<div class="flex items-center gap-0.5" role="group" aria-label="Viewport for {meta.id}">
			{#each viewOptions as opt (opt.value)}
				<button
					type="button"
					onclick={() => (override = opt.value)}
					title={opt.value === 'auto' ? `Inherit global · currently ${$labSettings.viewport}` : undefined}
					class={viewButton(override === opt.value)}
				>
					{opt.label}
				</button>
			{/each}
		</div>
	</div>

	<Stage spec={effectiveSpec} viewport={viewport} compare={$labSettings.compareWidths}>
		{@const Component = meta.demo ?? meta.candidate}
		<Component {...meta.demoProps} />
	</Stage>

	<div class="px-4 py-3">
		<div class="flex items-center justify-between gap-3">
			{#if meta.note}
				<p class="min-w-0 truncate text-xs text-ink-tertiary">
					<span class="font-semibold text-ink-secondary">Note · </span>{meta.note}
				</p>
			{:else}
				<span></span>
			{/if}
			<button
				type="button"
				aria-expanded={detailsOpen}
				onclick={() => (detailsOpen = !detailsOpen)}
				class="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-xs font-semibold text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{detailsOpen ? 'Hide details' : 'Details'}
				<ChevronDown class="size-3.5 transition-transform {detailsOpen ? 'rotate-180' : ''}" aria-hidden="true" />
			</button>
		</div>

		{#if detailsOpen}
			<dl class="mt-4 grid gap-x-6 gap-y-3 border-t border-line-subtle pt-4 text-sm sm:grid-cols-2">
				<div class="flex flex-col gap-0.5">
					<dt class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Purpose</dt>
					<dd class="leading-relaxed text-ink-secondary">{meta.purpose}</dd>
				</div>
				<div class="flex flex-col gap-0.5">
					<dt class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Use when</dt>
					<dd class="leading-relaxed text-ink-secondary">{meta.useWhen}</dd>
				</div>
				<div class="flex flex-col gap-0.5">
					<dt class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Avoid when</dt>
					<dd class="leading-relaxed text-ink-secondary">{meta.avoidWhen}</dd>
				</div>
				<div class="flex flex-col gap-0.5">
					<dt class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Placement</dt>
					<dd class="leading-relaxed text-ink-secondary">{meta.placement}</dd>
				</div>
				<div class="flex flex-col gap-0.5">
					<dt class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">States</dt>
					<dd class="leading-relaxed text-ink-secondary">{meta.states}</dd>
				</div>
				<div class="flex flex-col gap-0.5">
					<dt class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Responsive</dt>
					<dd class="leading-relaxed text-ink-secondary">{meta.responsive}</dd>
				</div>
				<div class="flex flex-col gap-0.5 sm:col-span-2">
					<dt class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Accessibility</dt>
					<dd class="leading-relaxed text-ink-secondary">{meta.a11y}</dd>
				</div>
			</dl>
		{/if}
	</div>
</article>