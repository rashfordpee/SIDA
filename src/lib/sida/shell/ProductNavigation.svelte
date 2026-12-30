<script lang="ts">
	import { Plus, PanelLeftClose, PanelLeftOpen, LogOut, ChevronDown, ChevronRight, Pin } from '@lucide/svelte';
	import { goto } from '$app/navigation';
	import { activeProduct, appState, goToView, isNavBadgeVisible } from './appstate';
	import { newChat, unloadChat, loadChat } from './conversation';
	import { iconFor } from '$lib/sida/config/icons';
	import { sidaSettings, sidaMember, resetMember, resetSettings } from '$lib/sida/foundation/stores';
	import { clearChats } from './chats';
	import Dialog from '$lib/sida/components/Dialog.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Avatar from '$lib/sida/components/Avatar.svelte';
	import Pill from '$lib/sida/components/Pill.svelte';
	import { activeChatId, chatsForProduct, updateChat } from './chats';

	interface Props {
		collapsed?: boolean;
		mounted?: 'desktop' | 'drawer';
		onchange?: () => void;
		class?: string;
	}

	let {
		collapsed = false,
		mounted = 'desktop',
		onchange,
		class: klass = ''
	}: Props = $props();

	const product = $derived($activeProduct);
	const view = $derived($appState.view);
	const navExpanded = $derived($sidaSettings.navExpanded);
	const Brand = $derived(product.logo);
	// In the desktop rail the collapsed state is driven by settings; in the
	// mobile drawer we always render expanded regardless of the collapse flag.
	const isCollapsed = $derived(mounted === 'desktop' && !navExpanded && !collapsed);

	let recentOpen = $state(true);

	const RAIL_ICON_SIZE = 20;

	// Collapsed-mode label overlay. Rendered with position: fixed so it escapes
	// the rail's overflow clipping and never raises a horizontal scrollbar.
	let tip = $state<{ text: string; y: number } | null>(null);

	function showTip(el: HTMLElement, label: string) {
		const r = el.getBoundingClientRect();
		tip = {
			text: label,
			y: Math.min(Math.max(r.top + r.height / 2, 16), window.innerHeight - 16)
		};
	}
	function hideTip() {
		tip = null;
	}

	// New Chat returns the Mainframe to a clean Idle Command State without
	// touching the active product, user, or session.
	function onNewChat() {
		newChat();
		goToView('home');
		onchange?.();
	}

	let confirmSignOut = $state(false);

	/**
	 * INTENTIONAL AUTH STUB — do not "complete" this.
	 * Real sign-out is a proprietary YOUreka OS/Auth integration owned by the
	 * senior engineering team outside this codebase. This only resets the local
	 * prototype session and returns to the public landing; there is no session,
	 * token, or redirect-out here.
	 */
	function continueToSignOut() {
		confirmSignOut = false;
		resetMember();
		resetSettings();
		clearChats();
		goto('/landing');
	}
</script>

