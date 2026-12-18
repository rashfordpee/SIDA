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
	aria-label={label || undefined}
	disabled={disabled}
	onclick={() => (checked = !checked)}
	class="group inline-flex items-center gap-3 {disabled ? 'cursor-not-allowed' : 'cursor-pointer'} {klass}"
>
	<span
		aria-hidden="true"
		class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200 ease-standard group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-(--sida-focus-ring) {checked ? 'border-accent bg-accent' : 'border-line-strong bg-elevated'} {disabled ? 'opacity-50' : ''}"
	>
		<span
			class="absolute size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-standard {checked ? 'translate-x-[calc(2.75rem_-_1rem_-_4px)]' : 'translate-x-[2px]'}"
		></span>
	</span>
	{#if label}
		<span class="flex flex-col text-left">
			<span class="text-sm text-ink">{label}</span>
			{#if helper}<span class="text-xs text-ink-tertiary">{helper}</span>{/if}
		</span>
	{/if}
</button>
