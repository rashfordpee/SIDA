<script lang="ts">
	import { landingContent } from '$lib/sida/landing/content';
	import Button from '$lib/sida/components/Button.svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';

	// Scaffold utility page (not part of the landing template): lists the
	// product landings produced by the shared template + the shell prototype.
	const entries = Object.values(landingContent);
</script>

<svelte:head><title>YOUreka · Product landings</title></svelte:head>

<main class="min-h-dvh bg-canvas text-ink">
	<div class="mx-auto w-full max-w-[76rem] px-gutter py-16 md:px-8 md:py-24">
		<header class="max-w-2xl">
			<BackNavigation parent="Home" href="/" />
			<span class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Scaffold</span>
			<h1 class="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">YOUreka product landings</h1>
			<p class="mt-4 text-base leading-relaxed text-ink-secondary md:text-lg">
				The reusable SIDA landing template, driven by per-product content. Every landing below shares the same page
				architecture; only the content changes.
			</p>
		</header>

		<div class="mt-10 flex flex-col gap-3">
			{#each entries as c (c.product)}
				{@const scope = c.accentClass}
				<div class="flex items-center gap-4 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4 {scope}">
					<span class="flex size-10 shrink-0 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent-subtle text-sm font-bold text-accent-text">
						{c.monogram}
					</span>
					<div class="min-w-0 flex-1">
						<p class="text-base font-semibold text-ink">{c.name}</p>
						<p class="truncate text-sm text-ink-tertiary">{c.hero.title}</p>
					</div>
					<Button href={`/landing/${c.product}`} variant="secondary" size="small" class="shrink-0">View landing</Button>
				</div>
			{/each}
		</div>

		<div class="mt-3 flex items-center justify-between gap-4 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
			<div class="min-w-0 flex-1">
				<p class="text-base font-semibold text-ink">Authenticated shell</p>
				<p class="truncate text-sm text-ink-tertiary">The SIDA product shell prototype at the app root.</p>
			</div>
			<Button href="/" variant="secondary" size="small" class="shrink-0">Open shell</Button>
		</div>
	</div>
</main>
