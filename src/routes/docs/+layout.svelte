<script lang="ts">
	import { tick } from 'svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { Blocks, Menu } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import { getComponentsByCategory } from '$docs/componentRegistry';
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import SearchField from '$lib/sida/components/SearchField.svelte';
	import DocsNav from './DocsNav.svelte';
	import type { DocsGroup, DocsSectionResult } from './DocsNav.svelte';

	type TocSection = { id: string; label: string; tab?: string };

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	const HEADER_OFFSET = 64;

	// The grouped catalog is static (registry-driven) — compute once, then let
	// the derived below filter that stable base on search. No per-keystroke
	// rebuild of the whole registry, no fresh object identity per render.
	const baseGroups: DocsGroup[] = getComponentsByCategory();

	const STATIC_SECTIONS: DocsSectionResult[] = [
		{ href: '/docs#what-is-sida', label: 'What is SIDA', page: 'Overview' },
		{ href: '/docs#install', label: 'Install', page: 'Overview' },
		{ href: '/docs#update', label: 'Update', page: 'Overview' },
		{ href: '/docs#sveltekit', label: 'SvelteKit setup', page: 'Overview' },
		{ href: '/docs#components', label: 'Components', page: 'Overview' },
		{ href: '/docs#stats', label: 'At a glance', page: 'Overview' },
		{ href: '/docs#migration', label: 'Migration notes', page: 'Overview' },
		{ href: '/docs#go-deeper', label: 'Go deeper', page: 'Overview' },
		{ href: '/docs/principles#token-driven', label: 'Token-driven, never raw values', page: 'Design Principles' },
		{ href: '/docs/principles#progressive-disclosure', label: 'Progressive disclosure', page: 'Design Principles' },
		{ href: '/docs/principles#two-actions', label: 'Two actions max per group', page: 'Design Principles' },
		{ href: '/docs/principles#delete', label: 'Delete means confirm + disintegrate', page: 'Design Principles' },
		{ href: '/docs/principles#one-shell', label: 'One shell, one product per deployment', page: 'Design Principles' },
		{ href: '/docs/principles#hybrid-law', label: 'Hybrid law', page: 'Design Principles' },
		{ href: '/docs/principles#allowlist', label: 'Allowlist, don’t escape', page: 'Design Principles' },
		{ href: '/docs/principles#canonical-ids', label: 'Canonical ids over ad-hoc strings', page: 'Design Principles' },
		{ href: '/docs/principles#touch-first', label: 'Touch-first, hover is enhancement', page: 'Design Principles' },
		{ href: '/docs/principles#declared', label: 'Stubs and origins are declared', page: 'Design Principles' },
		{ href: '/docs/principles#lucide-icons', label: 'Icons are Lucide, never glyphs', page: 'Design Principles' },
		{ href: '/docs/principles#icon-text', label: 'Icon and text align by vertical center', page: 'Design Principles' },
		{ href: '/docs/principles#structure', label: 'Structure serves content', page: 'Design Principles' },
		{ href: '/docs/principles#containers', label: 'Related content lives in a container', page: 'Design Principles' },
		{ href: '/docs/principles#caveats', label: 'Validation status', page: 'Design Principles' },
		{ href: '/docs/shells#shell', label: 'The Shell export', page: 'Shells' },
		{ href: '/docs/shells#prerequisites', label: 'Prerequisites', page: 'Shells' },
		{ href: '/docs/shells#usage', label: 'Usage', page: 'Shells' },
		{ href: '/docs/shells#reference', label: 'Kit reference', page: 'Shells' }
	];

	let query = $state('');
	let mobileNavOpen = $state(false);

	const trimmed = $derived(query.trim());

	const filteredGroups = $derived.by<DocsGroup[]>(() => {
		if (!trimmed) return baseGroups;
		const q = trimmed.toLowerCase();
		return baseGroups
			.map((group) => {
				const categoryMatch = group.category.label.toLowerCase().includes(q);
				const components = group.components.flatMap((component) => {
					const textMatch =
						component.name.toLowerCase().includes(q) ||
						component.tagline.toLowerCase().includes(q) ||
						component.description.toLowerCase().includes(q);
					const propMatch = component.props.some((p) => p.name.toLowerCase().includes(q));
					if (!categoryMatch && !textMatch && !propMatch) return [];
					const href =
						!textMatch && !categoryMatch && propMatch
							? `/docs/components/${component.id}#props`
							: `/docs/components/${component.id}`;
					return [{ ...component, href }];
				});
				return { ...group, components };
			})
			.filter((group) => group.components.length > 0);
	});

	const currentHref = $derived(page.url.pathname);

	// On-this-page sections come from each route's load() as plain data — no
	// context, no child effects mutating parent state, no re-render churn.
	const toc = $derived((page.data as { toc?: TocSection[] }).toc ?? []);
	const currentPageName = $derived(
		(page.data as { comp?: { name?: string } }).comp?.name ?? 'This page'
	);

	const sectionResults = $derived.by<DocsSectionResult[]>(() => {
		if (!trimmed) return [];
		const q = trimmed.toLowerCase();
		const seen = new Set<string>();
		const candidates: DocsSectionResult[] = [
			...STATIC_SECTIONS,
			...toc.map((section) => ({
				href: `${currentHref}${section.tab ? `?view=${section.tab}` : ''}#${section.id}`,
				label: section.label,
				page: currentPageName
			}))
		];
		return candidates.filter((section) => {
			if (!`${section.label} ${section.page}`.toLowerCase().includes(q)) return false;
			if (seen.has(section.href)) return false;
			seen.add(section.href);
			return true;
		});
	});

	const hasResults = $derived(filteredGroups.length > 0 || sectionResults.length > 0);

	const searchTargets = $derived.by<Array<{ href: string; label: string }>>(() => {
		if (!trimmed) return [];
		const targets: Array<{ href: string; label: string }> = [];
		for (const section of sectionResults) targets.push({ href: section.href, label: section.label });
		for (const group of filteredGroups) {
			for (const component of group.components) {
				targets.push({
					href: component.href ?? `/docs/components/${component.id}`,
					label: component.name
				});
			}
		}
		return targets;
	});

	let highlightedIndex = $state(0);
	const highlightedHref = $derived(
		searchTargets.length
			? searchTargets[Math.min(highlightedIndex, searchTargets.length - 1)]?.href
			: undefined
	);

	$effect(() => {
		void trimmed;
		highlightedIndex = 0;
	});

	let activeId = $state<string>();

	function scrollToHash(hash: string, behavior: ScrollBehavior = 'smooth') {
		const id = hash.replace(/^#/, '');
		if (!id) return;
		const scroller = document.getElementById('docs-scroller');
		const target = document.getElementById(id);
		if (!scroller || !target) return;
		const top =
			target.getBoundingClientRect().top -
			scroller.getBoundingClientRect().top +
			scroller.scrollTop -
			HEADER_OFFSET;
		scroller.scrollTo({ top: Math.max(0, top), behavior });
		activeId = id;
	}

	function onScrollerClick(event: MouseEvent) {
		const target = event.target as Element | null;
		const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
		const scroller = document.getElementById('docs-scroller');
		if (!anchor || !scroller || !scroller.contains(anchor)) return;
		const href = anchor.getAttribute('href');
		if (!href) return;
		if (href.startsWith('#')) {
			event.preventDefault();
			history.replaceState(null, '', `#${href.slice(1)}`);
			scrollToHash(href);
			return;
		}
		if (anchor.pathname === window.location.pathname && anchor.hash) {
			event.preventDefault();
			history.replaceState(null, '', `${anchor.pathname}${anchor.search}${anchor.hash}`);
			scrollToHash(anchor.hash);
		}
	}

	function onTocClick(event: MouseEvent, section: TocSection) {
		event.preventDefault();
		if (section.tab) {
			window.dispatchEvent(
				new CustomEvent('docs:toc-go', {
					detail: { id: section.id, tab: section.tab }
				})
			);
			return;
		}
		history.replaceState(null, '', `#${section.id}`);
		scrollToHash(section.id);
	}

	function handleNavigate() {
		query = '';
		mobileNavOpen = false;
	}

	function navigateToSearchTarget(href: string) {
		const target = new URL(href, window.location.origin);
		const sameLocation =
			target.pathname === window.location.pathname && target.search === window.location.search;
		handleNavigate();
		if (sameLocation && target.hash) {
			history.replaceState(null, '', `${target.pathname}${target.search}${target.hash}`);
			scrollToHash(target.hash);
			return;
		}
		void goto(href);
	}

	function onSearchSubmit() {
		const target = searchTargets[highlightedIndex] ?? searchTargets[0];
		if (target) navigateToSearchTarget(target.href);
	}

	function onSearchKeydown(event: KeyboardEvent) {
		if (searchTargets.length === 0) return;
		if (event.key === 'ArrowDown') {
			event.preventDefault();
			highlightedIndex = Math.min(highlightedIndex + 1, searchTargets.length - 1);
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			highlightedIndex = Math.max(highlightedIndex - 1, 0);
		}
	}

	// Navigate a hash change (search result, cross-page anchor, deep link) inside
	// the docs scroller rather than letting the window scroll behind the frame.
	$effect(() => {
		const pathname = page.url.pathname;
		const search = page.url.search;
		const hash = page.url.hash;
		void pathname;
		void search;
		if (!hash) return;
		tick().then(() => scrollToHash(hash, 'auto'));
	});

	// Scroll-spy: the active section is the last one whose top has crossed the
	// sticky header line inside #docs-scroller. This stays correct on initial
	// load, hash jumps, short/tall sections and keyboard scrolling.
	$effect(() => {
		const ids = toc.map((section) => section.id);
		void page.url.search;
		const scroller = document.getElementById('docs-scroller');
		if (!scroller) {
			activeId = undefined;
			return;
		}
		let raf = 0;
		const update = () => {
			if (ids.length === 0) {
				activeId = undefined;
				return;
			}
			const maxScroll = scroller.scrollHeight - scroller.clientHeight;
			if (maxScroll > 1 && scroller.scrollTop >= maxScroll - 1) {
				activeId = ids[ids.length - 1];
				return;
			}
			const threshold = scroller.getBoundingClientRect().top + HEADER_OFFSET + 24;
			let current: string | undefined;
			for (const id of ids) {
				const el = document.getElementById(id);
				if (!el) continue;
				if (el.getBoundingClientRect().top <= threshold) current = id;
			}
			activeId = current ?? ids.find((id) => document.getElementById(id));
		};
		const onScroll = () => {
			if (raf) return;
			raf = requestAnimationFrame(() => {
				raf = 0;
				update();
			});
		};
		update();
		scroller.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			if (raf) cancelAnimationFrame(raf);
			scroller.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});
</script>

<svelte:window onclick={onScrollerClick} />

<svelte:head>
	<title>SIDA — Documentation</title>
</svelte:head>

<div class="flex h-dvh flex-col overflow-hidden bg-canvas text-ink">
	<!-- Global header: brand + global search. Its border-b is the thin
	     separator the sidebar meets at the top-left corner. -->
	<header class="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-line-subtle bg-panel px-4 lg:px-6">
		<a
			href="/docs"
			class="flex shrink-0 items-center gap-2 rounded-[var(--sida-radius-xs)] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			aria-label="SIDA documentation home"
		>
			<span class="flex size-9 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent text-accent-contrast">
				<Blocks class="size-4.5" aria-hidden="true" />
			</span>
			<span class="hidden leading-tight sm:block">
				<span class="block text-sm font-semibold tracking-tight">SIDA</span>
				<span class="block text-[11px] text-ink-tertiary">Documentation</span>
			</span>
		</a>

		<SearchField
			class="ml-auto w-full max-w-xs lg:max-w-md"
			placeholder="Search components and sections…"
			label="Search documentation"
			bind:value={query}
			onSearch={onSearchSubmit}
			onkeydown={onSearchKeydown}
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
				<DocsNav
					groups={filteredGroups}
					sections={sectionResults}
					{currentHref}
					searching={!!trimmed}
					{highlightedHref}
					onNavigate={handleNavigate}
				/>
			{:else}
				<p class="px-6 py-8 text-center text-sm text-ink-tertiary">No results match "{trimmed}"</p>
			{/if}
		</aside>

		<!-- Main scrollable content area -->
		<main
			id="docs-scroller"
			class="relative min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]"
		>
			{@render children()}
		</main>

		<!-- On this page (xl+ only) -->
		{#if toc.length > 0}
			<aside class="hidden w-56 shrink-0 border-l border-line-subtle xl:block" aria-label="On this page">
				<div class="sticky top-0 max-h-[calc(100dvh-4rem)] overflow-y-auto p-4">
					<p class="mb-3 text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">On this page</p>
					<nav class="flex flex-col gap-0.5">
						{#each toc as section (section.id)}
							<a
								href="#{section.id}"
								aria-current={activeId === section.id ? 'location' : undefined}
								onclick={(e) => onTocClick(e, section)}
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
			<DocsNav
				groups={filteredGroups}
				sections={sectionResults}
				{currentHref}
				searching={!!trimmed}
				{highlightedHref}
				onNavigate={handleNavigate}
			/>
		{:else}
			<p class="px-6 py-8 text-center text-sm text-ink-tertiary">No results match "{trimmed}"</p>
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
