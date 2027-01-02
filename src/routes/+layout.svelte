<script module lang="ts">
	import { registerDemo } from '$demo/registry';

	registerDemo();
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import './layout.css';
	import '@fontsource-variable/ibm-plex-sans';
	import favicon from '$assets/favicon.svg';

	let { children } = $props();
	const inAppShell = $derived(page.route.id?.startsWith('/(shell)') ?? false);

	// Release the pre-hydration transition lock: <html> already carries the
	// persisted theme/product/font-size scopes (see app.html), so re-arming
	// transitions changes nothing visually. Runs once, client-side only.
	onMount(() => {
		document.documentElement.classList.remove('sida-preload');
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="h-full min-h-screen supports-[height:100dvh]:min-h-dvh">
	{#if !inAppShell}
		<a
			href="#main-content"
			class="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[70] focus:rounded-[var(--sida-radius-xs)] focus:bg-inverse focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-contrast"
		>
			Skip to content
		</a>
	{/if}
	<main id="main-content" class="contents">
		{@render children()}
	</main>
</div>
