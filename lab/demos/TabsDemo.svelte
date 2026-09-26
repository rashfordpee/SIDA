<script lang="ts">
	import type { Component } from 'svelte';
	import PropBar from '../candidates/_shared/PropBar.svelte';

	interface Props {
		tabs: Component<any>;
		densityControl?: boolean;
	}

	let { tabs: Tabs, densityControl = false }: Props = $props();

	let active = $state('overview');
	let density = $state('standard');

	const items = [
		{ id: 'overview', label: 'Overview' },
		{ id: 'activity', label: 'Activity' },
		{ id: 'settings', label: 'Settings' },
		{ id: 'disabled', label: 'Disabled', disabled: true }
	];

	const panels: Record<string, { title: string; body: string }> = {
		overview: {
			title: 'Overview',
			body: 'A summary of the section. This is the landing tab for most people arriving from the Command Centre.'
		},
		activity: {
			title: 'Activity',
			body: 'Recent events, filters and pagination live here as a peer sub-section of the same page.'
		},
		settings: {
			title: 'Settings',
			body: 'Preferences that apply to this context only — not the global product configuration.'
		}
	};
</script>

<div class="flex w-full flex-col gap-4">
	{#if densityControl}
		<div class="flex rounded-[4px] border border-line-subtle bg-panel px-4 py-2.5">
			<PropBar
				label="Density"
				options={[
					{ value: 'standard', label: 'Standard' },
					{ value: 'compact', label: 'Compact' }
				]}
				value={density}
				onchange={(v) => (density = v)}
			/>
		</div>
	{/if}
	{#if densityControl}
		<Tabs items={items} bind:value={active} label="Section tabs" idPrefix="lab-tab-demo" density={density as 'standard' | 'compact'} />
	{:else}
		<Tabs items={items} bind:value={active} label="Section tabs" idPrefix="lab-tab-demo" />
	{/if}
	<div class="rounded-[4px] border border-line-subtle bg-canvas p-4">
		<h4 class="text-sm font-semibold text-ink">{panels[active]?.title}</h4>
		<p class="mt-1 text-sm leading-relaxed text-ink-tertiary">{panels[active]?.body}</p>
	</div>
</div>