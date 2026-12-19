<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Check, Minus } from '@lucide/svelte';

	interface Props {
		/** The label beside the box; optional when children supplies rich label content or when aria-label/aria-labelledby names a bare control (e.g. table row selection) */
		label?: string;
		/** Rich label content (links and inline markup); takes precedence over label. Clicks on links/buttons do not toggle the box. */
		children?: Snippet;
		/** Whether it is checked (two-way) */
		checked?: boolean;
		/** render the box in the indeterminate (mixed) state; exposed on the input as indeterminate + aria-checked="mixed" */
		indeterminate?: boolean;
		/** Disables the checkbox */
		disabled?: boolean;
		/** Marks the checkbox as required */
		required?: boolean;
		/** Helper text below the label */
		helper?: string;
		/** Validation error shown below the label and marks the input invalid */
		error?: string;
		/** Runs when the checked state changes */
		onchange?: (checked: boolean) => void;
		/** How big: small or medium */
		size?: 'sm' | 'md';
		/** Extra classes on the root element. */
		class?: string;
		[key: string]: unknown;
	}

	let {
		label = '',
		children,
		checked = $bindable(),
		indeterminate = false,
		disabled = false,
		required = false,
		helper = '',
		error = '',
		onchange,
		size = 'md',
		class: klass = '',
		...rest
	}: Props = $props();

	const fieldId = crypto.randomUUID();
	const describedBy = $derived(
		[error ? `${fieldId}-error` : null, helper && !error ? `${fieldId}-helper` : null]
			.filter(Boolean)
			.join(' ') || undefined
	);

	function handleLabelClick(event: MouseEvent) {
		const target = event.target as Element | null;
		if (target?.closest('a, button, [role="button"], [role="link"], input, select, textarea')) {
			// Let the link/control do its job without also toggling the checkbox.
			event.stopPropagation();
		}
	}

	let inputEl = $state<HTMLInputElement>();
	$effect(() => {
		if (inputEl) inputEl.indeterminate = indeterminate;
	});
	const hasLabelColumn = $derived(!!(children || label || helper || error));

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
		`${checkSize} origin-center text-accent-contrast transition-transform duration-fast ease-out motion-safe:group-hover:scale-[1.08] ${indeterminate || checked ? 'opacity-100' : 'opacity-0'}`
	);
</script>

<label class="group relative inline-flex self-start cursor-pointer {hasLabelColumn ? 'gap-3' : ''} {children || helper || error ? 'items-start' : 'items-center'} {disabled ? 'cursor-not-allowed opacity-50' : ''} {klass}">
	<input
		{...rest}
		id={fieldId}
		type="checkbox"
		bind:checked
		bind:this={inputEl}
		{disabled}
		{required}
		aria-invalid={error ? 'true' : undefined}
		aria-describedby={describedBy}
		aria-checked={indeterminate ? 'mixed' : undefined}
		onchange={(e) => onchange?.((e.target as HTMLInputElement).checked)}
		class="peer sr-only"
	/>
	<span
		aria-hidden="true"
		class="flex {boxSize} shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] border transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--sida-focus-ring) {boxTint}"
	>
		<Mark aria-hidden="true" class={markClass} />
	</span>
	{#if hasLabelColumn}
		<span class="flex min-w-0 flex-col">
			<span class="{labelSize} leading-relaxed text-ink" role="presentation" onclick={handleLabelClick}>
				{#if children}{@render children()}{:else}{label}{/if}
			</span>
			{#if helper && !error}<span class="text-xs text-ink-tertiary" id="{fieldId}-helper">{helper}</span>{/if}
			{#if error}<span class="text-xs font-medium text-danger" id="{fieldId}-error">{error}</span>{/if}
		</span>
	{/if}
</label>