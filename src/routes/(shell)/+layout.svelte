<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';
	import { ChartColumn, FolderKanban, LayoutDashboard } from '@lucide/svelte';
	import AppShell from '$lib/sida/shell/AppShell.svelte';
	import AppHeader from '$lib/sida/shell/AppHeader.svelte';
	import SideNav from '$lib/sida/shell/SideNav.svelte';
	import type { SideNavItem } from '$lib/sida/shell/sideNav';
	import { applyProductTheme, defineProduct } from '$lib/sida/config/register';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	const navItems: SideNavItem[] = [
		{ href: '/', label: 'Overview', icon: LayoutDashboard },
		{
			href: '/projects',
			label: 'Workspace',
			icon: FolderKanban,
			children: [
				{ href: '/projects', label: 'Projects', icon: FolderKanban, badge: '2' },
				{ href: '/reports', label: 'Reports', icon: ChartColumn }
			]
		}
	];

	const identity = defineProduct({
		name: 'SIDA Demo',
		accent: {
			accent: '#0d7c43',
			accentHover: '#0b6b3a',
			accentActive: '#095b31',
			accentSubtle: '#e4f5ec',
			accentBorder: '#a9ddc0',
			accentText: '#0c7742',
			accentContrast: '#ffffff',
			accentSubtle40: 'rgba(228, 245, 236, 0.4)',
			dark: {
				subtle: '#11331f',
				border: '#1f5a38',
				text: '#5fd38f',
				subtle40: 'rgba(17, 51, 31, 0.4)'
			}
		}
	});

	onMount(() => {
		applyProductTheme(identity);
		return () => applyProductTheme({});
	});
</script>

<AppShell user={{ name: 'Ada Lovelace' }} asideTitle="Notifications">
	{#snippet header()}
		<AppHeader title="SIDA Demo" />
	{/snippet}
	{#snippet nav()}
		<SideNav items={navItems} />
	{/snippet}
	{#snippet aside()}
		<div class="flex flex-col gap-5 p-4">
			<h2 class="text-sm font-semibold text-ink">Notifications</h2>
			<section class="flex flex-col gap-2">
				<h3 class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Mentions</h3>
				<div class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas px-3 py-2">
					<p class="text-sm font-medium text-ink">Ada mentioned you</p>
					<p class="text-xs text-ink-tertiary">Q3 planning notes</p>
				</div>
			</section>
			<section class="flex flex-col gap-2">
				<h3 class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Updates</h3>
				<div class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas px-3 py-2">
					<p class="text-sm font-medium text-ink">Reports refreshed</p>
					<p class="text-xs text-ink-tertiary">Weekly summary is ready</p>
				</div>
				<div class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas px-3 py-2">
					<p class="text-sm font-medium text-ink">Two projects updated</p>
					<p class="text-xs text-ink-tertiary">Since your last visit</p>
				</div>
			</section>
		</div>
	{/snippet}
	{@render children()}
</AppShell>
