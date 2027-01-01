<script lang="ts">
	export interface TabItem {
		id: string;
		label: string;
		disabled?: boolean;
	}

	interface Props {
		/** The tabs: { id, label, disabled? } */
		items: TabItem[];
		/** active tab id (bindable) */
		value?: string;
		/** visual variant — today only the flat underline treatment exists */
		variant?: 'underline';
		/** accessible name for the tab row (aria-label on the tablist) */
		label?: string;
		/** id prefix so tab/panel ids stay unique per page */
		idPrefix?: string;
		/** active tab indicator style */
		activeIndicator?: 'underline' | 'background';
		/** density — standard spacing or a tighter compact treatment */
		density?: 'standard' | 'compact';
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		items,
		value = $bindable(),
		variant = 'underline',
		label = 'Sections',
		idPrefix = 'sida-tabs',
		activeIndicator = 'underline',
		density = 'standard',
		class: klass = ''
	}: Props = $props();

	let tabRefs: Array<HTMLElement | undefined> = [];

	const selectable = $derived(items.filter((t) => !t.disabled));

	const activeClass = $derived(
		activeIndicator === 'background'
			? 'bg-accent-subtle font-semibold text-accent-text'
			: 'font-semibold text-ink'
	);

	const tabClass = $derived(density === 'compact' ? 'px-2.5 py-2 text-[13px]' : 'px-3 py-2.5 text-sm');

	function select(id: string) {
		value = id;
	}

	// Roving tabindex + arrow-key navigation (standard tabs keyboard pattern).
	function onKeydown(event: KeyboardEvent) {
		const idx = selectable.findIndex((t) => t.id === value);
		if (idx === -1) return;
		let next: number;
		if (event.key === 'ArrowRight') next = idx + 1;
		else if (event.key === 'ArrowLeft') next = idx - 1;
		else if (event.key === 'Home') next = 0;
		else if (event.key === 'End') next = selectable.length - 1;
		else return;
		event.preventDefault();
		const clamped = Math.max(0, Math.min(selectable.length - 1, next));
		const target = selectable[clamped];
		select(target.id);
		tabRefs[items.findIndex((t) => t.id === target.id)]?.focus();
	}
</script>

<!--
	Shared SIDA Tabs primitive. The approved secondary-navigation treatment for
	destinations that are peer sub-sections of the SAME page/context: a flat
	underline bar that sits directly on the page surface. No pills, no filled
	active backgrounds, no per-tab cards.

	Anatomy: the outer element owns the subtle full-width bottom divider; the
	inner scroll row carries the tabs so a narrow viewport can scroll the row
	itself without moving the divider. Only the active tab draws the stronger
	accent underline as an absolute span at the bottom edge (2px standard,
	1.5px compact).
	Inactive tabs stay quiet; hover is a restrained text emphasis only;
	focus-visible uses the standard SIDA ring. The tab row's own scrollbar is
	hidden — accessible scrolling remains via touch, trackpad and the
	arrow-key navigation.
-->
<div
	role="tablist"
	aria-label={label}
	tabindex="-1"
	data-tabs
	onkeydown={onKeydown}
	class="border-b border-line-subtle {klass}"
>
	<div
		class="flex items-center gap-1 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
	>
		{#each items as item, i (item.id)}
			{@const active = item.id === value}
			<button
				type="button"
				role="tab"
				id="{idPrefix}-tab-{item.id}"
				aria-selected={active}
				aria-controls={active ? `${idPrefix}-panel-${item.id}` : undefined}
				tabindex={active ? 0 : -1}
				disabled={item.disabled}
				bind:this={tabRefs[i]}
				onclick={() => select(item.id)}
				class="relative flex shrink-0 items-center font-medium transition duration-base ease-standard active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) disabled:pointer-events-none disabled:text-ink-disabled {tabClass} {active ? activeClass : 'text-ink-tertiary hover:text-ink'}"
			>
				<span class="whitespace-nowrap">{item.label}</span>
				{#if active && activeIndicator === 'underline'}
					<span
						aria-hidden="true"
						class="pointer-events-none absolute inset-x-0 bottom-0 {density === 'compact' ? 'h-[1.5px]' : 'h-[2px]'} bg-(--sida-product-accent-text)"
					></span>
				{/if}
			</button>
		{/each}
	</div>
</div>