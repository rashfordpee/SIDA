<script lang="ts">
	import { onMount } from 'svelte';
	import type { Component } from 'svelte';
	import { demos, getDemo, getDemoSource } from '$docs/demoRegistry';
	import { getComponent } from '$docs/componentRegistry';
	import SegmentedControl from '$lib/sida/components/SegmentedControl.svelte';
	import CodeBlock from './CodeBlock.svelte';

	interface Props {
		slug: string;
	}

	let { slug }: Props = $props();

	let note = $state<string>();
	let DemoComp = $state<Component>();
	let demoProps = $state<Record<string, unknown>>();
	let loading = $state(true);
	let view = $state<'preview' | 'code'>('preview');
	let source = $state<string>();
	let loadingSource = $state(true);

	const viewOptions = [
		{ id: 'preview', label: 'Preview' },
		{ id: 'code', label: 'Code' }
	];

	// Runs once per mount (the parent wraps this in {#key slug}, so navigating
	// between components remounts this and reloads the correct demo). onMount
	// does not re-run on re-renders, so an in-flight import can never be
	// cancelled by effect churn — the loading state always resolves.
	onMount(() => {
		let cancelled = false;
		const cfg = demos[slug] ?? {};
		note = cfg.note;
		demoProps = cfg.demoProps;

		getDemoSource(slug).then((value) => {
			if (cancelled) return;
			source = value;
			loadingSource = false;
		});

		if (cfg.note) {
			loading = false;
		} else if (cfg.wrapperId) {
			getDemo(cfg.wrapperId).then((D) => {
				if (cancelled) return;
				if (D) DemoComp = D;
				else note = 'No preview available for this component.';
				loading = false;
			});
		} else if (cfg.demoProps !== undefined) {
			getComponent(slug).then((D) => {
				if (cancelled) return;
				if (D) DemoComp = D;
				else note = 'No preview available for this component.';
				loading = false;
			});
		} else {
			note = 'No live preview for this component.';
			loading = false;
		}

		return () => {
			cancelled = true;
		};
	});
</script>

<div class="flex flex-col gap-4">
	<SegmentedControl
		class="self-start"
		label="Live example view"
		options={viewOptions}
		bind:value={view}
	/>

	{#if view === 'preview'}
		{#if note}
			<p class="text-sm text-ink-tertiary">{note}</p>
		{:else if DemoComp}
			{@const C = DemoComp}
			{#if demoProps !== undefined}
				<C {...demoProps} />
			{:else}
				<C />
			{/if}
		{:else if loading}
			<p class="text-sm text-ink-tertiary">Loading live example…</p>
		{/if}
	{:else if source !== undefined}
		<CodeBlock code={source} label={`Copy ${slug} demo source`} class="max-h-[28rem] overflow-auto" />
	{:else if loadingSource}
		<p class="text-sm text-ink-tertiary">Loading source…</p>
	{:else}
		<p class="text-sm text-ink-tertiary">No source available for this demo.</p>
	{/if}
</div>
