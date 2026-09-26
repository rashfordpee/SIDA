<script lang="ts">
	interface Option {
		value: string;
		label: string;
	}

	interface Props {
		label: string;
		options: Option[];
		value: string;
		onchange: (v: string) => void;
	}

	let { label, options, value, onchange }: Props = $props();
</script>

<div class="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
	<span class="text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">{label}</span>
	<div class="flex items-center gap-0.5 rounded-[4px] bg-elevated p-0.5">
		{#each options as opt (opt.value)}
			<button
				type="button"
				onclick={() => onchange(opt.value)}
				aria-pressed={value === opt.value}
				class="rounded-[3px] px-2 py-1 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {value === opt.value
					? 'bg-canvas text-ink shadow-sm'
					: 'text-ink-tertiary hover:text-ink'}"
			>
				{opt.label}
			</button>
		{/each}
	</div>
</div>