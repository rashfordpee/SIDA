<script lang="ts">
	import type { Snippet } from 'svelte';
	import AppShell from '$lib/sida/shell/AppShell.svelte';
	import AppHeader from '$lib/sida/shell/AppHeader.svelte';
	import SideNav from '$lib/sida/shell/SideNav.svelte';
	import type { SideNavItem } from '$lib/sida/shell/sideNav';
	import type { AppShellUser, ProfileSlot } from '$lib/sida/shell/appShellContext';
	import type { IconComponent } from '$lib/sida/config/types';

	interface Props {
		items?: SideNavItem[];
		user?: AppShellUser;
		profileSlot?: ProfileSlot;
		headerUser?: AppShellUser;
		navFooter?: Snippet;
		aside?: Snippet;
		asideTitle?: string;
		asideIcon?: IconComponent;
		asideOpen?: boolean;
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
		asideTitle,
		asideIcon,
		asideOpen,
		actions
	}: Props = $props();
</script>

<AppShell {user} {profileSlot} {navFooter} {aside} {asideTitle} {asideOpen}>
	{#snippet header()}
		<AppHeader title="Demo App" user={headerUser} {actions} {asideIcon} />
	{/snippet}
	{#snippet nav()}
		<SideNav {items} active="/" />
	{/snippet}
	<div data-testid="shell-content">Body content</div>
</AppShell>
