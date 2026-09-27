<script lang="ts">
	interface Props {
		label: string;
		value?: string;
		emphasis?: 'restrained' | 'strong';
		placeholder?: string;
		type?: string;
		helper?: string;
		error?: string;
		required?: boolean;
		optional?: boolean;
		disabled?: boolean;
		prefix?: string;
		suffix?: string;
		/** recommended limit: enforced while typing + shown as a live counter */
		maxlength?: number;
		/** minimum value for date inputs (e.g. today, as YYYY-MM-DD) */
		min?: string;
		/** show the `n / max` counter (needs `maxlength`) */
		showCount?: boolean;
		class?: string;
	}

	let {
		label,
		value = $bindable(''),
		emphasis = 'restrained',
		placeholder = '',
		type = 'text',
		helper = '',
		error = '',
		required = false,
		optional = false,
		disabled = false,
		prefix = '',
		suffix = '',
		maxlength,
		min,
		showCount = false,
		class: klass = ''
	}: Props = $props();

	const fieldId = crypto.randomUUID();

	let focused = $state(false);

	const hasValue = $derived(!!value);
	const floating = $derived(focused || hasValue);
	// Number/date fields keep a format hint ("0.00", "MM/DD/YY") as the idle
	// placeholder; the floating label hides until focus/value instead of
	// colliding with the hint. Mirrors the LabField formatHint behaviour.
	const formatHint = $derived(type === 'number' || type === 'date');
	const shownPlaceholder = $derived(formatHint ? placeholder : '');

	const labelTint = $derived(
		focused ? 'text-accent' : emphasis === 'strong' && floating ? 'text-accent' : 'text-ink-tertiary'
	);

	const describedBy = $derived(
		[error ? `${fieldId}-error` : null, helper ? `${fieldId}-helper` : null, showCount && maxlength ? `${fieldId}-count` : null]
			.filter(Boolean)
			.join(' ') || undefined
	);
	const count = $derived((value ?? '').length);
	const overLimit = $derived(maxlength !== undefined && count > maxlength);
	const padL = $derived(prefix ? 'pl-11' : 'pl-4');
	const padR = $derived(suffix ? 'pr-11' : 'pr-4');
</script>

<div class="flex w-full flex-col gap-1.5 {klass}">
	<div class="relative">
		<label
			for={fieldId}
			class="pointer-events-none absolute left-4 z-10 origin-[0] whitespace-nowrap px-1 text-sm leading-none transition-all duration-150 ease-standard {floating
				? 'top-0 -translate-y-1/2 scale-[0.78] bg-canvas'
				: formatHint
					? 'top-0 -translate-y-1/2 scale-[0.78] opacity-0'
					: 'top-1/2 -translate-y-1/2 scale-100'} {labelTint}"
		>
			{label}
			{#if required}<span class="text-danger"> *</span>{:else if optional}<span class="text-ink-disabled"> (optional)</span>{/if}
		</label>

		{#if prefix}
			<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-medium text-ink-tertiary">{prefix}</span>
		{/if}

		<input
			id={fieldId}
			type={type}
			bind:value
			placeholder={shownPlaceholder}
			{disabled}
			maxlength={maxlength}
			min={min}
			aria-invalid={error || overLimit ? 'true' : undefined}
			aria-describedby={describedBy}
			onfocus={() => (focused = true)}
			onblur={() => (focused = false)}
			class="h-14 w-full rounded-[var(--sida-radius-xs)] border bg-canvas text-[16px] text-ink transition duration-150 ease-standard placeholder:text-ink-tertiary hover:border-line-strong focus:outline-none disabled:pointer-events-none disabled:opacity-50 {padL} {padR} {error
				? 'border-danger'
				: focused
					? 'border-accent'
					: 'border-line-default'}"
		/>

		{#if suffix}
			<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-ink-tertiary">{suffix}</span>
		{/if}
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
