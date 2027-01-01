<script lang="ts">
	interface Option {
		id: string;
		label: string;
		disabled?: boolean;
	}

	interface Props {
		/** The choices: { id, label, disabled? } */
		options: Option[];
		/** currently selected option id (bindable) */
		value: string;
		/** accessible label for the radiogroup */
		label?: string;
		/** fired when the selection changes with the new value */
		onchange?: (value: string) => void;
		/** Overflow behavior: visible (current) or horizontal scroll on narrow screens */
		overflow?: 'visible' | 'scroll';
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		options,
		value = $bindable(),
		label = 'Options',
		onchange,
		overflow = 'visible',
		class: klass = ''
	}: Props = $props();

	let optionRefs = $state<Array<HTMLElement | undefined>>([]);

	const selectable = $derived(options.filter((o) => !o.disabled));

	function select(id: string) {
		value = id;
		onchange?.(id);
	}

	function onKeydown(e: KeyboardEvent) {
		const idx = selectable.findIndex((o) => o.id === value);
		if (idx === -1) return;
		let next: number;
		if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = idx + 1;
		else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = idx - 1;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = selectable.length - 1;
		else return;
		e.preventDefault();
		const clamped = Math.max(0, Math.min(selectable.length - 1, next));
		const target = selectable[clamped];
		select(target.id);
		optionRefs[options.findIndex((o) => o.id === target.id)]?.focus();
	}
</script>

<div
	role="radiogroup"
	aria-label={label}
	tabindex="-1"
	onkeydown={onKeydown}
	class="inline-flex max-w-full items-center rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-0.5 {overflow ===
	'scroll'
		? 'min-w-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
		: ''} {klass}"
>
	{#each options as option, i (option.id)}
		{@const active = option.id === value}
		<button
			type="button"
			role="radio"
			aria-checked={active}
			aria-disabled={option.disabled || undefined}
			tabindex={active ? 0 : -1}
			disabled={option.disabled}
			bind:this={optionRefs[i]}
			onclick={() => select(option.id)}
			class="whitespace-nowrap rounded-[var(--sida-radius-xs)] px-3 py-1.5 text-sm font-medium transition active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) disabled:pointer-events-none disabled:text-ink-disabled {active ? 'bg-accent-subtle text-accent-text' : 'text-ink-tertiary hover:text-ink'}"
		>
			{option.label}
		</button>
	{/each}
</div>
