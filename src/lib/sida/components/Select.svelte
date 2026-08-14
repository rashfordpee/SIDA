<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Option {
		value: string;
		label: string;
		disabled?: boolean;
	}

	interface Props {
		label: string;
		options: Option[];
		value?: string;
		placeholder?: string;
		error?: string;
		helper?: string;
		disabled?: boolean;
		required?: boolean;
		class?: string;
		[key: string]: unknown;
	}

	let {
		label,
		options,
		value = $bindable(),
		placeholder = 'Select…',
		error = '',
		helper = '',
		disabled = false,
		required = false,
		class: klass = '',
		...rest
	}: Props = $props();

	let selectId = crypto.randomUUID();

	const stateClass = $derived(
		error
			? 'border-danger focus:border-danger focus-visible:outline-danger'
			: 'border-line-default focus:border-accent focus-visible:outline-(--sida-focus-ring)'
	);
</script>

<div class="flex flex-col gap-2 {klass}">
	<label for={selectId} class="text-sm font-medium text-ink">
		{label}
		{#if required}<span class="text-danger"> *</span>{/if}
	</label>
	<div class="relative">
		<select
			{...rest}
			id={selectId}
			bind:value
			{disabled}
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? `${selectId}-error` : helper ? `${selectId}-helper` : undefined}
			class="min-h-11 w-full cursor-pointer appearance-none rounded-[var(--sida-radius-sm)] border bg-panel px-3 py-2.5 pr-9 text-[16px] text-ink transition hover:border-line-strong disabled:pointer-events-none disabled:opacity-50 {stateClass}"
		>
			<option value="" disabled>{placeholder}</option>
			{#each options as opt (opt.value)}
				<option value={opt.value} disabled={opt.disabled}>{opt.label}</option>
			{/each}
		</select>
		<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink-tertiary">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
		</span>
	</div>
	{#if error}
		<p class="text-xs font-medium text-danger" id="{selectId}-error">{error}</p>
	{:else if helper}
		<p class="text-xs text-ink-tertiary" id="{selectId}-helper">{helper}</p>
	{/if}
</div>