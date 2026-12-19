<script lang="ts">
	import { page } from '$app/state';
	import { Blocks, Menu } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import { getComponentsByCategory } from '$docs/componentRegistry';
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import SearchField from '$lib/sida/components/SearchField.svelte';
	import DocsNav from './DocsNav.svelte';
	import type { DocsGroup } from './DocsNav.svelte';

	type TocSection = { id: string; label: string; tab?: string };

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	// The grouped catalog is static (registry-driven) — compute once, then let
	// the derived below filter that stable base on search. No per-keystroke
	// rebuild of the whole registry, no fresh object identity per render.
	const baseGroups: DocsGroup[] = getComponentsByCategory();

	let query = $state('');
	let mobileNavOpen = $state(false);

	const trimmed = $derived(query.trim());

	const filteredGroups = $derived<DocsGroup[]>(
		trimmed
			? baseGroups
					.map((group) => ({
						...group,
						components: group.components.filter((c) => {
							const q = trimmed.toLowerCase();
							return (
								c.name.toLowerCase().includes(q) ||
								c.tagline.toLowerCase().includes(q) ||
								c.description.toLowerCase().includes(q) ||
								c.props.some((p) => p.name.toLowerCase().includes(q))
							);
						})
					}))
					.filter((group) => group.components.length > 0)
			: baseGroups
	);

	const hasResults = $derived(filteredGroups.length > 0);

	const currentHref = $derived(page.url.pathname);

	// On-this-page sections come from each route's load() as plain data — no
	// context, no child effects mutating parent state, no re-render churn.
	const toc = $derived((page.data as { toc?: TocSection[] }).toc ?? []);

	// Scroll-spy: highlight the topmost visible section. IntersectionObserver,
	// never scroll listeners. The band keeps tall sections lit until their
	// bottom passes through; sections in a hidden tab are absent from the DOM
	// and can never highlight. Re-runs when the section list or tab (?view=)
	// changes. Never scrolls — the docs:toc-go flow owns scrolling.
	let activeId = $state<string>();
	$effect(() => {
		const ids = toc.map((t) => t.id);
		void page.url.search;
		activeId = undefined;
		if (typeof IntersectionObserver === 'undefined') return;
		const root = document.querySelector('#docs-scroller');
		const io = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((e) => e.isIntersecting)
					.map((e) => (e.target as HTMLElement).id);
				if (visible.length > 0) {
					visible.sort((a, b) => ids.indexOf(a) - ids.indexOf(b));
					activeId = visible[0];
				} else if (activeId && !document.getElementById(activeId)) {
					activeId = undefined;
				}
			},
			{ root, rootMargin: '-15% 0px -70% 0px' }
		);
		for (const id of ids) {
			const el = document.getElementById(id);
			if (el) io.observe(el);
		}
		return () => io.disconnect();
	});
</script>

<svelte:head>
	<title>SIDA — Component Library</title>
</svelte:head>

<div class="flex h-dvh flex-col overflow-hidden bg-canvas text-ink">
	<!-- Global header: brand + global search. Its border-b is the thin
	     separator the sidebar meets at the top-left corner. -->
	<header class="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-line-subtle bg-panel px-4 lg:px-6">
		<a
			href="/docs"
			class="flex shrink-0 items-center gap-2 rounded-[var(--sida-radius-xs)] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			aria-label="SIDA component library home"
		>
			<span class="flex size-9 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent text-accent-contrast">
				<Blocks class="size-4.5" aria-hidden="true" />
			</span>
			<span class="hidden leading-tight sm:block">
				<span class="block text-sm font-semibold tracking-tight">SIDA</span>
				<span class="block text-[11px] text-ink-tertiary">Component Library</span>
			</span>
		</a>

		<SearchField
			class="ml-auto w-full max-w-xs lg:max-w-md"
			placeholder="Search components…"
			label="Search components"
			bind:value={query}
		/>

		<IconButton
			class="shrink-0 lg:hidden"
			label="Toggle navigation"
			onclick={() => (mobileNavOpen = true)}
		>
			<Menu class="size-5" aria-hidden="true" />
		</IconButton>
	</header>

	<div class="flex min-h-0 flex-1">
		<!-- Persistent full-height left navigation. Touches the header directly
		     (no gap); its border-r + the header's border-b form the seamless
		     Geist-style frame around the scrollable content area. -->
		<aside class="hidden w-64 min-h-0 shrink-0 overflow-y-auto border-r border-line-subtle bg-panel lg:flex lg:flex-col" aria-label="Documentation navigation">
			{#if hasResults}
				<DocsNav groups={filteredGroups} currentHref={currentHref} />
			{:else}
				<p class="px-6 py-8 text-center text-sm text-ink-tertiary">No components match "{trimmed}"</p>
			{/if}
		</aside>

		<!-- Main scrollable content area -->
		<main id="docs-scroller" class="relative min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]">
			{@render children()}
		</main>

		<!-- On this page (xl+ only) -->
		{#if toc.length > 0}
			<aside class="hidden w-56 shrink-0 border-l border-line-subtle xl:block" aria-label="On this page">
				<div class="sticky top-0 max-h-dvh overflow-y-auto p-4">
					<p class="mb-3 text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">On this page</p>
					<nav class="flex flex-col gap-0.5">
						{#each toc as section (section.id)}
							<a
								href="#{section.id}"
								aria-current={activeId === section.id ? 'location' : undefined}
								onclick={
									section.tab
										? (e: MouseEvent) => {
												e.preventDefault();
												window.dispatchEvent(
													new CustomEvent('docs:toc-go', {
														detail: { id: section.id, tab: section.tab }
													})
												);
											}
										: undefined
								}
								class="rounded-[var(--sida-radius-xs)] px-2 py-1 text-xs transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {activeId === section.id ? 'bg-elevated font-medium text-ink' : 'text-ink-tertiary'}"
							>
								{section.label}
							</a>
						{/each}
					</nav>
				</div>
			</aside>
		{/if}
	</div>

	<!-- Mobile navigation reuses the same DocsNav inside the real Drawer -->
	<Drawer bind:open={mobileNavOpen} title="Documentation" position="left" width="md" bodyClass="p-0">
		{#if hasResults}
			<DocsNav groups={filteredGroups} currentHref={currentHref} onNavigate={() => (mobileNavOpen = false)} />
		{:else}
			<p class="px-6 py-8 text-center text-sm text-ink-tertiary">No components match "{trimmed}"</p>
		{/if}
	</Drawer>
</div>

<style>
	/* Docs fixed accent — declared on the root html so body-portaled
	   overlays (Menu) inherit the same accent as the docs subtree. The
	   docs site matches the demo's default PayIQue product accent so the
	   first paint and hydrated runtime accent agree. */
	:global(html:root) {
		--sida-product-accent: #0d7c43;
		--sida-product-accent-hover: #0b6b3a;
		--sida-product-accent-active: #095b31;
		--sida-product-accent-subtle: #e4f5ec;
		--sida-product-accent-border: #a9ddc0;
		--sida-product-accent-text: #0c7742;
		--sida-product-accent-contrast: #ffffff;
	}

	:global(html.theme-dark:root) {
		--sida-product-accent: #0d7c43;
		--sida-product-accent-hover: #0b6b3a;
		--sida-product-accent-active: #095b31;
		--sida-product-accent-subtle: #11331f;
		--sida-product-accent-border: #1f5a38;
		--sida-product-accent-text: #5fd38f;
		--sida-product-accent-contrast: #ffffff;
	}
</style>