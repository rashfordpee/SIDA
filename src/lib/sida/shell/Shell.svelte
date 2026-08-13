<script lang="ts">
	import { Settings2 } from 'lucide-svelte';
	import Header from './Header.svelte';
	import ProductNavigation from './ProductNavigation.svelte';
	import InfoNETPanel from './InfoNETPanel.svelte';
	import InfoNetEdgeTab from './InfoNetEdgeTab.svelte';
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import PresentationControls from './PresentationControls.svelte';
	import { activeProduct, appState, goToInfoNet } from './appstate';
	import { sidaSettings, sidaScopes } from '$lib/sida/foundation/stores';

	interface Props {
		children: import('svelte').Snippet;
	}

	let { children }: Props = $props();

	const product = $derived($activeProduct);
	const unread = $derived(product.infoNet.items.filter((i) => !i.read).length);

	let scopes = $derived($sidaScopes.join(' '));
	let navExpanded = $derived($sidaSettings.navExpanded);
	let infoNetExpanded = $derived($sidaSettings.infoNetExpanded);

	function openDrawer() {
		appState.update((s) => ({ ...s, drawerOpen: true }));
	}
	function closeDrawer() {
		appState.update((s) => ({ ...s, drawerOpen: false }));
	}

	let controlsOpen = $state(false);
	let fabVisible = $state(true);
	let fabTimer: ReturnType<typeof setTimeout> | undefined;

	function onScroll() {
		fabVisible = false;
		clearTimeout(fabTimer);
		fabTimer = setTimeout(() => (fabVisible = true), 240);
	}

	// The mainframe no longer owns scrolling (inner pages scroll instead), so a
	// capture-phase listener keeps the FAB reacting to any inner scroll.
	function scrollCapture(node: HTMLElement) {
		node.addEventListener('scroll', onScroll, true);
		return {
			destroy() {
				node.removeEventListener('scroll', onScroll, true);
			}
		};
	}

	function toggleControls() {
		controlsOpen = true;
	}
</script>

<div class="flex h-dvh flex-col bg-canvas text-ink {scopes}">
	<!-- Shared context bar: menu (mobile) + product name + theme. Profile lives
	     in the navigation drawer; InfoNET is a repositionable right-edge control. -->
	<Header onmenu={openDrawer} />

	<!-- Desktop 3-column region -->
	<div class="hidden flex-1 overflow-hidden lg:flex">

		<!-- left: product navigation rail -->
		<div
			class="shrink-0 border-r border-line-subtle bg-panel transition-[width] duration-200 ease-standard"
			class:w-[var(--sida-nav-expanded)]={navExpanded}
			class:w-[var(--sida-nav-collapsed)]={!navExpanded}
		>
			<ProductNavigation mounted="desktop" />
		</div>

		<!-- centre: mainframe (layout priority) -->
		<main class="flex min-w-0 flex-1 flex-col overflow-hidden" use:scrollCapture>{@render children()}</main>

		<!-- right: InfoNET (removed entirely when collapsed; reopened from the right-edge tab) -->
		{#if infoNetExpanded}
			<div class="w-[340px] shrink-0 border-l border-line-subtle">
				<InfoNETPanel />
			</div>
		{/if}
	</div>

	<!-- Mobile InfoNET edge control: always attached to the right viewport edge,
	     opens the full InfoNET Mainframe page (no right panel on mobile). Hidden
	     while that page is already open. -->
	{#if $appState.view !== 'infonet'}
		<InfoNetEdgeTab
			unread={unread}
			class="lg:hidden"
			onopen={() => goToInfoNet('all')}
		/>
	{/if}

	<!-- Desktop InfoNET edge control: restores the right InfoNET panel when it
	     has been collapsed. -->
	{#if !infoNetExpanded}
		<InfoNetEdgeTab
			unread={unread}
			class="hidden lg:flex"
			onopen={() => sidaSettings.update((s) => ({ ...s, infoNetExpanded: true }))}
		/>
	{/if}

	<!-- Mobile single-column region -->
	<div class="flex flex-1 flex-col overflow-hidden lg:hidden">
		<main class="flex min-h-0 flex-1 flex-col overflow-hidden" use:scrollCapture>{@render children()}</main>
	</div>

	<!-- Mobile product-navigation drawer -->
	{#if $appState.drawerOpen}
		<Drawer
			bind:open={$appState.drawerOpen}
			position="left"
			title="Product menu"
			onclose={closeDrawer}
			class="lg:hidden"
		>
			<div><ProductNavigation mounted="drawer" onchange={closeDrawer} /></div>
		</Drawer>
	{/if}

	<!-- Presentation controls: compact authoring surface, separate from app UI -->
	<Drawer
		bind:open={controlsOpen}
		position="bottom"
		title="Presentation"
		class="max-w-md mx-auto sm:bottom-4 sm:left-auto sm:right-4 sm:rounded-[var(--sida-radius-sm)]"
	>
		<div><PresentationControls /></div>
	</Drawer>

	<!-- Floating trigger (hides while the mainframe scrolls so it never blocks content) -->
	<button
		type="button"
		aria-label="Open presentation controls"
		onclick={toggleControls}
		class="fixed bottom-4 right-4 z-30 flex size-11 items-center justify-center rounded-full bg-accent text-accent-contrast shadow-lg transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) {fabVisible ? 'opacity-100' : 'pointer-events-none opacity-0'}"
	>
		<Settings2 size={19} />
	</button>
</div>