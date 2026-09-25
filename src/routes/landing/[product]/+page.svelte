<script lang="ts">
	import type { LandingContent } from '$lib/sida/landing/content/types';
	import LandingHero from '$lib/sida/landing/LandingHero.svelte';
	import TrustStrip from '$lib/sida/landing/TrustStrip.svelte';

	let { data }: { data: { content: LandingContent } } = $props();

	const content = $derived(data.content);
</script>

<LandingHero {content} />
{#if content.trust?.items.length}
	<TrustStrip product={content.name} items={content.trust.items} />
{/if}