<script lang="ts">
	import { Info } from 'lucide-svelte';
	import Tooltip from './Tooltip.svelte';
	import { fieldSurfaceClass, fieldBorderClass, fieldFloatingLabelClass, fieldLabelTint } from '$lib/sida/foundation/fieldBase';

	interface Props {
		label: string;
		value?: string;
		placeholder?: string;
		rows?: number;
		error?: string;
		helper?: string;
		/** short explainer shown in an Info tooltip above the field; unset = no visual change */
		hint?: string;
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
		hint = '',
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
		[error ? `${fieldId}-error` : null, helper ? `${fieldId}-helper` : null, showCount && maxlength ? `${fieldId}-count` : null, hint ? `${fieldId}-hint` : null]
			.filter(Boolean)
			.join(' ') || undefined
	);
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