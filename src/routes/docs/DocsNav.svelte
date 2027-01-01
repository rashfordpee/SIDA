<script lang="ts">
	import { untrack } from 'svelte';
	import { BookOpen, Bot, Compass, LayoutDashboard } from '@lucide/svelte';
	import NavItem from '$lib/sida/components/NavItem.svelte';
	import type { Category, ComponentDoc } from '$docs/componentRegistry';

	export interface DocsComponentLink extends ComponentDoc {
		href?: string;
	}

	export interface DocsGroup {
		category: Category;
		components: DocsComponentLink[];
	}

	export interface DocsSectionResult {
		href: string;
		label: string;
		page: string;
	}

	interface Props {
		groups: DocsGroup[];
		/** Section hits from the top-bar search (empty when not searching). */
		sections?: DocsSectionResult[];
		/** Absolute href of the currently active route (e.g. "/docs/components/Button") */
		currentHref: string;
		/** True while the top-bar search query is active. */
		searching?: boolean;
		/** Href of the currently highlighted search result. */
		highlightedHref?: string;
		/** Called after navigation (e.g. to close the mobile drawer / clear search) */
		onNavigate?: () => void;
		class?: string;
	}

	let {
		groups,
		sections = [],
		currentHref,
		searching = false,
		highlightedHref,
		onNavigate,
		class: klass = ''
	}: Props = $props();

	const overviewHref = '/docs';
	const principlesHref = '/docs/principles';
	const shellsHref = '/docs/shells';
	const buildingWithAiHref = '/docs/building-with-ai';

	function componentHref(comp: DocsComponentLink): string {
		return comp.href ?? `/docs/components/${comp.id}`;
	}

	function findActiveCategory(): string | undefined {
		return groups.find((group) =>
			group.components.some((comp) => componentHref(comp) === currentHref)
		)?.category.id;
	}

	let lastActiveCategory = findActiveCategory() ?? '';
	let expandedMap = $state<Record<string, boolean>>(
		untrack(() =>
			Object.fromEntries(
				groups.map((group) => [group.category.id, group.category.id === lastActiveCategory])
			)
		)
	);
	const activeCategoryId = $derived(findActiveCategory());

	// Navigating to a new category opens it; categories the user opened stay open.
	$effect(() => {
		if (activeCategoryId && activeCategoryId !== lastActiveCategory) {
			expandedMap[activeCategoryId] = true;
			lastActiveCategory = activeCategoryId;
		}
	});

	// While filtering, matching categories open so every hit is visible.
	$effect(() => {
		if (!searching) return;
		for (const group of groups) expandedMap[group.category.id] = true;
	});

	const highlightClass = (href: string) =>
		highlightedHref === href ? 'ring-1 ring-inset ring-accent-border' : '';
</script>

{#snippet overviewIcon()}
	<BookOpen class="size-4" aria-hidden="true" />
{/snippet}

{#snippet principlesIcon()}
	<Compass class="size-4" aria-hidden="true" />
{/snippet}

{#snippet shellsIcon()}
	<LayoutDashboard class="size-4" aria-hidden="true" />
{/snippet}

{#snippet buildingWithAiIcon()}
	<Bot class="size-4" aria-hidden="true" />
{/snippet}

<nav class="flex flex-col gap-4 p-3 {klass}" aria-label="Documentation">
	<div class="flex flex-col gap-0.5">
		<NavItem
			label="Overview"
			icon={overviewIcon}
			href={overviewHref}
			active={currentHref === overviewHref}
			class={highlightClass(overviewHref)}
			onclick={onNavigate}
		/>
		<NavItem
			label="Design Principles"
			icon={principlesIcon}
			href={principlesHref}
			active={currentHref === principlesHref}
			class={highlightClass(principlesHref)}
			onclick={onNavigate}
		/>
		<NavItem
			label="Shells"
			icon={shellsIcon}
			href={shellsHref}
			active={currentHref === shellsHref}
			class={highlightClass(shellsHref)}
			onclick={onNavigate}
		/>
		<NavItem
			label="Building with AI"
			icon={buildingWithAiIcon}
			href={buildingWithAiHref}
			active={currentHref === buildingWithAiHref}
			class={highlightClass(buildingWithAiHref)}
			onclick={onNavigate}
		/>
	</div>

	{#if sections.length > 0}
		<div class="flex flex-col gap-0.5">
			<p class="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
				Sections
			</p>
			{#each sections as section (section.href)}
				<NavItem
					label={`${section.label} · ${section.page}`}
					href={section.href}
					active={currentHref === section.href}
					class={highlightClass(section.href)}
					onclick={onNavigate}
				/>
			{/each}
		</div>
	{/if}

	<div class="flex flex-col gap-0.5">
		{#each groups as group (group.category.id)}
			{#if group.components.length > 0}
				<NavItem
					label={group.category.label}
					bind:expanded={expandedMap[group.category.id]}
				>
					{#snippet children()}
						{#each group.components as comp (comp.id)}
							{@const href = componentHref(comp)}
							<NavItem
								label={comp.name}
								href={href}
								active={currentHref === href}
								badge={comp.status === 'beta' ? 'Beta' : ''}
								class={highlightClass(href)}
								onclick={onNavigate}
							/>
						{/each}
					{/snippet}
				</NavItem>
			{/if}
		{/each}
	</div>
</nav>
