<script lang="ts">
	import Header from './Header.svelte';
	import ProductNavigation from './ProductNavigation.svelte';
	import InfoNETPanel from './InfoNETPanel.svelte';
	import InfoNetEdgeTab from './InfoNetEdgeTab.svelte';
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import ChatFilesDialog from './ChatFilesDialog.svelte';
	import { activeProduct, appState, goToInfoNet, isInfoNetItemRead } from './appstate';
	import { products } from '$lib/sida/config';
	import { sidaSettings, sidaScopes } from '$lib/sida/foundation/stores';
	import { customerEntries, infonetEntries } from '$lib/sida/infonet/infonetStore';

	// Fail loudly when no product is registered: an empty shell with no
	// product scope is never a valid render. Hosts register via
	// defineProduct + registerProduct before mounting Shell (this repo's
	// demo does so in `demo/registry.ts`).
	if (Object.keys(products).length === 0) {
		throw new Error(
			'[Shell] no products registered. Register at least one product with defineProduct + registerProduct before mounting Shell.'
		);
	}

	interface Props {
		children: import('svelte').Snippet;
		/** ProductSwitcher visibility (`auto` hides it when ≤1 internal
		 *  product is registered). Explicit override for edge cases. */
		switcher?: 'auto' | 'always' | 'never';
	}

	let { children, switcher = 'auto' }: Props = $props();

	const product = $derived($activeProduct);
	const unread = $derived(
		customerEntries($infonetEntries, product.id).filter(
			(i) => !isInfoNetItemRead(i, $appState.viewedInfoNetIds)
		).length
	);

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
	<!-- Shared context bar: menu (mobile) + product name + theme. Profile opens
	     inside the Mainframe via the header avatar (desktop) or the navigation
	     drawer (mobile); InfoNET is a repositionable right-edge control. -->
	<Header onmenu={openDrawer} {switcher} />

	<!-- Desktop 3-column region -->
	<div class="hidden min-h-0 flex-1 overflow-hidden lg:flex">

		<!-- left: product navigation rail -->
		<div
			class="shrink-0 border-r border-line-subtle bg-panel transition-[width] duration-base ease-standard"
			class:w-[var(--sida-nav-expanded)]={navExpanded}
			class:w-[var(--sida-nav-collapsed)]={!navExpanded}
		>
			<ProductNavigation mounted="desktop" />
		</div>

		<!-- centre: mainframe (layout priority). A shared scroll fallback: any
		     page taller than the viewport scrolls here, so no page can be
		     clipped at any zoom — pages that manage their own scroll keep it. -->
		<main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden">{@render children()}</main>

		<!-- right: InfoNET (stays mounted so its width animates — the mainframe
		     grows smoothly instead of jumping. Reopened from the right-edge tab.)
		     While the Mainframe is inside InfoNET itself the panel yields the
		     whole workspace (see workspace mode); the user's expanded/collapsed
		     preference is left untouched and restores on exit. Inside InfoNET the
		     width transition is disabled so the panel snaps closed on entry
		     (no lateral drift of the detail content); it re-animates smoothly
		     when the workspace exits back to the mainframe. -->
		<div
			class="shrink-0 overflow-hidden border-l {isInfoNet ? '' : 'transition-[width] duration-base ease-standard motion-reduce:transition-none'} {infoNetExpanded && !isInfoNet ? 'w-[340px] border-line-subtle' : 'w-0 border-l-0'}"
			inert={!infoNetExpanded || isInfoNet}
			aria-hidden={!infoNetExpanded || isInfoNet}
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
	     or while the Mainframe is itself inside InfoNET (inert + hidden from
	     the a11y tree), fades back in when the panel shrinks / workspace exits. -->
	<InfoNetEdgeTab
		unread={unread}
		class="hidden lg:flex {infoNetExpanded || isInfoNet ? 'opacity-0' : 'opacity-100'}"
		inert={infoNetExpanded || isInfoNet}
		aria-hidden={infoNetExpanded || isInfoNet}
		onopen={() => sidaSettings.update((s) => ({ ...s, infoNetExpanded: true }))}
	/>

	<!-- Mobile single-column region -->
	<div class="flex flex-1 flex-col overflow-hidden lg:hidden">
		<main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden">{@render children()}</main>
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

	<!-- Chat files viewer: single mount so both chat menus + thread taps share it -->
	<ChatFilesDialog />
</div>