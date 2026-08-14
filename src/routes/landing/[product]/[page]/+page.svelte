<script lang="ts">
	import type { LandingContent } from '$lib/sida/landing/content/types';
	import PublicPage from '$lib/sida/landing/PublicPage.svelte';

	let { data, params }: { data: { content: LandingContent }; params: { page: string } } = $props();

	const page = $derived(data.content.pages.find((p) => p.id === params.page));
</script>

{#if page}
	<PublicPage {page} />
{/if}