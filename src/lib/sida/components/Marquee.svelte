<script lang="ts">
	import { onMount, type Snippet } from 'svelte';

	export type MarqueeSpeed = 'slow' | 'standard' | 'fast';
	export type MarqueeDirection = 'left' | 'right';

	interface Props {
		/** ticker items when no children snippet is supplied (supplementary content only — never critical or actionable) */
		items?: string[];
		/** custom content rendered once per track copy instead of text items (e.g. logo images) */
		children?: Snippet;
		/** loop speed */
		speed?: MarqueeSpeed;
		/** travel direction */
		direction?: MarqueeDirection;
		/** accessible name for the ticker region */
		ariaLabel?: string;
		/** Extra classes on the wrapper */
		class?: string;
	}

	let {
		items = [],
		children,
		speed = 'standard',
		direction = 'left',
		ariaLabel = 'Announcements',
		class: klass = ''
	}: Props = $props();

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

	const durations: Record<MarqueeSpeed, string> = { slow: '48s', standard: '28s', fast: '14s' };
	const paused = $derived(held || hovering || focused);
</script>

<div class="flex w-full flex-col gap-4 {klass}">
	<div
		role="region"
		aria-roledescription="marquee"
		aria-label={ariaLabel}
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
					{#if children}
						{@render children()}
					{:else}
						{#each items as item (copy + item)}
							<span class="flex shrink-0 items-center gap-8 whitespace-nowrap">
								<span class="text-sm text-ink-secondary">{item}</span>
								<span aria-hidden="true" class="size-1 shrink-0 rounded-full bg-ink-tertiary"></span>
							</span>
						{/each}
					{/if}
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

	<div class="flex items-center gap-1.5" role="group" aria-label="Motion">
		<button
			type="button"
			aria-pressed={!held}
			onclick={() => (held = false)}
			class="inline-flex min-h-[44px] items-center rounded-[var(--sida-radius-xs)] px-2.5 text-xs font-semibold transition active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {!held ? 'bg-accent text-accent-contrast' : 'text-ink-secondary hover:bg-elevated hover:text-ink'}"
		>
			Running
		</button>
		<button
			type="button"
			aria-pressed={held}
			onclick={() => (held = true)}
			class="inline-flex min-h-[44px] items-center rounded-[var(--sida-radius-xs)] px-2.5 text-xs font-semibold transition active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {held ? 'bg-accent text-accent-contrast' : 'text-ink-secondary hover:bg-elevated hover:text-ink'}"
		>
			Paused
		</button>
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
