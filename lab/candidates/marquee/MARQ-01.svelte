<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	type Speed = 'slow' | 'standard' | 'fast';
	type Direction = 'left' | 'right';

	let speed = $state<Speed>('standard');
	let direction = $state<Direction>('left');
	let held = $state(false);
	let hovering = $state(false);
	let focused = $state(false);
	let reduced = $state(false);

	onMount(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reduced = mq.matches;
		const onChange = () => (reduced = mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	const durations: Record<Speed, string> = { slow: '48s', standard: '28s', fast: '14s' };
	const paused = $derived(held || hovering || focused);

	const items = [
		'Payroll settled for 214 teams',
		'ClinIQx weekend slots now open',
		'Receipts export to CSV',
		'New: beneficiary groups',
		'Uptime 99.98% this quarter',
		'1School term reports ready'
	];

	const stepButton = (active: boolean) =>
		`rounded-[var(--sida-radius-xs)] px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) ${
			active ? 'bg-accent text-accent-contrast' : 'text-ink-secondary hover:bg-elevated hover:text-ink'
		}`;
</script>

<div class="flex w-full flex-col gap-4 {klass}">
	<div
		role="region"
		aria-roledescription="marquee"
		aria-label="Announcements"
		class="relative overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel py-3"
		onmouseenter={() => (hovering = true)}
		onmouseleave={() => (hovering = false)}
		onfocusin={() => (focused = true)}
		onfocusout={() => (focused = false)}
	>
		<div
			class="marquee-track flex w-max"
			style:animation-duration={durations[speed]}
			style:animation-direction={direction === 'right' ? 'reverse' : 'normal'}
			style:animation-play-state={paused || reduced ? 'paused' : 'running'}
		>
			{#each [0, 1] as copy (copy)}
				<div
					class="flex shrink-0 items-center gap-8 pr-8 {copy === 1 ? 'motion-reduce:hidden' : ''}"
					aria-hidden={copy === 1 ? 'true' : undefined}
				>
					{#each items as item (copy + item)}
						<span class="flex shrink-0 items-center gap-8 whitespace-nowrap">
							<span class="text-sm text-ink-secondary">{item}</span>
							<span aria-hidden="true" class="size-1 shrink-0 rounded-full bg-ink-tertiary"></span>
						</span>
					{/each}
				</div>
			{/each}
		</div>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-canvas to-transparent"
		></div>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-canvas to-transparent"
		></div>
	</div>

	<p class="text-xs leading-relaxed text-ink-tertiary">
		An ambient ticker: the track loops seamlessly, pauses on hover, focus or demand, and rests
		static under reduced motion. Never for critical or actionable content.
	</p>

	<div class="flex flex-wrap items-center gap-x-5 gap-y-2">
		<div class="flex items-center gap-1.5" role="group" aria-label="Speed">
			<span class="mr-1 text-xs font-medium text-ink-tertiary">Speed</span>
			{#each [{ id: 'slow', label: 'Slow' }, { id: 'standard', label: 'Standard' }, { id: 'fast', label: 'Fast' }] as o (o.id)}
				<button
					type="button"
					onclick={() => (speed = o.id as Speed)}
					class={stepButton(speed === o.id)}
				>
					{o.label}
				</button>
			{/each}
		</div>
		<div class="flex items-center gap-1.5" role="group" aria-label="Direction">
			<span class="mr-1 text-xs font-medium text-ink-tertiary">Direction</span>
			{#each [{ id: 'left', label: 'Left' }, { id: 'right', label: 'Right' }] as o (o.id)}
				<button
					type="button"
					onclick={() => (direction = o.id as Direction)}
					class={stepButton(direction === o.id)}
				>
					{o.label}
				</button>
			{/each}
		</div>
		<div class="flex items-center gap-1.5" role="group" aria-label="Motion">
			<span class="mr-1 text-xs font-medium text-ink-tertiary">Motion</span>
			<button type="button" onclick={() => (held = false)} class={stepButton(!held)}>Running</button>
			<button type="button" onclick={() => (held = true)} class={stepButton(held)}>Paused</button>
		</div>
	</div>
</div>

<style>
	.marquee-track {
		animation-name: marquee-scroll;
		animation-timing-function: linear;
		animation-iteration-count: infinite;
	}
	@keyframes marquee-scroll {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(-50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.marquee-track {
			animation: none;
		}
	}
</style>
