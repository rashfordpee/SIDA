<script lang="ts">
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
		/** absolute href of the currently active route (e.g. "/docs/components/Button") */
		currentHref: string;
		/** called after navigation (e.g. to close the mobile drawer / clear search) */
		onNavigate?: () => void;
		class?: string;
	}

	let {
		groups,
		sections = [],
		currentHref,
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
			onclick={onNavigate}
		/>
		<NavItem
			label="Design Principles"
			icon={principlesIcon}
			href={principlesHref}
			active={currentHref === principlesHref}
			onclick={onNavigate}
		/>
		<NavItem
			label="Shells"
			icon={shellsIcon}
			href={shellsHref}
			active={currentHref === shellsHref}
			onclick={onNavigate}
		/>
		<NavItem
			label="Building with AI"
			icon={buildingWithAiIcon}
			href={buildingWithAiHref}
			active={currentHref === buildingWithAiHref}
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
					onclick={onNavigate}
				/>
			{/each}
		</div>
	{/if}

	<div class="flex flex-col gap-0.5">
		{#each groups as group (group.category.id)}
			{#if group.components.length > 0}
				<div class="flex flex-col gap-0.5">
					<p class="mb-1 mt-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
						{group.category.label}
					</p>
					{#each group.components as comp (comp.id)}
						{@const href = componentHref(comp)}
						<NavItem
							label={comp.name}
							href={href}
							active={currentHref === href}
							onclick={onNavigate}
						/>
					{/each}
				</div>
			{/if}
		{/each}
	</div>
</nav>
