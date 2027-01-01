<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Inbox, SearchX } from '@lucide/svelte';

	type EmptyVariant = 'standard' | 'compact' | 'search';

	interface Props {
		/** The heading */
		title?: string;
		/** The explanation */
		description?: string;
		/** Custom icon (a sensible default otherwise) */
		icon?: Snippet;
		/** Custom action (overrides the button below) */
		action?: Snippet;
		/** Icon container tone: accent or neutral */
		iconTone?: 'accent' | 'neutral';
		/** Which layout: standard, compact, or search */
		variant?: EmptyVariant;
		/** the query that produced no results (variant="search") */
		query?: string;
		/** text label for the compact/search action button */
		actionLabel?: string;
		/** fired when the compact/search action button is clicked */
		onAction?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		title = '',
		description = '',
		icon,
		action,
		iconTone = 'accent',
		variant = 'standard',
		query = '',
		actionLabel = '',
		onAction,
		class: klass = ''
	}: Props = $props();

	const iconContainerClass = $derived(
		iconTone === 'accent' ? 'bg-accent-subtle text-accent-text' : 'bg-elevated text-ink-tertiary'
	);

	const heading = $derived(variant === 'search' && query ? `No results for “${query}”` : title);
</script>

{#if variant === 'compact'}
	<div class="flex w-full items-center justify-between gap-3 rounded-[var(--sida-radius-xs)] border border-dashed border-line-default bg-panel px-4 py-3 {klass}">
		<div class="flex min-w-0 items-center gap-3">
			<span aria-hidden="true" class="flex size-8 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] bg-elevated text-ink-tertiary">
				<Inbox class="size-4" />
			</span>
			<p class="min-w-0 truncate text-sm text-ink-secondary">
				{title}
				{#if description}<span class="text-ink-tertiary"> — {description}</span>{/if}
			</p>
		</div>
		{#if actionLabel && onAction}
			<button
				type="button"
				onclick={onAction}
				class="shrink-0 text-sm font-semibold text-accent-text transition hover:text-accent active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{actionLabel}
			</button>
		{/if}
	</div>
{:else if variant === 'search'}
	<div class="flex w-full flex-col items-center justify-center gap-3 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel px-6 py-10 text-center {klass}">
		<span aria-hidden="true" class="flex size-10 items-center justify-center rounded-[var(--sida-radius-xs)] bg-elevated text-ink-tertiary">
			<SearchX class="size-4" />
		</span>
		<h3 class="text-sm font-semibold text-ink">{heading}</h3>
		<p class="max-w-xs text-sm leading-relaxed text-ink-tertiary">{description}</p>
		{#if actionLabel && onAction}
			<button
				type="button"
				onclick={onAction}
				class="mt-1 inline-flex min-h-9 items-center rounded-[var(--sida-radius-xs)] px-3 text-sm font-semibold text-accent-text transition hover:bg-accent-subtle active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{actionLabel}
			</button>
		{/if}
	</div>
{:else}
	<div class="flex w-full flex-col items-center justify-center gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-canvas px-6 py-12 text-center {klass}">
		{#if icon}
			<div class="flex size-14 items-center justify-center rounded-full {iconContainerClass}">
				{@render icon()}
			</div>
		{/if}
		<h3 class="text-base font-semibold text-ink">{title}</h3>
		{#if description}<p class="max-w-xs text-sm text-ink-tertiary">{description}</p>{/if}
		{#if action}<div class="mt-2">{@render action()}</div>{/if}
	</div>
{/if}
