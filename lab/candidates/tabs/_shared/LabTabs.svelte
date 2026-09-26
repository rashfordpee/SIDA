<script lang="ts">
	export interface LabTabItem {
		id: string;
		label: string;
		disabled?: boolean;
	}

	type TabTreatment = 'flat' | 'compact' | 'contained';

	interface Props {
		items: LabTabItem[];
		value?: string;
		treatment?: TabTreatment;
		label?: string;
		idPrefix?: string;
		class?: string;
	}

	let {
		items,
		value = $bindable(),
		treatment = 'flat',
		label = 'Sections',
		idPrefix = 'lab-tabs',
		class: klass = ''
	}: Props = $props();

	let tabRefs: Array<HTMLElement | undefined> = [];

	const selectable = $derived(items.filter((t) => !t.disabled));

	function select(id: string) {
		value = id;
	}

	function onKeydown(e: KeyboardEvent) {
		const idx = selectable.findIndex((t) => t.id === value);
		if (idx === -1) return;
		let next: number;
		if (e.key === 'ArrowRight') next = idx + 1;
		else if (e.key === 'ArrowLeft') next = idx - 1;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = selectable.length - 1;
		else return;
		e.preventDefault();
		const clamped = Math.max(0, Math.min(selectable.length - 1, next));
		const target = selectable[clamped];
		select(target.id);
		tabRefs[items.findIndex((t) => t.id === target.id)]?.focus();
	}

	const underlineActive = $derived(
		treatment === 'compact'
			? 'shadow-[inset_0_-1.5px_0_0_var(--sida-product-accent-text)]'
			: 'shadow-[inset_0_-2px_0_0_var(--sida-product-accent-text)]'
	);

	const tabClass = $derived(
		treatment === 'contained'
			? 'rounded-[4px] px-3 py-2 text-sm font-medium transition'
			: treatment === 'compact'
				? 'px-2.5 py-2 text-[13px] font-medium transition'
				: 'px-3 py-2.5 text-sm font-medium transition'
	);

	const activeClass = $derived(
		treatment === 'contained'
			? 'border border-line-subtle bg-canvas text-ink shadow-sm'
			: `${underlineActive} font-semibold text-ink`
	);

	const idleClass = $derived(
		treatment === 'contained' ? 'text-ink-tertiary hover:text-ink' : 'text-ink-tertiary hover:text-ink'
	);
</script>

{#if treatment === 'contained'}
	<div
		role="tablist"
		aria-label={label}
		tabindex="-1"
		onkeydown={onKeydown}
		class="inline-flex max-w-full items-center gap-1 rounded-[4px] bg-panel p-1 {klass}"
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
				class="whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) disabled:pointer-events-none disabled:text-ink-disabled {tabClass} {active ? activeClass : idleClass}"
			>
				{item.label}
			</button>
		{/each}
	</div>
{:else}
	<div
		role="tablist"
		aria-label={label}
		tabindex="-1"
		data-tabs
		onkeydown={onKeydown}
		class="border-b border-line-subtle {klass}"
	>
		<div class="flex items-center gap-1 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
					class="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) disabled:pointer-events-none disabled:text-ink-disabled {tabClass} {active ? activeClass : idleClass}"
				>
					<span class="whitespace-nowrap">{item.label}</span>
				</button>
			{/each}
		</div>
	</div>
{/if}