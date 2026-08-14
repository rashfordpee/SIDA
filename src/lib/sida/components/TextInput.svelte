<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		value?: string;
		placeholder?: string;
		type?: string;
		error?: string;
		helper?: string;
		disabled?: boolean;
		required?: boolean;
		hint?: Snippet;
		class?: string;
		[key: string]: unknown;
	}

	let {
		label,
		value = $bindable(),
		placeholder = '',
		type = 'text',
		error = '',
		helper = '',
		disabled = false,
		required = false,
		hint,
		class: klass = '',
		...rest
	}: Props = $props();

	let inputId = crypto.randomUUID();

	const stateClass = $derived(
		error
			? 'border-danger focus:border-danger focus-visible:outline-danger'
			: 'border-line-default focus:border-accent focus-visible:outline-(--sida-focus-ring)'
	);
</script>

<div class="flex flex-col gap-2 {klass}">
	<label for={inputId} class="text-sm font-medium text-ink">
		{label}
		{#if required}<span class="text-danger"> *</span>{/if}
	</label>
	<input
		{...rest}
		id={inputId}
		type={type}
		bind:value
		{placeholder}
		{disabled}
		aria-invalid={error ? 'true' : undefined}
		aria-describedby={error ? `${inputId}-error` : helper ? `${inputId}-helper` : undefined}
		class="min-h-11 w-full rounded-[var(--sida-radius-sm)] border bg-panel px-3 py-2.5 text-[16px] text-ink placeholder:text-ink-tertiary transition hover:border-line-strong disabled:pointer-events-none disabled:opacity-50 {stateClass}"
	>
	{#if error}
		<p class="text-xs font-medium text-danger" id="{inputId}-error">{error}</p>
	{:else if helper}
		<p class="text-xs text-ink-tertiary" id="{inputId}-helper">{helper}</p>
	{:else if hint}
		{@render hint()}
	{/if}
</div>