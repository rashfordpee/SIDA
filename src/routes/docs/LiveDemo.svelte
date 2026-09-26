<script lang="ts">
	import { onMount } from 'svelte';
	import type { Component } from 'svelte';
	import { demos, getDemo } from '$docs/demoRegistry';
	import { getComponent } from '$docs/componentRegistry';

	interface Props {
		slug: string;
	}

	let { slug }: Props = $props();

	let note = $state<string>();
	let DemoComp = $state<Component>();
	let demoProps = $state<Record<string, unknown>>();
	let loading = $state(true);

	// Runs once per mount (the parent wraps this in {#key slug}, so navigating
	// between components remounts this and reloads the correct demo). onMount
	// does not re-run on re-renders, so an in-flight import can never be
	// cancelled by effect churn — the loading state always resolves.
	onMount(() => {
		let cancelled = false;
		const cfg = demos[slug] ?? {};
		note = cfg.note;
		demoProps = cfg.demoProps;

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