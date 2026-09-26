<script lang="ts">
	interface Props {
		label?: string;
		value?: number;
		min?: number;
		max?: number;
		step?: number;
		unit?: string;
		disabled?: boolean;
		helper?: string;
		class?: string;
	}

	let {
		label = 'Monthly transfer limit',
		value = $bindable(),
		min = 0,
		max = 100,
		step = 1,
		unit = '',
		disabled = false,
		helper = 'Budget band the account can move each month.',
		class: klass = ''
	}: Props = $props();

	$effect(() => {
		if (value === undefined) value = min;
	});

	const sliderId = `lab-slider-${crypto.randomUUID()}`;

	const pct = $derived(max === min ? 0 : Math.round((((value ?? min) - min) / (max - min)) * 100));
	/** fill follows the thumb's centre and never extends past the thumb */
	const fillWidth = $derived(pct <= 0 ? '0px' : `calc(${pct}% - 10px)`);
</script>

<div class="w-full {klass}">
	<div class="mb-1.5 flex items-center justify-between gap-3">
		<label for={sliderId} class="text-sm font-medium text-ink">{label}</label>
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
			class="relative block h-5 w-full cursor-pointer appearance-none bg-transparent disabled:pointer-events-none disabled:opacity-50 [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-accent [&::-webkit-slider-thumb]:bg-canvas [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-accent [&::-moz-range-thumb]:bg-canvas [&::-moz-range-thumb]:shadow-sm"
		/>
	</div>
	{#if helper}<p class="mt-1 text-xs text-ink-tertiary">{helper}</p>{/if}
</div>