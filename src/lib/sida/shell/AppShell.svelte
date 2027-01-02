<script lang="ts">
	import type { Snippet } from 'svelte';
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import { setAppShellContext } from './appShellContext';

	interface Props {
		/** Top bar rendered above the shell body. */
		header?: Snippet;
		/** Navigation rendered in the desktop rail and mobile drawer. */
		nav?: Snippet;
		/** Main page content. */
		children: Snippet;
		/** Drawer title and desktop nav label. */
		navTitle?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	let { header, nav, children, navTitle = 'Navigation', class: klass = '' }: Props = $props();

	let navOpen = $state(false);

	setAppShellContext({
		get navOpen() {
			return navOpen;
		},
		get hasNav() {
			return !!nav;
		},
		openNav() {
			navOpen = true;
		},
		closeNav() {
			navOpen = false;
		}
	});
</script>

<div
	class="flex h-screen flex-col overflow-hidden bg-canvas pt-[env(safe-area-inset-top)] text-ink supports-[height:100dvh]:h-dvh {klass}"
>
	{#if header}
		{@render header()}
	{/if}

	<div class="flex min-h-0 flex-1 overflow-hidden">
		{#if nav}
			<aside class="hidden w-64 shrink-0 overflow-y-auto border-r border-line-subtle bg-panel lg:flex lg:flex-col">
				{@render nav()}
			</aside>
		{/if}
		<main class="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden">
			{@render children()}
		</main>
	</div>

	{#if nav}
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
</div>
