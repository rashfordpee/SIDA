<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** primary identity line */
		name: string;
		/** secondary metadata line (role · org · identifier) */
		meta?: string;
		/** Leading avatar or icon */
		avatar?: Snippet;
		/** Trailing action slot */
		action?: Snippet;
		/** Renders the row as a link when provided */
		href?: string;
		/** Makes the row interactive when href is absent; receives the click event */
		onclick?: (e: MouseEvent) => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let { name, meta = '', avatar, action, href, onclick, class: klass = '' }: Props = $props();

	function handleRowClick(event: MouseEvent) {
		if (!onclick) return;
		const target = event.target as Element | null;
		const interactive = target?.closest(
			'a, button, input, select, textarea, summary, [role="button"], [role="link"], [role="menuitem"], [contenteditable="true"]'
		);
		if (interactive && interactive !== event.currentTarget) return;
		onclick(event);
	}
</script>

{#snippet content()}
	{#if avatar}<div class="shrink-0">{@render avatar()}</div>{/if}
	<div class="min-w-0 flex-1">
		<p class="truncate text-sm font-medium text-ink">{name}</p>
		{#if meta}<p class="truncate text-xs text-ink-tertiary">{meta}</p>{/if}
	</div>
	{#if action}<div class="shrink-0">{@render action()}</div>{/if}
{/snippet}

{#if href}
	<a
		{href}
		onclick={handleRowClick}
		class="flex items-center gap-3 text-left text-inherit no-underline active:bg-state-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {klass}"
	>
		{@render content()}
	</a>
{:else if onclick}
	<button
		type="button"
		onclick={handleRowClick}
		class="m-0 flex cursor-pointer appearance-none items-center gap-3 border-0 bg-transparent p-0 text-left active:bg-state-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {klass}"
	>
		{@render content()}
	</button>
{:else}
	<div class="flex items-center gap-3 {klass}">
		{@render content()}
	</div>
{/if}
