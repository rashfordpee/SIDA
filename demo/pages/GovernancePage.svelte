<script lang="ts">
	import Tabs from '$lib/sida/components/Tabs.svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';

	const tabs = [
		{ id: 'overview', label: 'Overview' },
		{ id: 'analytics', label: 'Analytics' },
		{ id: 'requests', label: 'Service Requests' },
		{ id: 'security', label: 'Security' }
	];

	let active = $state('overview');
</script>

<div class="flex flex-col gap-6">
	<BackNavigation parent="Home" href="/" />
	<Tabs items={tabs} bind:value={active} label="Governance sections" idPrefix="governance" />
	{#each tabs.filter((t) => t.id === active) as tab (tab.id)}
		<EmptyState
			title={tab.label}
			description={'Governance scaffolding — content for this section is not part of the current product requirements.'}
		/>
	{/each}
</div>