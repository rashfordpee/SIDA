<script lang="ts">
	import { Plus, PanelLeftClose, PanelLeftOpen, LogOut } from 'lucide-svelte';
	import { activeProduct, appState, goToView } from './appstate';
	import { newChat } from './conversation';
	import { iconFor } from '$lib/sida/config/icons';
	import { sidaSettings } from '$lib/sida/foundation/stores';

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
</script>

<nav class="flex h-full w-full flex-col overflow-hidden {klass}" aria-label="Product navigation">
	{#if mounted === 'drawer'}
		<!-- Drawer product identity: logo + name. The compact mobile header stays
		     calm; richer identity lives here. -->
		<div class="flex shrink-0 items-center gap-3 border-b border-line-subtle px-2 pb-3">
			<span class="flex size-9 shrink-0 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent-subtle text-accent-text">
				<Brand size={19} aria-hidden="true" />
			</span>
			<p class="truncate text-[15px] font-semibold text-ink">{product.name}</p>
		</div>
	{/if}

	<div class="flex-1 overflow-x-hidden overflow-y-auto px-2 py-4 {isCollapsed ? 'space-y-2 px-1 [scrollbar-gutter:stable]' : 'space-y-5'}">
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
				<Plus size={20} aria-hidden="true" />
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

		{#each product.navigation as group (group.id)}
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
								{#if item.badge}
									<span class="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-xs font-bold text-white">{item.badge}</span>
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
								onclick={() => { goToView(item.id); onchange?.(); }}
								class="group relative flex size-11 mx-auto items-center justify-center rounded-[var(--sida-radius-sm)] transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {active ? 'bg-accent-subtle text-accent-text' : 'text-ink-secondary'}">
								<ItemIcon size={20} aria-hidden="true" />
								{@render badge()}
							</button>
						{:else}
							<button
								type="button"
								aria-current={active ? 'page' : undefined}
								onclick={() => { goToView(item.id); onchange?.(); }}
								class="group flex h-11 w-full items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 text-sm transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {active ? 'bg-accent-subtle font-semibold text-accent-text' : 'text-ink-secondary'}">
								<span aria-hidden="true" class="shrink-0 {active ? 'text-accent-text' : 'text-ink-secondary'}"><ItemIcon size={19} /></span>
								<span class="truncate">{item.label}</span>
								{#if item.badge}
									<span class="ml-auto rounded-full bg-accent-subtle px-2 py-1 text-xs font-semibold text-accent-text">{item.badge}</span>
								{/if}
							</button>
						{/if}
					{/each}
				</div>
			</div>
		{/each}
	</div>

<div class="shrink-0 border-t border-line-subtle p-2">
		{#if mounted === 'desktop'}
			<button
				type="button"
				title={navExpanded ? 'Collapse navigation' : 'Expand navigation'}
				aria-label={navExpanded ? 'Collapse navigation' : 'Expand navigation'}
				onclick={() => { sidaSettings.update((s) => ({ ...s, navExpanded: !s.navExpanded })); onchange?.(); }}
				class="flex items-center justify-center gap-2 rounded-[var(--sida-radius-sm)] text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {isCollapsed ? 'size-11 mx-auto' : 'h-11 w-full'}"
			>
				{#if navExpanded}
					<PanelLeftClose size={19} aria-hidden="true" />{#if !isCollapsed}<span class="text-sm">Collapse</span>{/if}
				{:else}
					<PanelLeftOpen size={19} aria-hidden="true" />{#if !isCollapsed}<span class="text-sm">Expand</span>{/if}
				{/if}
			</button>
		{/if}

		{#if !isCollapsed}
			<div class="mt-1 flex items-center gap-3 px-2 py-2">
				<span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-sm font-bold text-accent-text">{product.monogram}</span>
				<div class="min-w-0 leading-tight">
					<p class="truncate text-sm font-medium text-ink">Youreka Member</p>
					<p class="truncate text-xs text-ink-tertiary">member@youreka.io</p>
				</div>
				<button
					type="button"
					aria-label="Sign out"
					class="ml-auto flex size-11 shrink-0 items-center justify-center rounded-full text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">
					<LogOut size={17} />
				</button>
			</div>
		{/if}
	</div>

	{#if tip && isCollapsed}
		<span
			role="tooltip"
			class="pointer-events-none fixed z-50 -translate-y-1/2 rounded-[var(--sida-radius-xs)] bg-inverse px-3 py-2 text-xs font-medium text-on-contrast shadow-md"
			style="top: {tip.y}px; left: 76px"
		>{tip.text}</span>
	{/if}
</nav>