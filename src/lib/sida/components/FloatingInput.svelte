<script lang="ts">
	import type { FullAutoFill } from 'svelte/elements';
	import { Info } from '@lucide/svelte';
	import {
		fieldFloatingLabelClass,
		fieldLegendClass,
		fieldLegendTextClass,
		fieldOverlayClass,
		fieldSurfaceClass
	} from '$lib/sida/foundation/fieldBase';
	import Tooltip from './Tooltip.svelte';

	interface Props {
		/** The floating label text */
		label: string;
		/** The field value (two-way). Widened to string | number | null; string consumers are unchanged. */
		value?: string | number | null;
		/** Treat the value as a number: uses a number input and stores numbers, with empty input as null (never 0) */
		numeric?: boolean;
		/** How much visual weight it carries */
		emphasis?: 'restrained' | 'strong';
		/** Greyed-out hint shown while the field is empty and unfocused */
		placeholder?: string;
		/** HTML input type (defaults to 'text'; numeric mode forces 'number') */
		type?: string;
		/** HTML step attribute for number and date inputs */
		step?: string;
		/** HTML autocomplete hint for the inner input */
		autocomplete?: string;
		/** HTML name attribute for the inner input */
		name?: string;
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
		[key: string]: unknown;
	}

	let {
		label,
		value = $bindable(''),
		numeric = false,
		emphasis = 'restrained',
		placeholder = '',
		type = 'text',
		step,
		autocomplete,
		name,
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
		class: klass = '',
		...rest
	}: Props = $props();

	const handledHandlers = new Set(['oninput', 'onfocus', 'onblur']);
	const forwardedRest = $derived(
		Object.fromEntries(Object.entries(rest).filter(([key]) => !handledHandlers.has(key)))
	);

	function forwardNativeHandler(name: 'oninput' | 'onfocus' | 'onblur', event: Event) {
		const handler = (rest as Record<string, unknown>)[name];
		if (typeof handler === 'function') (handler as (event: Event) => void)(event);
	}

	const fieldId = crypto.randomUUID();

	let focused = $state(false);

	// Numeric mode mirrors the raw text while editing, while the public value
	// stays numeric (empty -> null, never 0). External value changes resync.
	let text = $state(value === null || value === undefined ? '' : String(value));
	let lastValue = value;
	$effect(() => {
		if (!numeric) return;
		if (value !== lastValue) {
			text = value === null || value === undefined ? '' : String(value);
			lastValue = value;
		}
	});

	const inputType = $derived(numeric ? 'number' : type);
	const hasValue = $derived(value !== null && value !== undefined && String(value) !== '');
	const floating = $derived(focused || hasValue);
	// Number/date fields keep a format hint ("0.00", "MM/DD/YY") as the idle
	// placeholder; the floating label hides until focus/value instead of
	// colliding with the hint. Mirrors the LabField formatHint behaviour.
	const formatHint = $derived(inputType === 'number' || inputType === 'date');
	const shownPlaceholder = $derived(formatHint ? placeholder : '');
	const inputValue = $derived(numeric ? text : value === null || value === undefined ? '' : String(value));

	function handleInput(event: Event) {
		const raw = (event.currentTarget as HTMLInputElement).value;
		if (!numeric) {
			value = raw;
			return;
		}
		text = raw;
		const trimmed = raw.trim();
		const parsed = trimmed === '' ? null : Number(trimmed);
		const coerced = parsed !== null && Number.isFinite(parsed) ? parsed : null;
		value = coerced;
		lastValue = coerced;
	}

	const labelTint = $derived(
		focused ? 'text-accent' : emphasis === 'strong' && floating ? 'text-accent' : 'text-ink-tertiary'
	);

	const describedBy = $derived(
		[error ? `${fieldId}-error` : null, helper ? `${fieldId}-helper` : null, showCount && maxlength ? `${fieldId}-count` : null, hint ? `${fieldId}-hint` : null]
			.filter(Boolean)
			.join(' ') || undefined
	);
	const count = $derived(String(value ?? '').length);
	const overLimit = $derived(maxlength !== undefined && count > maxlength);
	const padL = $derived(prefix ? 'pl-11' : 'pl-4');
	const padR = $derived(suffix ? 'pr-11' : 'pr-4');
</script>

<div class="flex w-full flex-col gap-1.5 {klass}">
	<div class="relative group {hint && !error && !helper && !(showCount && maxlength) ? 'mb-6' : ''}">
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
						class="-m-4 flex shrink-0 items-center justify-center p-4 text-ink-tertiary transition hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring)"
					>
						<Info class={floating ? 'size-3' : 'size-3.5'} aria-hidden="true" />
					</button>
				</Tooltip>
			</span>
		{/if}
		<label
			for={fieldId}
			class="pointer-events-none absolute left-4 z-10 origin-left whitespace-nowrap px-1 text-sm leading-none transition-[top,transform,color] duration-fast ease-standard {floating
				? fieldFloatingLabelClass(true)
				: formatHint
					? `${fieldFloatingLabelClass(true)} opacity-0`
					: fieldFloatingLabelClass(false)} {labelTint}"
		>
			{label}
			{#if required}<span class="text-danger"> *</span>{:else if optional}<span class="text-ink-disabled"> (optional)</span>{/if}
		</label>

		{#if prefix}
			<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-medium text-ink-tertiary">{prefix}</span>
		{/if}

		<input
			{...forwardedRest}
			id={fieldId}
			type={inputType}
			value={inputValue}
			placeholder={shownPlaceholder}
			{disabled}
			{step}
			autocomplete={autocomplete as FullAutoFill | undefined}
			{name}
			maxlength={maxlength}
			min={min}
			aria-invalid={error || overLimit ? 'true' : undefined}
			aria-describedby={describedBy}
			oninput={(event) => {
				handleInput(event);
				forwardNativeHandler('oninput', event);
			}}
			onfocus={(event) => {
				focused = true;
				forwardNativeHandler('onfocus', event);
			}}
			onblur={(event) => {
				focused = false;
				forwardNativeHandler('onblur', event);
			}}
			class="{fieldSurfaceClass} relative z-0 h-14 focus:outline-none {padL} {padR}"
		/>

		{#if suffix}
			<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-ink-tertiary">{suffix}</span>
		{/if}

		<fieldset aria-hidden="true" class={fieldOverlayClass({ error, focused, disabled })}>
			<legend class={fieldLegendClass(floating)}>
				<span class={fieldLegendTextClass}>{label}{#if required}{' *'}{:else if optional}{' (optional)'}{/if}</span>
			</legend>
		</fieldset>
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
									class="-m-4 flex shrink-0 items-center justify-center p-4 text-ink-tertiary transition hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring)"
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
