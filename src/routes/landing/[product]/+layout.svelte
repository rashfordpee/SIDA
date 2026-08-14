<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LandingContent } from '$lib/sida/landing/content/types';
	import LandingShell from '$lib/sida/landing/LandingShell.svelte';

	let { data, children }: { data: { content: LandingContent }; children: Snippet } = $props();

	const content = $derived(data.content);
</script>

<svelte:head>
	<title>{content.name} · YOUreka</title>
	<meta name="description" content={content.hero.description} />
</svelte:head>

<div class="flex min-h-dvh flex-col bg-canvas text-ink theme-dark {content.accentClass}">
	<LandingShell {content}>{@render children()}</LandingShell>
</div>