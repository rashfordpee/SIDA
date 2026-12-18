<script lang="ts">
	import { Check, Minus } from 'lucide-svelte';

	interface Props {
		/** The label beside the box */
		label: string;
		/** Whether it is checked (two-way) */
		checked?: boolean;
		/** render the box in the indeterminate (mixed) state */
		indeterminate?: boolean;
		/** Disables the checkbox */
		disabled?: boolean;
		/** Helper text below the label */
		helper?: string;
		/** How big: small or medium */
		size?: 'sm' | 'md';
		/** Extra classes on the root element. */
		class?: string;
		[key: string]: unknown;
	}

	let {
		label,
		checked = $bindable(),
		indeterminate = false,
		disabled = false,
		helper = '',
		size = 'md',
		class: klass = '',
		...rest
	}: Props = $props();

	let inputEl = $state<HTMLInputElement>();
	$effect(() => {
		if (inputEl) inputEl.indeterminate = indeterminate;
	});

	const checkSize = $derived(size === 'sm' ? 'size-3.5' : 'size-4');
	const boxSize = $derived(size === 'sm' ? 'size-4' : 'size-5');
	const labelSize = $derived(size === 'sm' ? 'text-xs' : 'text-sm');
	const boxTint = $derived(
		indeterminate
			? 'border-accent bg-accent'
			: 'border-line-default bg-panel peer-checked:border-accent peer-checked:bg-accent'
	);
	const mark = $derived(
		indeterminate ? Minus : Check
	);
	const Mark = $derived(mark);
	const markClass = $derived(
		`${checkSize} text-accent-contrast ${indeterminate || checked ? 'opacity-100' : 'opacity-0'}`
	);
</script>

<label class="relative inline-flex cursor-pointer gap-3 {helper ? 'items-start' : 'items-center'} {disabled ? 'cursor-not-allowed opacity-50' : ''} {klass}">
	<input
		{...rest}
		type="checkbox"
		bind:checked
		bind:this={inputEl}
		{disabled}
		class="peer sr-only"
	/>
	<span
		aria-hidden="true"
		class="flex {boxSize} shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] border transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--sida-focus-ring) {boxTint}"
	>
		<Mark aria-hidden="true" class={markClass} />
	</span>
	<span class="flex flex-col">
		<span class="{labelSize} text-ink">{label}</span>
		{#if helper}<span class="text-xs text-ink-tertiary">{helper}</span>{/if}
	</span>
</label>