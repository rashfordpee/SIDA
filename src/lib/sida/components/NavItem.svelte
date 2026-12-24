<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ChevronRight } from '@lucide/svelte';
	import Pill from './Pill.svelte';

	interface Props {
		/** The row label */
		label: string;
		/** Icon before the label */
		icon?: Snippet;
		/** Whether it looks like the current page */
		active?: boolean;
		/** Disables the row */
		disabled?: boolean;
		/** Count or label chip on the row */
		badge?: string;
		/** Icon-only mode for narrow rails */
		collapsed?: boolean;
		/** Child navigation rows, usually NavItems. Present makes this row an expandable group; prefer a single nested level. */
		children?: Snippet;
		/** Whether the child list is expanded (two-way). Ignored when collapsed or when children is absent. */
		expanded?: boolean;
		/** Runs when tapped */
		onclick?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label,
		icon,
		active = false,
		disabled = false,
		badge = '',
		collapsed = false,
		children,
		expanded = $bindable(false),
		onclick,
		class: klass = ''
	}: Props = $props();

	const childListId = `sida-navitem-${crypto.randomUUID()}`;
	const expandable = $derived(!!children && !collapsed);

	function handleClick() {
		if (expandable) expanded = !expanded;
		onclick?.();
	}
</script>

{#snippet navRow(extraClass: string)}
	<button
		type="button"
		onclick={handleClick}
		disabled={disabled}
		aria-label={collapsed ? label : undefined}
		aria-expanded={expandable ? expanded : undefined}
		aria-controls={expandable ? childListId : undefined}
		aria-current={active ? 'page' : undefined}
		class="group relative flex h-11 w-full items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 text-sm transition {
			disabled ? 'pointer-events-none opacity-40' :
			active ? 'bg-accent-subtle text-accent-text font-semibold' :
			'text-ink-secondary hover:bg-elevated hover:text-ink'
		} {collapsed ? 'justify-center px-0' : ''} {extraClass}"
	>
		{#if icon}
			<span aria-hidden="true" class="inline-flex shrink-0 items-center {active ? 'text-accent-text' : 'text-ink-secondary'}">
				{@render icon()}
			</span>
		{/if}
		{#if !collapsed}
			<span class="truncate">{label}</span>
			{#if expandable}
				<span class="ml-auto flex shrink-0 items-center gap-2">
					{#if badge}
						<Pill tone="accent" size="md" weight="semibold">{badge}</Pill>
					{/if}
					<ChevronRight
						class="size-4 shrink-0 text-ink-tertiary motion-safe:transition-transform motion-safe:duration-fast motion-safe:ease-standard motion-reduce:transition-none {expanded ? 'rotate-90' : ''}"
						aria-hidden="true"
					/>
				</span>
			{:else if badge}
				<Pill tone="accent" size="md" weight="semibold" class="ml-auto">{badge}</Pill>
			{/if}
		{/if}
	</button>
{/snippet}

{#if children && !collapsed}
	<div class="flex w-full flex-col {klass}">
		{@render navRow('')}
		<div id={childListId} class="{expanded ? 'flex' : 'hidden'} mt-1 flex-col gap-1 pl-4">
			{@render children()}
		</div>
	</div>
{:else}
	{@render navRow(klass)}
{/if}
