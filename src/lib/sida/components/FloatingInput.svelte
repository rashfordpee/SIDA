<script lang="ts">
	import { Info } from 'lucide-svelte';
	import Tooltip from './Tooltip.svelte';

	interface Props {
		/** The floating label text */
		label: string;
		/** The field value (two-way) */
		value?: string;
		/** How much visual weight it carries */
		emphasis?: 'restrained' | 'strong';
		/** Greyed-out hint shown while the field is empty and unfocused */
		placeholder?: string;
		/** HTML input type (defaults to 'text') */
		type?: string;
		/** Helper text shown below the field when there is no error */
		helper?: string;
		/** Error message (empty means valid) */
		error?: string;
		/** short explainer shown in an Info tooltip above the field; unset = no visual change */
		hint?: string;
		/** Marks the field as required with an asterisk */
		required?: boolean;
		/** Marks the field as optional when not required */
		optional?: boolean;
		/** Disables the field */
		disabled?: boolean;
		/** Short text shown before the value inside the field */
		prefix?: string;
		/** Short text shown after the value inside the field */
		suffix?: string;
		/** recommended limit: enforced while typing + shown as a live counter */
		maxlength?: number;
		/** minimum value for date inputs (e.g. today, as YYYY-MM-DD) */
		min?: string;
		/** show the `n / max` counter (needs `maxlength`) */
		showCount?: boolean;
		/** Extra classes on the root element. */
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
		hint = '',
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
		[error ? `${fieldId}-error` : null, helper ? `${fieldId}-helper` : null, showCount && maxlength ? `${fieldId}-count` : null, hint ? `${fieldId}-hint` : null]
			.filter(Boolean)
			.join(' ') || undefined
	);
	const count = $derived((value ?? '').length);
	const overLimit = $derived(maxlength !== undefined && count > maxlength);
	const padL = $derived(prefix ? 'pl-11' : 'pl-4');
	const padR = $derived(suffix ? 'pr-11' : 'pr-4');
</script>

<div class="flex w-full flex-col gap-1.5 {klass}">
	<div class="relative {hint && !error && !helper && !(showCount && maxlength) ? 'mb-6' : ''}">
		{#if hint && !error && !helper && !(showCount && maxlength)}
			<!-- Layout B: below the field, right-aligned to the container edge,
				outside the label. Touch reveal waits on toggletip (OVL-04
				promotion) — the trigger hides on coarse pointers (no-hover)
				so no dead affordance ships. Reveal is icon-bound only: the
				Tooltip group wraps button + card, so field hover/focus never
				shows it; screen readers get the hint via describedby. -->
			<span class="absolute right-0 top-full mt-1 no-hover:hidden">
				<Tooltip content={hint} direction="top" placement="right" tooltipId="{fieldId}-hint">
					<button
						type="button"
						aria-label="More information"
						class="-m-4 flex shrink-0 items-center justify-center p-4 text-ink-tertiary transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring)"
					>
						<Info class={floating ? 'size-3' : 'size-3.5'} aria-hidden="true" />
					</button>
				</Tooltip>
			</span>
		{/if}
		<label
			for={fieldId}
			class="pointer-events-none absolute left-4 z-10 origin-[0] whitespace-nowrap px-1 text-sm leading-none transition-all duration-150 ease-standard {floating
				? 'top-0 -translate-y-1/2 scale-[0.78] bg-[var(--field-surface,var(--sida-surface-canvas))]'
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
		<div class="flex {hint ? 'items-center' : 'items-start'} justify-between gap-2">
			{#if error}
				<p class="text-xs font-medium text-danger" id="{fieldId}-error">{error}</p>
			{:else if helper}
				<p class="text-xs text-ink-tertiary" id="{fieldId}-helper">{helper}</p>
			{:else}
				<span></span>
			{/if}
			{#if showCount && maxlength || hint}
				<span class="flex shrink-0 items-center gap-2">
					{#if showCount && maxlength}
						<p class="shrink-0 text-xs tabular-nums {overLimit ? 'font-medium text-danger' : 'text-ink-tertiary'}" id="{fieldId}-count">{count} / {maxlength}</p>
					{/if}
					{#if hint}
						<span class="shrink-0 no-hover:hidden">
							<Tooltip content={hint} direction="top" placement="right" tooltipId="{fieldId}-hint">
								<button
									type="button"
									aria-label="More information"
									class="-m-4 flex shrink-0 items-center justify-center p-4 text-ink-tertiary transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring)"
								>
									<Info class="size-3" aria-hidden="true" />
								</button>
							</Tooltip>
						</span>
					{/if}
				</span>
			{/if}
		</div>
	{/if}
</div>
