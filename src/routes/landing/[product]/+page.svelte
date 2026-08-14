<script lang="ts">
	import type { LandingContent } from '$lib/sida/landing/content/types';
	import LandingHero from '$lib/sida/landing/LandingHero.svelte';

	let { data }: { data: { content: LandingContent } } = $props();

	const content = $derived(data.content);
</script>

<LandingHero {content} />