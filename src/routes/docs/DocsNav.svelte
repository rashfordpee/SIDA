<script lang="ts">
	import { goto } from '$app/navigation';
	import { Blocks, BookOpen, Bot, Compass, LayoutDashboard, Rocket } from '@lucide/svelte';
	import NavItem from '$lib/sida/components/NavItem.svelte';
	import type { Category, ComponentDoc } from '$docs/componentRegistry';

	export interface DocsGroup {
		category: Category;
		components: ComponentDoc[];
	}

	interface Props {
		groups: DocsGroup[];
		/** absolute href of the currently active route (e.g. "/docs/components/Button") */
		currentHref: string;
		/** called after navigation (e.g. to close the mobile drawer) */
		onNavigate?: () => void;
		class?: string;
	}

	let { groups, currentHref, onNavigate, class: klass = '' }: Props = $props();

	const gettingStartedHref = '/docs/getting-started';
	const overviewHref = '/docs';
	const componentsHref = '/docs/components';
	const principlesHref = '/docs/principles';
	const shellsHref = '/docs/shells';
	const buildingWithAiHref = '/docs/building-with-ai';

	function go(href: string) {
		goto(href);
		onNavigate?.();
	}
</script>

{#snippet gettingStartedIcon()}
	<Rocket class="size-4" aria-hidden="true" />
{/snippet}

{#snippet overviewIcon()}
	<BookOpen class="size-4" aria-hidden="true" />
{/snippet}

{#snippet componentsIcon()}
	<Blocks class="size-4" aria-hidden="true" />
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
			label="Getting started"
			icon={gettingStartedIcon}
			active={currentHref === gettingStartedHref}
			onclick={() => go(gettingStartedHref)}
		/>
		<NavItem
			label="Overview"
			icon={overviewIcon}
			active={currentHref === overviewHref}
			onclick={() => go(overviewHref)}
		/>
		<NavItem
			label="Design Principles"
			icon={principlesIcon}
			active={currentHref === principlesHref}
			onclick={() => go(principlesHref)}
		/>
		<NavItem
			label="Shells"
			icon={shellsIcon}
			active={currentHref === shellsHref}
			onclick={() => go(shellsHref)}
		/>
		<NavItem
			label="Components"
			icon={componentsIcon}
			active={currentHref === componentsHref}
			onclick={() => go(componentsHref)}
		/>
		<NavItem
			label="Building with AI"
			icon={buildingWithAiIcon}
			active={currentHref === buildingWithAiHref}
			onclick={() => go(buildingWithAiHref)}
		/>
	</div>

	{#each groups as group (group.category.id)}
		{#if group.components.length > 0}
			<div class="flex flex-col gap-0.5">
				<p class="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
					{group.category.label}
				</p>
				{#each group.components as comp (comp.id)}
					{@const href = `/docs/components/${comp.id}`}
					<NavItem
						label={comp.name}
						active={currentHref === href}
						onclick={() => go(href)}
					/>
				{/each}
			</div>
		{/if}
	{/each}
</nav>