<script lang="ts">
	interface Props {
		label: string;
		value?: string;
		placeholder?: string;
		rows?: number;
		error?: string;
		helper?: string;
		disabled?: boolean;
		required?: boolean;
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
		class: klass = '',
		...rest
	}: Props = $props();

	let textareaId = crypto.randomUUID();

	const stateClass = $derived(
		error
			? 'border-danger focus:border-danger focus-visible:outline-danger'
			: 'border-line-default focus:border-accent focus-visible:outline-(--sida-focus-ring)'
	);
</script>

<div class="flex flex-col gap-2 {klass}">
	<label for={textareaId} class="text-sm font-medium text-ink">
		{label}
		{#if required}<span class="text-danger"> *</span>{/if}
	</label>
	<textarea
		{...rest}
		id={textareaId}
		bind:value
		{placeholder}
		rows={rows}
		{disabled}
		aria-invalid={error ? 'true' : undefined}
		aria-describedby={error ? `${textareaId}-error` : helper ? `${textareaId}-helper` : undefined}
		class="min-h-11 w-full resize-y rounded-[var(--sida-radius-sm)] border bg-panel px-3 py-3 text-[16px] text-ink placeholder:text-ink-tertiary transition hover:border-line-strong disabled:pointer-events-none disabled:opacity-50 {stateClass}"
	></textarea>
	{#if error}
		<p class="text-xs font-medium text-danger" id="{textareaId}-error">{error}</p>
	{:else if helper}
		<p class="text-xs text-ink-tertiary" id="{textareaId}-helper">{helper}</p>
	{/if}
</div>