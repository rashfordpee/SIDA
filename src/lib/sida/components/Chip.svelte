<script lang="ts">
	import { X } from '@lucide/svelte';

	interface Props {
		/** The text inside */
		label: string;
		/** chip = selectable filter condition (default); tag = removable label on an item */
		variant?: 'tag' | 'chip';
		/** Whether it looks toggled on */
		selected?: boolean;
		/** Visual tone: neutral or accent */
		tone?: 'neutral' | 'accent';
		/** Shows a small remove button */
		removable?: boolean;
		/** fired when a chip is toggled (only relevant for `variant="chip"`) */
		onchange?: (selected: boolean) => void;
		/** fired when the remove control is pressed */
		onremove?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label,
		variant = 'chip',
		selected = $bindable(false),
		tone = 'neutral',
		removable = false,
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
	const selectedClass = $derived(
		selected ? 'border-transparent bg-accent-subtle text-accent-text' : `${toneClass} hover:bg-elevated`
	);

	const base =
		'inline-flex max-w-full items-center justify-center gap-1 overflow-hidden text-ellipsis whitespace-nowrap rounded-[var(--sida-radius-xs)] border py-1 pl-2 pr-1.5 text-xs font-medium transition';

	function toggle() {
		selected = !selected;
		onchange?.(selected);
	}

	function remove() {
		removed = true;
		onremove?.();
	}
</script>

{#if !removed}
	{#if variant === 'chip'}
		<span class="{base} {selectedClass} {klass}">
			<button
				type="button"
				role="checkbox"
				aria-checked={selected}
				onclick={toggle}
				class="inline-flex min-w-0 items-center gap-1 rounded-[var(--sida-radius-xs)] text-current active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<span class="truncate">{label}</span>
			</button>
			{#if removable}
				<button
					type="button"
					aria-label={`Remove ${label}`}
					onclick={remove}
					class="flex size-3.5 shrink-0 items-center justify-center rounded-full text-current opacity-60 transition hover:opacity-100 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(--sida-focus-ring)"
				>
					<X class="size-3" aria-hidden="true" />
				</button>
			{/if}
		</span>
	{:else}
		<span class="{base} {selected ? selectedClass : toneClass} {klass}">
			{label}
			{#if removable}
				<button
					type="button"
					aria-label={`Remove ${label}`}
					onclick={remove}
					class="flex size-3.5 items-center justify-center rounded-full text-current opacity-60 transition hover:opacity-100 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(--sida-focus-ring)"
				>
					<X class="size-3" aria-hidden="true" />
				</button>
			{/if}
		</span>
	{/if}
{:else}
	<span class="relative"><span class="sr-only">{label} removed</span></span>
{/if}
