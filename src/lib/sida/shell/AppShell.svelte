<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';
	import { PanelLeftClose, PanelLeftOpen } from '@lucide/svelte';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import Avatar from '$lib/sida/components/Avatar.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import { setAppShellContext, type AppShellUser, type ProfileSlot } from './appShellContext';

	interface Props {
		/** Top bar rendered above the shell body. */
		header?: Snippet;
		/** Navigation rendered in the desktop rail and mobile drawer. */
		nav?: Snippet;
		/** Right-hand pane content on desktop (xl+) and right-side mobile Drawer below xl. */
		aside?: Snippet;
		/** Mobile aside Drawer title. */
		asideTitle?: string;
		/** Custom footer pinned at the bottom of the nav rail and mobile drawer. */
		navFooter?: Snippet;
		/** Main page content. */
		children: Snippet;
		/** Drawer title. */
		navTitle?: string;
		/** Which pane the profile block renders in (defaults to navFooter). */
		profileSlot?: ProfileSlot;
		/** Signed-in user shown in the profile block selected by profileSlot. */
		user?: AppShellUser;
		/** Whether the right-hand aside pane is open (persisted as sida:shell:asideOpen). */
		asideOpen?: boolean;
		/** Whether the desktop nav is collapsed to an icon rail; wired to the rail footer toggle and persisted as sida:shell:navCollapsed. */
		navCollapsed?: boolean;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		header,
		nav,
		aside,
		asideTitle = 'Panel',
		navFooter,
		children,
		navTitle = 'Navigation',
		profileSlot = 'navFooter',
		user,
		asideOpen = $bindable(true),
		navCollapsed = $bindable(false),
		class: klass = ''
	}: Props = $props();

	let navOpen = $state(false);
	let asideDrawerOpen = $state(false);
	let hydrated = $state(false);

	const hasFooterContent = $derived(!!navFooter || (!!user && profileSlot === 'navFooter'));

	function toggleNav() {
		navCollapsed = !navCollapsed;
	}

	// Persisted shell state: SSR renders defaults; stored state applies after mount.
	onMount(() => {
		try {
			const storedNav = localStorage.getItem('sida:shell:navCollapsed');
			const storedAside = localStorage.getItem('sida:shell:asideOpen');
			if (storedNav !== null) navCollapsed = storedNav === 'true';
			if (storedAside !== null) asideOpen = storedAside === 'true';
		} catch {
			/* storage unavailable */
		}
		hydrated = true;
	});

	$effect(() => {
		if (!hydrated) return;
		try {
			localStorage.setItem('sida:shell:navCollapsed', String(navCollapsed));
		} catch {
			/* storage unavailable */
		}
	});

	$effect(() => {
		if (!hydrated) return;
		try {
			localStorage.setItem('sida:shell:asideOpen', String(asideOpen));
		} catch {
			/* storage unavailable */
		}
	});

	// Route change closes the mobile nav and aside drawers.
	$effect(() => {
		void page.url.pathname;
		navOpen = false;
		asideDrawerOpen = false;
	});
	afterNavigate(() => {
		navOpen = false;
		asideDrawerOpen = false;
	});

	setAppShellContext({
		get navOpen() {
			return navOpen;
		},
		get hasNav() {
			return !!nav;
		},
		get navCollapsed() {
			return navCollapsed;
		},
		get asideOpen() {
			return asideOpen;
		},
		get asideDrawerOpen() {
			return asideDrawerOpen;
		},
		get hasAside() {
			return !!aside;
		},
		get user() {
			return user;
		},
		get profileSlot() {
			return profileSlot;
		},
		openNav() {
			navOpen = true;
		},
		closeNav() {
			navOpen = false;
		},
		toggleNav,
		toggleAside() {
			asideOpen = !asideOpen;
		},
		openAsideDrawer() {
			asideDrawerOpen = true;
		},
		closeAsideDrawer() {
			asideDrawerOpen = false;
		}
	});
</script>

