<script lang="ts">
	interface Props {
		label: string;
		checked?: boolean;
		disabled?: boolean;
		helper?: string;
		class?: string;
		[key: string]: unknown;
	}

	let {
		label,
		checked = $bindable(),
		disabled = false,
		helper = '',
		class: klass = '',
		...rest
	}: Props = $props();
</script>

<label class="inline-flex cursor-pointer items-start gap-3 {disabled ? 'cursor-not-allowed opacity-50' : ''} {klass}">
	<input
		{...rest}
		type="checkbox"
		bind:checked
		{disabled}
		class="peer sr-only"
	/>
	<span
		aria-hidden="true"
		class="mt-1 flex size-5 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] border transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--sida-focus-ring) border-line-default bg-panel peer-checked:border-accent peer-checked:bg-accent"
	>
		<svg viewBox="0 0 20 20" fill="none" class="size-4 text-accent-contrast"
			class:opacity-100={checked} class:opacity-0={!checked}>
			<path d="m5 10 3 3 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
	</span>
	<span class="flex flex-col">
		<span class="text-sm text-ink">{label}</span>
		{#if helper}<span class="text-xs text-ink-tertiary">{helper}</span>{/if}
	</span>
</label>