<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';
	import { Bell, Menu, PanelLeft, PanelRight } from '@lucide/svelte';
	import Avatar from '$lib/sida/components/Avatar.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import type { IconComponent } from '../config/types';
	import { getAppShellContext } from './appShellContext';

	interface Props {
		/** Visible app title (used when no brand snippet is provided). */
		title?: string;
		/** Custom leading brand node; overrides title. */
		brand?: Snippet;
		/** Signed-in user summary (standalone; AppShell context user takes precedence). */
		user?: { name: string; avatar?: string | null };
		/** Trailing actions rendered before the user block. */
		actions?: Snippet;
		/** Mobile navigation toggle callback; defaults to the AppShell drawer. */
		onmenu?: () => void;
		/** Mobile closed-state aside icon (default Bell); desktop always uses PanelRight. */
		asideIcon?: IconComponent;
		/** Extra classes on the header element. */
		class?: string;
	}

	let {
		title = '',
		brand,
		user,
		actions,
		onmenu,
		asideIcon = Bell,
		class: klass = ''
	}: Props = $props();

	const DESKTOP_QUERY = '(min-width: 80rem)';
	const shell = getAppShellContext();
	const showMenu = $derived(!!onmenu || !!shell?.hasNav);
	const displayUser = $derived(
		shell && shell.user ? (shell.profileSlot === 'header' ? shell.user : undefined) : user
	);

	let isDesktop = $state(false);

	onMount(() => {
		if (typeof window.matchMedia !== 'function') return;
		const mq = window.matchMedia(DESKTOP_QUERY);
		isDesktop = mq.matches;
		const onChange = (event: MediaQueryListEvent) => {
			isDesktop = event.matches;
		};
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	const asideLabel = $derived(
		isDesktop
			? shell?.asideOpen
				? 'Collapse aside'
				: 'Expand aside'
			: shell?.asideDrawerOpen
				? 'Close aside'
				: 'Open aside'
	);
	const asideExpanded = $derived(
		isDesktop ? !!shell?.asideOpen : !!shell?.asideDrawerOpen
	);
	const ClosedAsideIcon = $derived(asideIcon);

	function handleMenu() {
		if (onmenu) onmenu();
		else shell?.openNav();
	}

	function handleAside() {
		if (!shell) return;
		if (isDesktop) {
			shell.toggleAside();
		} else if (shell.asideDrawerOpen) {
			shell.closeAsideDrawer();
		} else {
			shell.openAsideDrawer();
		}
	}
</script>

<header
	class="flex h-14 shrink-0 items-center gap-2 border-b border-line-subtle bg-panel px-3 lg:h-16 lg:px-4 {klass}"
>
	{#if showMenu}
		<button
			type="button"
			aria-label="Open navigation"
			aria-expanded={shell ? shell.navOpen : undefined}
			onclick={handleMenu}
			class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-state-hover hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) lg:hidden"
		>
			<Menu size={20} aria-hidden="true" />
		</button>
	{/if}

	<div class="flex min-w-0 items-center gap-2">
		{#if brand}
			{@render brand()}
		{:else if title}
			<span class="truncate text-[15px] font-semibold text-ink">{title}</span>
		{/if}
	</div>

	{#if shell?.hasNav}
		<span class="hidden lg:inline-flex">
			<Tooltip content={shell.navCollapsed ? 'Expand navigation' : 'Collapse navigation'}>
				<IconButton
					label={shell.navCollapsed ? 'Expand navigation' : 'Collapse navigation'}
					variant="ghost"
					aria-expanded={!shell.navCollapsed}
					onclick={() => shell.toggleNav()}
				>
					<PanelLeft size={18} aria-hidden="true" />
				</IconButton>
			</Tooltip>
		</span>
	{/if}

	<div class="ml-auto flex min-w-0 items-center gap-2">
		{#if actions}
			{@render actions()}
		{/if}
		{#if shell?.hasAside}
			<span class="inline-flex">
				<Tooltip content={asideLabel}>
					<IconButton
						label={asideLabel}
						variant="ghost"
						aria-expanded={asideExpanded}
						onclick={handleAside}
					>
						{#if isDesktop || shell.asideDrawerOpen}
							<PanelRight size={18} aria-hidden="true" />
						{:else}
							<ClosedAsideIcon size={18} aria-hidden="true" />
						{/if}
					</IconButton>
				</Tooltip>
			</span>
		{/if}
		{#if displayUser}
			<div class="flex min-w-0 items-center gap-2">
				<Avatar
					profile={{ name: displayUser.name, avatar: displayUser.avatar ?? null }}
					size="sm"
					class="bg-accent-subtle text-sm font-semibold text-accent-text"
				/>
				<span class="hidden max-w-40 truncate text-sm font-medium text-ink sm:inline">{displayUser.name}</span>
			</div>
		{/if}
	</div>
</header>
