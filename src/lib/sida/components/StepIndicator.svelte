<script lang="ts">
	interface Step {
		label: string;
	}

	interface Props {
		/** The steps: { label } */
		steps: Step[];
		/** Which step is active, counting from 1 (1 = first step) */
		current: number;
		/** The label on finished steps */
		completeLabel?: string;
		/** Accessible name for the progressbar */
		ariaLabel?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		steps,
		current, // 1-based step number (1 = first step)
		completeLabel = 'Complete',
		ariaLabel = 'Step progress',
		class: klass = ''
	}: Props = $props();

	const total = $derived(steps.length);
	const label = $derived(steps[current - 1]?.label ?? '');
	const done = $derived(current >= total);
	const pct = $derived(total ? Math.round((current / total) * 100) : 0);
</script>

<div class="w-full {klass}">
	<div class="flex items-baseline justify-between gap-3">
		<p class="min-w-0 flex-1 text-sm font-semibold text-ink">Step {current}: {label}</p>
		{#if done}
			<span class="shrink-0 text-xs font-medium text-success">{completeLabel}</span>
		{/if}
	</div>
	<div
		class="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-elevated"
		role="progressbar"
		aria-valuenow={pct}
		aria-valuemin="0"
		aria-valuemax="100"
		aria-label={ariaLabel}
	>
		<div
			class="h-full rounded-full bg-accent transition-[width] duration-slow ease-standard"
			style="width: {pct}%"
		></div>
	</div>
</div>
