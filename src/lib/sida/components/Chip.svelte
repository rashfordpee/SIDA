<script lang="ts">
	import { X } from '@lucide/svelte';

	interface Props {
		/** The text inside */
		label: string;
		/** tag = removable label on an item; chip = selectable filter condition */
		variant?: 'tag' | 'chip';
		/** Whether it looks toggled on */
		selected?: boolean;
		/** Visual tone: neutral or accent */
		tone?: 'neutral' | 'accent';
		/** Shows a small remove button */
		removable?: boolean;
		/** fired when a chip is toggled (only relevant for `variant="chip"`) */
		onchange?: (selected: boolean) => void;
		/** fired when a tag is removed (only relevant for `variant="tag"`) */
		onremove?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label,
		variant = 'tag',
		selected = $bindable(false),
		tone = 'neutral',
		removable = true,
		onchange,
		onremove,
		class: klass = ''
	}: Props = $props();

	let removed = $state(false);

	const toneClass = $derived(
		tone === 'accent'
			? 'border-accent-border bg-accent-subtle text-accent-text'
			: 'border-line-default bg-elevated text-ink-secondary'
	);

	const base =
		'inline-flex max-w-full items-center justify-center gap-1 overflow-hidden text-ellipsis whitespace-nowrap rounded-[var(--sida-radius-xs)] border py-1 pl-2 pr-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';
</script>

{#if variant === 'chip'}
	<button
		type="button"
		role="checkbox"
		aria-checked={selected}
		onclick={() => {
			const next = !selected;
			selected = next;
			onchange?.(next);
		}}
		class="{base} {selected ? 'border-accent bg-accent-subtle text-accent-text' : 'border-line-default bg-canvas text-ink-secondary hover:bg-elevated'}"
	>
		{label}
		{#if removable}
			<span aria-hidden="true" class="flex size-3.5 items-center justify-center rounded-full text-current opacity-60">
				<X class="size-3" />
			</span>
		{/if}
	</button>
{:else if !removed}
	<span class="{base} {toneClass} {klass}">
		{label}
		{#if removable}
			<button
				type="button"
				aria-label={`Remove ${label}`}
				onclick={() => {
					removed = true;
					onremove?.();
				}}
				class="flex size-3.5 items-center justify-center rounded-full text-current opacity-60 transition hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(--sida-focus-ring)"
			>
				<X class="size-3" />
			</button>
		{/if}
	</span>
{:else}
	<span class="relative"><span class="sr-only">{label} removed</span></span>
{/if}
