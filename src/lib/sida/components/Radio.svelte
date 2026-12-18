<script lang="ts">
	interface Option {
		value: string;
		label: string;
		helper?: string;
		disabled?: boolean;
	}

	interface Props {
		/** The group label */
		label: string;
		/** The choices: { value, label, helper?, disabled? } */
		options: Option[];
		/** The picked value (two-way) */
		value?: string;
		/** Disables every option */
		disabled?: boolean;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label,
		options,
		value = $bindable(''),
		disabled = false,
		class: klass = ''
	}: Props = $props();

	const groupId = crypto.randomUUID();
</script>

<fieldset class="relative min-w-0 {klass}" disabled={disabled}>
	<legend class="mb-3 text-sm font-medium text-ink">{label}</legend>
	<div class="flex flex-col gap-2">
		{#each options as opt (opt.value)}
			{@const isChecked = value === opt.value}
			{@const isDisabled = opt.disabled || disabled}
			<label
				class="group inline-flex max-w-full cursor-pointer self-start gap-3 rounded-[var(--sida-radius-xs)] px-1 py-0.5 transition hover:bg-elevated {opt.helper ? 'items-start' : 'items-center'} {isDisabled ? 'cursor-not-allowed opacity-50' : ''}"
			>
				<input
					type="radio"
					name={groupId}
					checked={isChecked}
					disabled={isDisabled}
					onchange={() => (value = opt.value)}
					class="peer sr-only focus-visible:outline-none"
				/>
				<span
					aria-hidden="true"
					class="relative flex size-5 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] border transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--sida-focus-ring) {isChecked ? 'border-accent bg-canvas' : 'border-line-strong bg-canvas'}"
				>
					<span class="size-[calc(var(--sida-space-5)/2)] origin-center rounded-[calc(var(--sida-radius-xs)/2)] bg-accent opacity-0 transition-transform duration-fast ease-out motion-safe:group-hover:scale-[1.08] group-has-[:checked]:opacity-100"></span>
				</span>
				<span class="flex flex-col">
					<span class="text-sm text-ink">{opt.label}</span>
					{#if opt.helper}<span class="text-xs text-ink-tertiary">{opt.helper}</span>{/if}
				</span>
			</label>
		{/each}
	</div>
</fieldset>
