<script lang="ts">
	import type { CandidateMeta, LabDoc, LabStageSpec } from '../foundation/types';
	import DocNote from './DocNote.svelte';
	import CandidateCard from './CandidateCard.svelte';

	interface Props {
		id: string;
		index: number;
		label: string;
		blurb: string;
		spec: LabStageSpec;
		candidates: CandidateMeta[];
		docs?: LabDoc[];
	}

	let { id, index, label, blurb, spec, candidates, docs = [] }: Props = $props();

	let mounted = $state(false);
	let sectionEl = $state<HTMLElement>();
	let view = $state<'compare' | 'guidelines'>('compare');

	$effect(() => {
		if (index === 0) mounted = true;
	});

	$effect(() => {
		if (mounted || !sectionEl) return;
		if (!('IntersectionObserver' in window)) {
			mounted = true;
			return;
		}
		const io = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					mounted = true;
					io.disconnect();
				}
			},
			{ rootMargin: '400px' }
		);
		io.observe(sectionEl);
		return () => io.disconnect();
	});

	const gridClass = $derived(
		spec.columns === 3
			? 'sm:grid-cols-2 xl:grid-cols-3'
			: spec.columns === 2
				? 'lg:grid-cols-2'
				: 'grid-cols-1'
	);

	const tabClass = (active: boolean) =>
		`inline-flex min-h-9 items-center rounded-[4px] px-3 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) ${
			active ? 'bg-accent text-accent-contrast shadow-sm' : 'text-ink-secondary hover:bg-elevated hover:text-ink'
		}`;
</script>

<section id={id} bind:this={sectionEl} class="scroll-mt-28">
	<div class="mb-5 flex flex-col gap-3">
		<div class="flex flex-wrap items-center gap-x-3 gap-y-2">
			<a
				href={`#${id}`}
				class="text-lg font-semibold text-ink transition hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				{label}
			</a>
			<span class="text-xs font-medium uppercase tracking-wide text-ink-tertiary">{candidates.length} candidates</span>
			<div class="ml-auto flex items-center gap-1" role="group" aria-label="{label} actions">
				<button type="button" onclick={() => (view = 'compare')} class={tabClass(view === 'compare')}>
					Compare candidates
				</button>
				<button type="button" onclick={() => (view = 'guidelines')} class={tabClass(view === 'guidelines')}>
					Guidelines
				</button>
			</div>
		</div>
		<p class="max-w-3xl text-sm leading-relaxed text-ink-tertiary">{blurb}</p>
	</div>

	{#if view === 'guidelines'}
		<div class="mb-6 flex flex-col gap-3">
			{#if docs.length === 0}
				<p class="rounded-[4px] border border-line-subtle bg-panel px-4 py-3 text-sm text-ink-tertiary">
					No family guidelines recorded for this surface yet.
				</p>
			{:else}
				{#each docs as doc (doc.title)}
					<DocNote {doc} />
				{/each}
			{/if}
		</div>
	{/if}

	{#if mounted}
		<div class="grid grid-cols-1 gap-6 {gridClass}">
			{#each candidates as meta (meta.id)}
				<CandidateCard {meta} {spec} />
			{/each}
		</div>
	{:else}
		<div class="grid grid-cols-1 gap-6 {gridClass}" aria-hidden="true">
			{#each candidates as meta (meta.id)}
				<div class="h-72 rounded-[4px] border border-line-subtle bg-panel"></div>
			{/each}
		</div>
	{/if}
</section>