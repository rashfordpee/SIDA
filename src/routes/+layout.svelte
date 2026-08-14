<script lang="ts">
	import './layout.css';
	import '@fontsource-variable/ibm-plex-sans';
	import favicon from '$lib/assets/favicon.svg';
	import { sidaScopes } from '$lib/sida/foundation/stores';

	let { children } = $props();
	let scopes = $derived($sidaScopes.join(' '));
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="h-full min-h-screen supports-[height:100dvh]:min-h-dvh {scopes}">
	{@render children()}
</div>
