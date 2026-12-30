<script lang="ts">
	import { tweened } from 'svelte/motion';
	import { Check, Loader } from '@lucide/svelte';
	import type { IconComponent } from '../config/types';

	interface Props {
		/** primary label, e.g. "Uploading records…" */
		label?: string;
		/** optional secondary line, e.g. "Processing 42 of 100 records" */
		description?: string;
		/** How far along (same units as max) */
		value?: number;
		/** What counts as 100% */
		max?: number;
		/** Shows an indeterminate sliding bar instead of a measured fill */
		indeterminate?: boolean;
		/** label shown when the value reaches max (defaults to 'Complete') */
		completeLabel?: string;
		/** Prints the live percent beside the bar */
		showValue?: boolean;
		/** accessible name for the progressbar; falls back to `label` */
		ariaLabel?: string;
		/** pending-state icon; swaps to Check when complete (defaults to Loader) */
		icon?: IconComponent;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label = '',
		description = '',
		value = $bindable(0),
		max = 100,
		indeterminate = false,
		completeLabel = 'Complete',
		showValue = true,
		ariaLabel = '',
		icon: Icon = Loader,
		class: klass = ''
	}: Props = $props();

	const display = tweened(0, { duration: 300 });
	$effect(() => {
		display.set(value);
	});

	const pct = $derived(max === 0 ? 0 : Math.max(0, Math.min(100, Math.round((value / max) * 100))));
	const done = $derived(!indeterminate && value >= max);
</script>

<div class="flex w-full flex-col gap-2 {klass}">
	<div class="flex items-center gap-3">
		<span
			aria-hidden="true"
			class="flex size-8 shrink-0 items-center justify-center rounded-full {done ? 'bg-success text-white' : 'bg-accent-subtle text-accent-text'}"
		>
			{#if done}
				<Check class="size-4" aria-hidden="true" />
			{:else}
				<Icon class="size-4" aria-hidden="true" />
			{/if}
		</span>
		<div class="min-w-0 flex-1">
			<div class="flex items-center justify-between gap-3">
				<span class="truncate text-sm font-medium text-ink">{done ? completeLabel : label}</span>
				{#if showValue && !indeterminate}
					<span class="text-sm font-semibold tabular-nums text-ink-secondary">{Math.round($display)}%</span>
				{/if}
			</div>
			{#if description}
				<p class="mt-0.5 text-xs text-ink-tertiary">{description}</p>
			{/if}
			<div
				class="mt-1.5 h-1.5 w-full overflow-hidden rounded-[var(--sida-radius-xs)] bg-elevated"
				role="progressbar"
				aria-valuenow={indeterminate ? undefined : value}
				aria-valuemin="0"
				aria-valuemax={max}
				aria-label={ariaLabel || label || 'Progress'}
			>
				{#if indeterminate}
					<div
						class="progress-indeterminate-bar h-full w-2/5 rounded-[var(--sida-radius-xs)] bg-accent"
						aria-hidden="true"
					></div>
				{:else}
					<div
						class="h-full rounded-[var(--sida-radius-xs)] {done ? 'bg-success' : 'bg-accent'} transition-[width] duration-base ease-standard"
						style:width="{pct}%"
					></div>
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
	.progress-indeterminate-bar {
		animation: progress-indeterminate calc(var(--sida-duration-slow) * 4) var(--sida-ease-standard)
			infinite;
	}

	@keyframes progress-indeterminate {
		from {
			transform: translateX(-150%);
		}
		to {
			transform: translateX(350%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.progress-indeterminate-bar {
			animation: none;
			transform: translateX(75%);
		}
	}
</style>
