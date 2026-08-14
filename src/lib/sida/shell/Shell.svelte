<script lang="ts">
	import Header from './Header.svelte';
	import ProductNavigation from './ProductNavigation.svelte';
	import InfoNETPanel from './InfoNETPanel.svelte';
	import InfoNetEdgeTab from './InfoNetEdgeTab.svelte';
	import Drawer from '$lib/sida/components/Drawer.svelte';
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
</script>

<div class="flex h-screen supports-[height:100dvh]:h-dvh flex-col bg-canvas pt-[env(safe-area-inset-top)] text-ink {scopes}">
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
		<main class="flex min-w-0 flex-1 flex-col overflow-hidden">{@render children()}</main>

		<!-- right: InfoNET (removed entirely when collapsed; reopened from the right-edge tab) -->
		{#if infoNetExpanded}
			<div class="w-[340px] shrink-0 border-l border-line-subtle">
				<InfoNETPanel />
			</div>
		{/if}
	</div>

	<!-- Mobile InfoNET edge control: hugs the left viewport edge so it never
	     crowds the conversation gutter, opens the full InfoNET Mainframe page
	     (no right panel on mobile). Hidden while that page is already open. -->
	{#if $appState.view !== 'infonet'}
		<InfoNetEdgeTab
			unread={unread}
			edge="left"
			sideDrag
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
		<main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">{@render children()}</main>
	</div>

	<!-- Mobile product-navigation drawer -->
	{#if $appState.drawerOpen}
		<Drawer
			bind:open={$appState.drawerOpen}
			position="left"
			title="Product menu"
			onclose={closeDrawer}
			bodyClass="px-0"
			class="lg:hidden"
		>
			<div><ProductNavigation mounted="drawer" onchange={closeDrawer} /></div>
		</Drawer>
	{/if}
</div>