<nav class="flex h-full w-full flex-col overflow-hidden {klass}" aria-label="Product navigation">
	{#if mounted === 'drawer'}
		<!-- Drawer product identity: logo + name. The compact mobile header stays
		     calm; richer identity lives here. -->
		<div class="flex shrink-0 items-center gap-3 border-b border-line-subtle px-2 py-3">
			<span class="flex size-9 shrink-0 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent-subtle text-accent-text">
				<Brand size={19} aria-hidden="true" />
			</span>
			<p title={product.name} class="truncate text-[15px] font-semibold text-ink">{product.name}</p>
		</div>
	{/if}

	<!-- Region 1: New chat (fixed at the top — desktop only; mobile uses FAB at bottom) -->
	{#if mounted !== 'drawer'}
		<div class="shrink-0 {isCollapsed ? 'px-1 pt-4' : 'px-2 pt-4'}">
			{#if isCollapsed}
				<button
					type="button"
					aria-label="New chat"
					onmouseenter={(e) => showTip(e.currentTarget, 'New chat')}
					onmouseleave={hideTip}
					onfocus={(e) => showTip(e.currentTarget, 'New chat')}
					onblur={hideTip}
					onclick={onNewChat}
					class="flex size-11 mx-auto items-center justify-center rounded-[var(--sida-radius-sm)] text-ink-secondary transition hover:bg-accent-subtle hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<Plus size={RAIL_ICON_SIZE} aria-hidden="true" />
				</button>
			{:else}
				<button
					type="button"
					onclick={onNewChat}
					class="group flex h-11 w-full items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 text-sm font-medium text-ink transition hover:bg-accent-subtle hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<span aria-hidden="true" class="shrink-0 text-accent-text"><Plus size={19} /></span>
					<span class="truncate">New chat</span>
				</button>
			{/if}
		</div>
	{/if}

	<!-- Region 2: Recent conversations (collapsible, bounded, self-scrolling) -->
	{#if !isCollapsed}
		<div class="shrink-0 px-2 pt-4">
			<button
				type="button"
				aria-expanded={recentOpen}
				aria-controls="sida-recent"
				onclick={() => (recentOpen = !recentOpen)}
				class="flex h-9 w-full items-center justify-between gap-2 rounded-[var(--sida-radius-sm)] px-2 text-xs font-semibold uppercase tracking-wide text-ink-tertiary transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<span>Recent</span>
				{#if recentOpen}
					<ChevronDown size={16} aria-hidden="true" />
				{:else}
					<ChevronRight size={16} aria-hidden="true" />
				{/if}
			</button>
			{#if recentOpen}
				<div id="sida-recent" class="mt-1 max-h-[min(12rem,40vh)] space-y-0.5 overflow-y-auto [scrollbar-gutter:stable]">
					{#each chatsForProduct(product.id) as item (item.id)}
						{@const isActive = item.id === $activeChatId && $appState.view === 'home'}
						<button
							type="button"
							onclick={() => { if (item.id !== $activeChatId) { unloadChat(); loadChat(item.id); } updateChat(item.id, { unread: false }); activeChatId.set(item.id); goToView('home'); onchange?.(); }}
							class="group flex h-10 w-full items-center gap-2 rounded-[var(--sida-radius-sm)] px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {isActive ? 'bg-accent-subtle font-semibold text-accent-text' : 'text-ink-secondary hover:bg-state-hover hover:text-ink'}"
						>
							{#if item.pinned}
								<Pin size={12} aria-hidden="true" class="shrink-0" />
							{/if}
							<span title={item.title} class="truncate">{item.title}</span>
							{#if item.unread}
								<span aria-hidden="true" class="ml-auto size-2 shrink-0 rounded-full bg-accent"></span>
							{/if}
						</button>
					{/each}
				</div>
			{/if}
		</div>
	{/if}

	<!-- Region 3: Primary application navigation (independently scrollable) -->
	<div class="flex-1 min-h-0 overflow-x-hidden overflow-y-auto px-2 py-4 {isCollapsed ? 'space-y-2 px-1' : 'space-y-5'}">
		{#each product.navigation.filter(g => g.label !== 'Overview') as group (group.id)}
			<div role="list">
				{#if !isCollapsed}
					<p class="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">{group.label}</p>
				{/if}
				<div class="{isCollapsed ? 'space-y-2' : 'space-y-1'}">
					{#each group.items as item (item.id)}
						{@const ItemIcon = iconFor(item.icon)}
						{@const active = view === item.id && $appState.workflow === null}
						{#if isCollapsed}
							{#snippet badge()}
								{#if isNavBadgeVisible(item, product.id, $appState.seenViews)}
									<Pill tone="danger" variant="solid" size="xs" weight="bold" class="absolute top-1 right-1">{item.badge}</Pill>
								{/if}
							{/snippet}
							<button
								type="button"
								aria-label={item.label}
								aria-current={active ? 'page' : undefined}
								onmouseenter={(e) => showTip(e.currentTarget, item.label)}
								onmouseleave={hideTip}
								onfocus={(e) => showTip(e.currentTarget, item.label)}
								onblur={hideTip}
						onclick={() => { if (item.id === 'home') newChat(); goToView(item.id); onchange?.(); }}
							class="group relative flex size-11 mx-auto items-center justify-center rounded-[var(--sida-radius-sm)] transition hover:bg-state-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {active ? 'bg-accent-subtle text-accent-text' : 'text-ink-secondary'}">
								<ItemIcon size={RAIL_ICON_SIZE} aria-hidden="true" />
								{@render badge()}
							</button>
						{:else}
							<button
								type="button"
								aria-current={active ? 'page' : undefined}
								onclick={() => { if (item.id === 'home') newChat(); goToView(item.id); onchange?.(); }}
								class="group flex h-11 w-full items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {active ? 'bg-accent-subtle font-semibold text-accent-text' : 'text-ink-secondary hover:bg-state-hover hover:text-ink'}">
								<span aria-hidden="true" class="inline-flex shrink-0 items-center {active ? 'text-accent-text' : 'text-ink-secondary'}"><ItemIcon size={19} /></span>
								<span title={item.label} class="truncate">{item.label}</span>
								{#if isNavBadgeVisible(item, product.id, $appState.seenViews)}
									<Pill tone="accent" size="md" weight="semibold" class="ml-auto">{item.badge}</Pill>
								{/if}
							</button>
						{/if}
					{/each}
				</div>
			</div>
		{/each}
	</div>

	<!-- Region 4: Sidebar footer / account controls (anchored to the bottom) -->
	<div class="shrink-0 border-t border-line-subtle p-2">
		{#if mounted === 'desktop'}
			<button
				type="button"
				title={navExpanded ? 'Collapse navigation' : 'Expand navigation'}
				aria-label={navExpanded ? 'Collapse navigation' : 'Expand navigation'}
				onclick={() => { sidaSettings.update((s) => ({ ...s, navExpanded: !s.navExpanded })); onchange?.(); }}
				class="flex items-center justify-center gap-2 rounded-[var(--sida-radius-sm)] text-ink-secondary transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {isCollapsed ? 'size-11 mx-auto' : 'h-11 w-full'}"
			>
				{#if navExpanded}
					<PanelLeftClose size={RAIL_ICON_SIZE} aria-hidden="true" />{#if !isCollapsed}<span class="text-sm">Collapse</span>{/if}
				{:else}
					<PanelLeftOpen size={RAIL_ICON_SIZE} aria-hidden="true" />{#if !isCollapsed}<span class="text-sm">Expand</span>{/if}
				{/if}
			</button>
		{/if}

		{#if !isCollapsed}
			<div class="mt-1 flex items-center gap-3 px-2 py-2">
				<button
					type="button"
					onclick={() => { goToView('profile'); onchange?.(); }}
					class="flex min-w-0 flex-1 items-center gap-3 rounded-[var(--sida-radius-sm)] py-1 text-left transition hover:bg-state-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<Avatar profile={$sidaMember} size="sm" class="bg-accent-subtle text-sm font-bold text-accent-text" />
					<div class="min-w-0 leading-tight">
						<p title={$sidaMember.name} class="truncate text-sm font-medium text-ink">{$sidaMember.name}</p>
						<p title={$sidaMember.email} class="truncate text-xs text-ink-tertiary">{$sidaMember.email}</p>
					</div>
				</button>
				<button
					type="button"
					aria-label="Sign out"
					onclick={() => (confirmSignOut = true)}
					class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-tertiary transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">
					<LogOut size={17} />
				</button>
			</div>
		{/if}
	</div>
</nav>

<!-- Mobile FAB: New chat, fixed outside nav overflow so it stays visible while scrolling -->
{#if mounted === 'drawer'}
	<div class="fixed bottom-4 right-4 z-[51] lg:hidden">
		<button
			type="button"
			aria-label="New chat"
			onclick={onNewChat}
			class="flex h-14 items-center gap-2 rounded-full bg-accent px-5 text-accent-contrast shadow-lg transition hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			<Plus size={RAIL_ICON_SIZE} aria-hidden="true" />
			<span class="text-sm font-medium">New chat</span>
		</button>
	</div>
{/if}

{#if tip && isCollapsed}
	<span
		role="tooltip"
		class="sida-tooltip pointer-events-none fixed z-50 -translate-y-1/2 rounded-[var(--sida-radius-xs)] bg-inverse px-3 py-2 text-xs font-medium text-on-contrast shadow-md"
		style="top: {tip.y}px; left: 76px"
	>{tip.text}</span>
{/if}

{#if confirmSignOut}
	<Dialog bind:open={confirmSignOut} title="Are you sure you want to sign out?">
		<p class="text-sm text-ink-secondary">
			You’ll be signed out of this product and returned to the public landing. Your local prototype
			session will be cleared.
		</p>
		{#snippet actions()}
			<Button variant="ghost" onclick={() => (confirmSignOut = false)}>Stay signed in</Button>
			<Button variant="danger" onclick={continueToSignOut}>Sign out</Button>
		{/snippet}
	</Dialog>
{/if}