{#snippet profileRow(showName: boolean)}
	<div
		class="flex min-w-0 items-center gap-2 py-2 {showName ? 'px-2' : 'justify-center px-0'}"
	>
		<Avatar
			profile={{ name: user?.name ?? '', avatar: user?.avatar ?? null }}
			size="sm"
			class="bg-accent-subtle text-sm font-semibold text-accent-text"
		/>
		{#if showName}
			<span class="truncate text-sm font-medium text-ink">{user?.name}</span>
		{/if}
	</div>
{/snippet}

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-[var(--sida-radius-xs)] focus:bg-inverse focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-contrast"
>
	Skip to content
</a>

<div
	class="flex h-screen flex-col overflow-hidden bg-canvas pt-[env(safe-area-inset-top)] text-ink supports-[height:100dvh]:h-dvh {klass}"
>
	{#if header}
		{@render header()}
	{/if}

	<div class="flex min-h-0 flex-1 overflow-hidden">
		{#if nav}
			<aside
				class="hidden shrink-0 flex-col overflow-hidden border-r border-line-subtle bg-panel transition-[width] duration-base ease-standard lg:flex {navCollapsed
					? 'w-[var(--sida-nav-collapsed)]'
					: 'w-[var(--sida-nav-expanded)]'}"
			>
				<div class="min-h-0 flex-1 overflow-y-auto">
					{@render nav()}
				</div>
				<div class="shrink-0 border-t border-line-subtle p-2">
					{#if navCollapsed}
						<div class="flex justify-center">
							<Tooltip content="Expand navigation">
								<button
									type="button"
									aria-label="Expand navigation"
									aria-expanded={!navCollapsed}
									onclick={toggleNav}
									class="flex size-11 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-secondary transition hover:bg-state-hover hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
								>
									<PanelLeftOpen size={20} aria-hidden="true" />
								</button>
							</Tooltip>
						</div>
					{:else}
						<button
							type="button"
							aria-label="Collapse navigation"
							aria-expanded={!navCollapsed}
							onclick={toggleNav}
							class="flex h-11 w-full items-center justify-center gap-2 rounded-[var(--sida-radius-xs)] text-ink-secondary transition hover:bg-state-hover hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
						>
							<PanelLeftClose size={20} aria-hidden="true" />
							<span class="text-sm">Collapse</span>
						</button>
					{/if}
					{#if hasFooterContent}
						<div class="mt-1">
							{#if navFooter}
								{@render navFooter()}
							{:else if user && profileSlot === 'navFooter'}
								{@render profileRow(!navCollapsed)}
							{/if}
						</div>
					{/if}
				</div>
			</aside>
		{/if}

		<main
			id="main"
			tabindex="-1"
			class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden"
		>
			{@render children()}
		</main>

		{#if aside}
			<aside
				aria-label="Aside"
				aria-hidden={!asideOpen}
				inert={!asideOpen}
				class="hidden shrink-0 overflow-hidden border-l border-line-subtle bg-panel transition-[width] duration-base ease-standard xl:flex xl:flex-col {asideOpen
					? 'w-80'
					: 'w-0 border-l-0'}"
			>
				<div class="min-h-0 w-80 flex-1 overflow-y-auto">
					{@render aside()}
				</div>
			</aside>
		{/if}
	</div>

	{#if nav}
		{#if hasFooterContent}
			<Drawer
				bind:open={navOpen}
				position="left"
				width="md"
				title={navTitle}
				bodyClass="p-0"
				class="lg:hidden"
			>
				{@render nav()}
				{#snippet footer()}
					{#if navFooter}
						{@render navFooter()}
					{:else if user && profileSlot === 'navFooter'}
						{@render profileRow(true)}
					{/if}
				{/snippet}
			</Drawer>
		{:else}
			<Drawer
				bind:open={navOpen}
				position="left"
				width="md"
				title={navTitle}
				bodyClass="p-0"
				class="lg:hidden"
			>
				{@render nav()}
			</Drawer>
		{/if}
	{/if}

	{#if aside}
		<Drawer
			bind:open={asideDrawerOpen}
			position="right"
			width="md"
			title={asideTitle}
			class="xl:hidden"
		>
			{@render aside()}
		</Drawer>
	{/if}
</div>
