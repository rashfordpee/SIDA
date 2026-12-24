<script lang="ts">
	import { LayoutDashboard } from '@lucide/svelte';
	import NavItem from '$lib/sida/components/NavItem.svelte';

	let workspaceOpen = $state(true);
</script>

{#snippet workspaceIcon()}
	<LayoutDashboard class="size-4" aria-hidden="true" />
{/snippet}

<div class="flex max-w-xs flex-col gap-0.5">
	<NavItem label="Dashboard" active />
	<NavItem label="Settings" />
	<NavItem label="Profile" badge="3" />
	<NavItem label="Workspace" icon={workspaceIcon} bind:expanded={workspaceOpen}>
		{#snippet children()}
			<NavItem label="Projects" active />
			<NavItem label="Team" />
			<NavItem label="Billing" badge="2" />
		{/snippet}
	</NavItem>
</div>
