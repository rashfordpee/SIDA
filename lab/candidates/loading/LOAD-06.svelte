<script lang="ts">
	import { tweened } from 'svelte/motion';
	import { Check } from '@lucide/svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	let value = $state(35);
	const done = $derived(value >= 100);

	const display = tweened(35, { duration: 300 });
	$effect(() => {
		display.set(value);
	});

	const stepButton = (active: boolean) =>
		`rounded-[var(--sida-radius-xs)] px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) ${
			active ? 'bg-accent text-accent-contrast' : 'text-ink-secondary hover:bg-elevated hover:text-ink'
		}`;
</script>

<div class="flex w-full flex-col gap-4 {klass}">
	<div class="flex items-center justify-between gap-3">
		<div class="flex min-w-0 items-center gap-2.5">
			<span
				class="flex size-8 shrink-0 items-center justify-center rounded-full {done ? 'bg-success text-white' : 'bg-accent-subtle text-accent-text'}"
			>
				{#if done}
					<Check class="size-4" aria-hidden="true" />
				{:else}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="size-4"
						aria-hidden="true"
					>
						<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
						<g class="upload-cloud-arrow">
							<path d="M12 13v8" />
							<path d="m8 17 4-4 4 4" />
						</g>
					</svg>
				{/if}
			</span>
			<div class="min-w-0">
				<p class="truncate text-sm font-medium text-ink">
					{done ? 'Upload complete' : 'Uploading records…'}
				</p>
				<p class="text-xs text-ink-tertiary">Processing 42 of 100 records</p>
			</div>
		</div>
		<p class="text-sm font-semibold tabular-nums text-ink-secondary">{Math.round($display)}%</p>
	</div>

	<div
		class="h-1.5 w-full overflow-hidden rounded-[var(--sida-radius-xs)] bg-elevated"
		role="progressbar"
		aria-valuenow={value}
		aria-valuemin="0"
		aria-valuemax="100"
		aria-label="Upload progress"
	>
		<div
			class="h-full rounded-[var(--sida-radius-xs)] bg-accent transition-[width] duration-200 ease-standard"
			style:width="{value}%"
		></div>
	</div>

	<p class="text-xs leading-relaxed text-ink-tertiary">
		Determinate progress is only for work with measurable completion — never for unknown-length
		processing (that is YrkaWorking).
	</p>

	<div class="flex items-center gap-1.5" role="group" aria-label="Set progress value">
		<span class="mr-1 text-xs font-medium text-ink-tertiary">Move to</span>
		{#each [0, 35, 70, 100] as v (v)}
			<button type="button" onclick={() => (value = v)} class={stepButton(value === v)}>
				{v}%
			</button>
		{/each}
	</div>
</div>

<style>
	@keyframes cloud-upload-feed {
		0% {
			opacity: 1;
			transform: translateY(0);
		}
		50% {
			opacity: 0;
			transform: translateY(-8px);
		}
		50.01% {
			opacity: 0;
			transform: translateY(8px);
		}
		100% {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.upload-cloud-arrow {
		animation: cloud-upload-feed 1.4s ease-in-out infinite;
	}
</style>
