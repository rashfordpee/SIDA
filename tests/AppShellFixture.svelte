<script lang="ts">
	import type { Snippet } from 'svelte';
	import AppShell from '$lib/sida/shell/AppShell.svelte';
	import AppHeader from '$lib/sida/shell/AppHeader.svelte';
	import SideNav from '$lib/sida/shell/SideNav.svelte';
	import type { SideNavItem } from '$lib/sida/shell/sideNav';
	import type { AppShellUser, ProfileSlot } from '$lib/sida/shell/appShellContext';

	interface Props {
		items?: SideNavItem[];
		user?: AppShellUser;
		profileSlot?: ProfileSlot;
		headerUser?: AppShellUser;
		navFooter?: Snippet;
		aside?: Snippet;
		actions?: Snippet;
	}

	let {
		items = [
			{ href: '/', label: 'Overview' },
			{ href: '/projects', label: 'Projects' }
		],
		user,
		profileSlot,
		headerUser,
		navFooter,
		aside,
		actions
	}: Props = $props();
</script>

<AppShell {user} {profileSlot} {navFooter} {aside}>
	{#snippet header()}
		<AppHeader title="Demo App" user={headerUser} {actions} />
	{/snippet}
	{#snippet nav()}
		<SideNav {items} active="/" />
	{/snippet}
	<div data-testid="shell-content">Body content</div>
</AppShell>
