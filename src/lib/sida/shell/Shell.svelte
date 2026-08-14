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
	const isInfoNet = $derived($appState.view === 'infonet');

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

		<!-- right: InfoNET (stays mounted so its width animates — the mainframe
		     grows smoothly instead of jumping. Reopened from the right-edge tab.) -->
		<div
			class="shrink-0 overflow-hidden border-l transition-[width] duration-200 ease-standard motion-reduce:transition-none {infoNetExpanded ? 'w-[340px] border-line-subtle' : 'w-0 border-l-0'}"
			inert={!infoNetExpanded}
			aria-hidden={!infoNetExpanded}
		>
			<div class="h-full w-[340px] shrink-0">
				<InfoNETPanel />
			</div>
		</div>
	</div>

	<!-- Mobile InfoNET edge control: hugs the left viewport edge so it never
	     crowds the conversation gutter, opens the full InfoNET Mainframe page
	     (no right panel on mobile). Stays mounted and fades out while that page
	     is open (inert + hidden from the a11y tree), fades back in on return —
	     the same treatment as the desktop tab. -->
	<InfoNetEdgeTab
		unread={unread}
		edge="left"
		sideDrag
		class="lg:hidden {isInfoNet ? 'opacity-0' : 'opacity-100'}"
		inert={isInfoNet}
		aria-hidden={isInfoNet}
		onopen={() => goToInfoNet('all')}
	/>

	<!-- Desktop InfoNET edge control: restores the right InfoNET panel when it
	     has been collapsed. Stays mounted and fades out while the panel expands
	     (inert + hidden from the a11y tree), fades back in when it shrinks. -->
	<InfoNetEdgeTab
		unread={unread}
		class="hidden lg:flex {infoNetExpanded ? 'opacity-0' : 'opacity-100'}"
		inert={infoNetExpanded}
		aria-hidden={infoNetExpanded}
		onopen={() => sidaSettings.update((s) => ({ ...s, infoNetExpanded: true }))}
	/>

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