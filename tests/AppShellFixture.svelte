<script lang="ts">
	import AppShell from '$lib/sida/shell/AppShell.svelte';
	import AppHeader from '$lib/sida/shell/AppHeader.svelte';
	import SideNav from '$lib/sida/shell/SideNav.svelte';
	import type { SideNavItem } from '$lib/sida/shell/sideNav';

	interface Props {
		items?: SideNavItem[];
	}

	let {
		items = [
			{ href: '/', label: 'Overview' },
			{ href: '/projects', label: 'Projects' }
		]
	}: Props = $props();
</script>

<AppShell>
	{#snippet header()}
		<AppHeader title="Demo App" user={{ name: 'Ada Lovelace' }} />
	{/snippet}
	{#snippet nav()}
		<SideNav {items} active="/" />
	{/snippet}
	<div data-testid="shell-content">Body content</div>
</AppShell>
