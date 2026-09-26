<script lang="ts">
	import { fieldSurfaceClass, fieldBorderClass, fieldFloatingLabelClass, fieldLabelTint } from '$lib/sida/foundation/fieldBase';

	interface Props {
		label: string;
		value?: string;
		placeholder?: string;
		rows?: number;
		error?: string;
		helper?: string;
		disabled?: boolean;
		required?: boolean;
		optional?: boolean;
		size?: 'sm' | 'md';
		/** recommended limit: enforced while typing + shown as a live counter */
		maxlength?: number;
		/** show the `n / max` counter (needs `maxlength`) */
		showCount?: boolean;
		/** bindable handle to the inner <textarea> (e.g. to insert at the caret) */
		element?: HTMLTextAreaElement;
		class?: string;
		[key: string]: unknown;
	}

	let {
		label,
		value = $bindable(),
		placeholder = '',
		rows = 3,
		error = '',
		helper = '',
		disabled = false,
		required = false,
		optional = false,
		size = 'md',
		maxlength,
		showCount = false,
		element = $bindable(),
		class: klass = '',
		...rest
	}: Props = $props();

	const fieldId = crypto.randomUUID();

	let focused = $state(false);
	const hasValue = $derived(!!value);
	const floating = $derived(focused || hasValue);
	const heightClass = $derived(size === 'sm' ? 'min-h-20' : 'min-h-24');
	const count = $derived((value ?? '').length);
	const overLimit = $derived(maxlength !== undefined && count > maxlength);
	const describedBy = $derived(
		[error ? `${fieldId}-error` : null, helper ? `${fieldId}-helper` : null, showCount && maxlength ? `${fieldId}-count` : null]
			.filter(Boolean)
			.join(' ') || undefined
	);
</script>

<div class="flex w-full flex-col gap-1.5 {klass}">
	<div class="relative">
		<label
			for={fieldId}
			class="pointer-events-none absolute left-4 z-10 origin-[0] whitespace-nowrap px-1 text-sm leading-none transition-all duration-150 ease-standard {fieldFloatingLabelClass(floating)} {fieldLabelTint(focused)}"
		>
			{label}
			{#if required}<span class="text-danger"> *</span>{:else if optional}<span class="text-ink-disabled"> (optional)</span>{/if}
		</label>
		<textarea
			{...rest}
			id={fieldId}
			bind:this={element}
			bind:value
			{disabled}
			maxlength={maxlength}
			aria-invalid={error || overLimit ? 'true' : undefined}
			aria-describedby={describedBy}
			onfocus={() => (focused = true)}
			onblur={() => (focused = false)}
			class="{fieldSurfaceClass} {fieldBorderClass(error)} resize-y pt-7 pb-3 pl-4 pr-4 {heightClass}"
		></textarea>
	</div>
	{#if error || helper || (showCount && maxlength)}
		<div class="flex items-start justify-between gap-2">
			{#if error}
				<p class="text-xs font-medium text-danger" id="{fieldId}-error">{error}</p>
			{:else if helper}
				<p class="text-xs text-ink-tertiary" id="{fieldId}-helper">{helper}</p>
			{:else}
				<span></span>
			{/if}
			{#if showCount && maxlength}
				<p class="shrink-0 text-xs tabular-nums {overLimit ? 'font-medium text-danger' : 'text-ink-tertiary'}" id="{fieldId}-count">{count} / {maxlength}</p>
			{/if}
		</div>
	{/if}
</div>