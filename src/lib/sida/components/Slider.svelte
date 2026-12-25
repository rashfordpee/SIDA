<script lang="ts">
	interface Props {
		/** The field label */
		label?: string;
		/** The current number (two-way) */
		value?: number;
		/** Lowest allowed number */
		min?: number;
		/** Highest allowed number */
		max?: number;
		/** How much each nudge moves */
		step?: number;
		/** Unit shown beside the number */
		unit?: string;
		/** Disables the slider */
		disabled?: boolean;
		/** Helper text shown below the slider */
		helper?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label = '',
		value = $bindable(0),
		min = 0,
		max = 100,
		step = 1,
		unit = '',
		disabled = false,
		helper = '',
		class: klass = ''
	}: Props = $props();

	const sliderId = crypto.randomUUID();

	const pct = $derived(max === min ? 0 : Math.round(((value - min) / (max - min)) * 100));
	const fillWidth = $derived(pct <= 0 ? '0px' : `calc(${pct}% - 10px)`);
</script>

<div class="w-full {klass}">
	<div class="mb-1.5 flex items-center justify-between gap-3">
		{#if label}<label for={sliderId} class="text-sm font-medium text-ink">{label}</label>{/if}
		<span class="text-xs tabular-nums text-ink-tertiary">{value}{unit}</span>
	</div>
	<div class="relative">
		<div
			aria-hidden="true"
			class="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-elevated"
		></div>
		<div
			aria-hidden="true"
			class="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-accent"
			style:width={fillWidth}
		></div>
		<input
			id={sliderId}
			type="range"
			bind:value
			{min}
			{max}
			{step}
			{disabled}
			aria-label={label}
			class="relative block h-5 w-full cursor-pointer appearance-none bg-transparent disabled:pointer-events-none disabled:opacity-50 [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[calc(var(--sida-radius-xs)/2)] [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-accent [&::-webkit-slider-thumb]:bg-canvas [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-[calc(var(--sida-radius-xs)/2)] [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-accent [&::-moz-range-thumb]:bg-canvas [&::-moz-range-thumb]:shadow-sm"
		/>
	</div>
	{#if helper}<p class="mt-1 text-xs text-ink-tertiary">{helper}</p>{/if}
</div>
