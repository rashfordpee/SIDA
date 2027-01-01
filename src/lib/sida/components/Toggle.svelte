<script lang="ts">
	interface Props {
		/** The visible label */
		label?: string;
		/** Whether it is on (two-way) */
		checked?: boolean;
		/** Disables the toggle */
		disabled?: boolean;
		/** Smaller text under the label */
		helper?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	const labelId = `sida-toggle-label-${crypto.randomUUID()}`;

	let {
		label = '',
		checked = $bindable(false),
		disabled = false,
		helper = '',
		class: klass = ''
	}: Props = $props();
</script>

<button
	type="button"
	role="switch"
	aria-checked={checked}
	aria-labelledby={label ? labelId : undefined}
	disabled={disabled}
	onclick={() => (checked = !checked)}
	class="group inline-flex min-h-11 min-w-11 w-fit self-start items-center justify-center gap-3 {disabled ? 'cursor-not-allowed' : 'cursor-pointer'} {klass}"
>
	<span
		aria-hidden="true"
		class="relative inline-flex h-6 w-9 shrink-0 items-center rounded-[var(--sida-radius-xs)] border transition-colors duration-base ease-standard group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-(--sida-focus-ring) {checked ? 'border-accent bg-accent' : 'border-line-strong bg-elevated'} {disabled ? 'opacity-50' : ''}"
	>
		<span
			class="absolute size-4 origin-center rounded-[calc(var(--sida-radius-xs)/2)] bg-white shadow-sm transition-transform duration-fast ease-out motion-safe:group-hover:scale-[1.08] {checked ? 'translate-x-[calc(var(--sida-space-9)_-_var(--sida-space-4)_-_4px)]' : 'translate-x-[2px]'}"
		></span>
	</span>
	{#if label}
		<span class="flex flex-col text-left">
			<span id={labelId} class="text-sm text-ink">{label}</span>
			{#if helper}<span class="text-xs text-ink-tertiary">{helper}</span>{/if}
		</span>
	{/if}
</button>
