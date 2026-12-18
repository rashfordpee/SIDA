<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** The row data */
		items?: Record<string, unknown>[];
		/** stable id for each item (keys the each block and drives selection) */
		getItemId: (item: Record<string, unknown>) => string;
		/** The highlighted row id */
		selectedId?: string | null;
		/** fired with the full item when selected */
		onSelect?: (item: Record<string, unknown>) => void;
		/** full row content (leading visual, label, meta, trailing action) */
		row?: Snippet<[item: Record<string, unknown>, active: boolean]>;
		/** Accessible label for the list region */
		label?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		items = [],
		getItemId,
		selectedId = $bindable(null),
		onSelect,
		row,
		label = 'Options',
		class: klass = ''
	}: Props = $props();

	let itemEls: Array<HTMLElement | undefined> = [];

	function displayText(item: Record<string, unknown>): string {
		return String(item['name'] ?? item['label'] ?? item['id'] ?? '');
	}

	function select(item: Record<string, unknown>) {
		selectedId = getItemId(item);
		onSelect?.(item);
	}

	function onKeydown(e: KeyboardEvent) {
		const idx = items.findIndex((it) => getItemId(it) === selectedId);
		if (idx === -1) return;
		let next = idx;
		if (e.key === 'ArrowDown') next = idx + 1;
		else if (e.key === 'ArrowUp') next = idx - 1;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = items.length - 1;
		else return;
		e.preventDefault();
		next = Math.max(0, Math.min(items.length - 1, next));
		selectedId = getItemId(items[next]);
		itemEls[next]?.focus();
	}
</script>

<div class="w-full overflow-hidden rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas shadow-sm {klass}">
	<ul
		role="listbox"
		aria-label={label}
		tabindex="-1"
		onkeydown={onKeydown}
		class="max-h-96 overflow-y-auto"
	>
		{#each items as item, i (getItemId(item))}
			{@const active = getItemId(item) === selectedId}
			<li role="option" aria-selected={active}>
				<button
					type="button"
					bind:this={itemEls[i]}
					onclick={() => select(item)}
					class="flex w-full items-center gap-3 px-4 py-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring) {active ? 'bg-accent-subtle' : 'hover:bg-elevated'}"
				>
					{#if row}
						{@render row(item, active)}
					{:else}
						<span title={displayText(item)} class="min-w-0 flex-1 truncate text-sm text-ink">{displayText(item)}</span>
					{/if}
				</button>
			</li>
		{/each}
	</ul>
</div>
