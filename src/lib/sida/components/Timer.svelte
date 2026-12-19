<script lang="ts">
	interface Props {
		/** Countdown length in seconds; omit for a count-up timer */
		duration?: number;
		/** Whether the timer is ticking */
		running?: boolean;
		/** How big: small, medium, or large */
		size?: 'sm' | 'md' | 'lg';
		/** Accessible name applied via aria-label */
		label?: string;
		/** Shows the time digits beside the hourglass */
		showDigits?: boolean;
		/** Extra classes on the root element. */
		class?: string;
	}

	type Size = NonNullable<Props['size']>;

	let {
		duration,
		running = true,
		size = 'md',
		label = '',
		showDigits = true,
		class: klass = ''
	}: Props = $props();

	const sizes: Record<Size, string> = {
		sm: 'gap-1.5 px-2.5 py-1 text-xs',
		md: 'gap-2 px-3 py-1.5 text-sm',
		lg: 'gap-2.5 px-4 py-2 text-base'
	};

	const iconSizes: Record<Size, string> = {
		sm: 'size-3.5',
		md: 'size-4',
		lg: 'size-5'
	};

	const upperBulb = 'M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2z';
	const lowerBulb = 'M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22z';
	const clipId = `timer-clip-${crypto.randomUUID()}`;
	const bulbHeight = 10;

	const dots = [
		{ cx: 11.6, r: 0.5, delay: 'calc(var(--sida-duration-slow) * -0.2)' },
		{ cx: 12.3, r: 0.6, delay: 'calc(var(--sida-duration-slow) * -0.4)' },
		{ cx: 11.9, r: 0.45, delay: 'calc(var(--sida-duration-slow) * -0.6)' },
		{ cx: 12.5, r: 0.55, delay: 'calc(var(--sida-duration-slow) * -0.8)' },
		{ cx: 11.5, r: 0.5, delay: 'calc(var(--sida-duration-slow) * -1)' }
	];

	let elapsed = $state(0);
	let syncedDuration: number | undefined;
	let durationReady = false;

	$effect(() => {
		const total = duration === undefined ? undefined : Math.max(0, duration);
		if (!durationReady || total !== syncedDuration) {
			durationReady = true;
			syncedDuration = total;
			elapsed = 0;
		}
		if (!running) return;
		if (total !== undefined && total <= 0) return;

		const id = setInterval(() => {
			if (total !== undefined) {
				if (elapsed >= total) {
					clearInterval(id);
					return;
				}
				elapsed = Math.min(total, elapsed + 1);
				if (elapsed >= total) clearInterval(id);
			} else {
				elapsed += 1;
			}
		}, 1000);
		return () => clearInterval(id);
	});

	const remaining = $derived(
		duration === undefined ? undefined : Math.max(0, duration - elapsed)
	);

	const displaySeconds = $derived(
		duration === undefined ? Math.max(0, Math.floor(elapsed)) : Math.ceil(remaining ?? 0)
	);

	function formatTime(seconds: number): string {
		const total = Math.max(0, Math.floor(seconds));
		const hours = Math.floor(total / 3600);
		const minutes = Math.floor((total % 3600) / 60);
		const secs = total % 60;
		const ss = String(secs).padStart(2, '0');
		if (hours > 0) return `${hours}:${String(minutes).padStart(2, '0')}:${ss}`;
		return `${String(minutes).padStart(2, '0')}:${ss}`;
	}

	const digits = $derived(formatTime(displaySeconds));

	const progress = $derived((displaySeconds % 60) / 60);
	const flipped = $derived(Math.floor(displaySeconds / 60) % 2 === 1);
	const upperSand = $derived(bulbHeight * (flipped ? progress : 1 - progress));
	const lowerSand = $derived(bulbHeight * (flipped ? 1 - progress : progress));
	const flipDegrees = $derived(flipped ? 180 : 0);
	const finished = $derived(
		duration !== undefined && (Math.max(0, duration) <= 0 || elapsed >= Math.max(0, duration))
	);
	const dotsRunning = $derived(running && !finished);
</script>

<div
	role="timer"
	aria-live="off"
	aria-label={label || undefined}
	class="inline-flex max-w-full shrink-0 items-center rounded-[var(--sida-radius-xs)] border border-line-subtle bg-elevated font-medium leading-none text-ink-secondary {sizes[size]} {klass}"
>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
		class="{iconSizes[size]} shrink-0 origin-center transition-transform duration-base ease-standard motion-reduce:transition-none"
		style={`transform: rotate(${flipDegrees}deg)`}
	>
		<defs>
			<clipPath id={`${clipId}-upper`}>
				<path d={upperBulb} />
			</clipPath>
			<clipPath id={`${clipId}-lower`}>
				<path d={lowerBulb} />
			</clipPath>
		</defs>
		<!-- Sand in the upper bulb: drains toward the neck -->
		<rect
			class="timer-sand timer-sand--upper"
			x="6"
			y={12 - upperSand}
			width="12"
			height={upperSand}
			fill="currentColor"
			stroke="none"
			clip-path={`url(#${clipId}-upper)`}
		/>
		<!-- Sand in the lower bulb: grows from the neck toward the base -->
		<rect
			class="timer-sand timer-sand--lower"
			x="6"
			y="12"
			width="12"
			height={lowerSand}
			fill="currentColor"
			stroke="none"
			clip-path={`url(#${clipId}-lower)`}
		/>
		<!-- Falling dots feeding the current visual lower bulb -->
		<g
			class="timer-dots motion-reduce:hidden"
			clip-path={`url(#${clipId}-${flipped ? 'upper' : 'lower'})`}
			data-paused={!dotsRunning}
			style={`--timer-dot-travel: ${flipped ? '-7px' : '7px'};`}
		>
			{#each dots as dot (dot.cx)}
				<circle
					class="timer-dot"
					cx={dot.cx}
					cy={flipped ? 11.2 : 12.8}
					r={dot.r}
					fill="currentColor"
					stroke="none"
					style={`animation-delay: ${dot.delay};`}
				/>
			{/each}
		</g>
		<!-- Frame (static) -->
		<path d="M5 22h14" />
		<path d="M5 2h14" />
		<!-- Glass outline -->
		<path d={upperBulb} />
		<path d={lowerBulb} />
	</svg>
	{#if showDigits}
		<span class="text-ink tabular-nums">{digits}</span>
	{/if}
</div>

<style>
	.timer-dot {
		animation: timer-dot-fall var(--sida-duration-slow) linear infinite;
		transform-box: fill-box;
		transform-origin: center;
	}

	.timer-dots[data-paused='true'] .timer-dot {
		animation-play-state: paused;
	}

	@keyframes timer-dot-fall {
		0% {
			transform: translateY(0);
			opacity: 0;
		}
		15% {
			opacity: 1;
		}
		75% {
			opacity: 0.9;
		}
		100% {
			transform: translateY(var(--timer-dot-travel, 7px));
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.timer-dot {
			animation: none;
		}
	}
</style>
