<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { page } from '$app/state';
	import NavItem from '$lib/sida/components/NavItem.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import type { IconComponent } from '../config/types';
	import type { SideNavItem } from './sideNav';
	import { getAppShellContext } from './appShellContext';

	interface Props {
		/** Navigation rows; `children` makes a row an expandable group. */
		items: SideNavItem[];
		/** Active href override; defaults to the current SvelteKit pathname. */
		active?: string;
		/** Icon-only narrow rail mode. */
		collapsed?: boolean;
		/** Accessible label for the nav landmark. */
		label?: string;
		/** Called after a leaf row is navigated to. */
		onNavigate?: () => void;
		/** Extra classes on the nav element. */
		class?: string;
	}

	let {
		items,
		active,
		collapsed = false,
		label = 'Main navigation',
		onNavigate,
		class: klass = ''
	}: Props = $props();

	const DESKTOP_QUERY = '(min-width: 64rem)';
	const shell = getAppShellContext();
	const activeHref = $derived(active ?? page.url.pathname);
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

	const isCollapsed = $derived(collapsed || (isDesktop && !!shell?.navCollapsed));

	function hasActive(itemsToCheck: SideNavItem[] | undefined, href: string): boolean {
		if (!itemsToCheck) return false;
		return itemsToCheck.some(
			(item) => item.href === href || hasActive(item.children, href)
		);
	}

	function initialExpanded(source: SideNavItem[], href: string): Record<string, boolean> {
		const map: Record<string, boolean> = {};
		const visit = (nodes: SideNavItem[]) => {
			for (const item of nodes) {
				if (item.children?.length) {
					map[item.href] = hasActive(item.children, href);
					visit(item.children);
				}
			}
		};
		visit(source);
		return map;
	}

	function openAncestors(item: SideNavItem, href: string): boolean {
		const childActive = item.children?.some(
			(child) => child.href === href || openAncestors(child, href)
		) ?? false;
		if (childActive && item.children?.length) expandedMap[item.href] = true;
		return childActive;
	}

	let expandedMap = $state<Record<string, boolean>>(
		untrack(() => initialExpanded(items, activeHref))
	);

	$effect(() => {
		const href = activeHref;
		for (const item of items) openAncestors(item, href);
	});

	function handleNavigate() {
		onNavigate?.();
		shell?.closeNav();
	}
</script>

{#snippet itemControl(item: SideNavItem)}
	{#if item.children?.length}
		{#if item.icon}
			{@const Icon = item.icon}
			<NavItem
				label={item.label}
				badge={item.badge ?? ''}
				collapsed={isCollapsed}
				bind:expanded={expandedMap[item.href]}
			>
				{#snippet icon()}<Icon size={18} aria-hidden="true" />{/snippet}
				{#snippet children()}
					{#each item.children as child (child.href)}
						{@render navItem(child)}
					{/each}
				{/snippet}
			</NavItem>
		{:else}
			<NavItem
				label={item.label}
				badge={item.badge ?? ''}
				collapsed={isCollapsed}
				bind:expanded={expandedMap[item.href]}
			>
				{#snippet children()}
					{#each item.children as child (child.href)}
						{@render navItem(child)}
					{/each}
				{/snippet}
			</NavItem>
		{/if}
	{:else}
		{#if item.icon}
			{@const Icon = item.icon}
			<NavItem
				label={item.label}
				href={item.href}
				badge={item.badge ?? ''}
				collapsed={isCollapsed}
				active={item.href === activeHref}
				onclick={handleNavigate}
			>
				{#snippet icon()}<Icon size={18} aria-hidden="true" />{/snippet}
			</NavItem>
		{:else}
			<NavItem
				label={item.label}
				href={item.href}
				badge={item.badge ?? ''}
				collapsed={isCollapsed}
				active={item.href === activeHref}
				onclick={handleNavigate}
			/>
		{/if}
	{/if}
{/snippet}

{#snippet navItem(item: SideNavItem)}
	{#if isCollapsed}
		<Tooltip content={item.tooltip ?? item.label} class="w-full">
			{@render itemControl(item)}
		</Tooltip>
	{:else}
		{@render itemControl(item)}
	{/if}
{/snippet}

<nav aria-label={label} class="flex w-full flex-col gap-0.5 p-3 {klass}">
	{#each items as item (item.href)}
		{@render navItem(item)}
	{/each}
</nav>
