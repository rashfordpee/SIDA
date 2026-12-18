<script lang="ts">
	interface Props {
		/** Countdown length in seconds; omit for a count-up timer */
		duration?: number;
		/** Whether the timer is ticking */
		running?: boolean;
		/** How big: small, medium, or large */
		size?: 'sm' | 'md' | 'lg';
		/** Semantic tone: neutral, success, warning, danger, or information */
		tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'information';
		/** Accessible name applied via aria-label */
		label?: string;
		/** Shows the time digits beside the hourglass */
		showDigits?: boolean;
		/** Extra classes on the root element. */
		class?: string;
	}

	type Size = NonNullable<Props['size']>;
	type Tone = NonNullable<Props['tone']>;

	let {
		duration,
		running = true,
		size = 'md',
		tone = 'neutral',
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

	const tones: Record<Tone, string> = {
		neutral: 'text-ink-secondary',
		success: 'text-success',
		warning: 'text-warning',
		danger: 'text-danger',
		information: 'text-information'
	};

	const upperBulb = 'M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2z';
	const lowerBulb = 'M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22z';
	const clipId = `timer-clip-${crypto.randomUUID()}`;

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

	const secondsWithinMinute = $derived(displaySeconds % 60);
	const filled = $derived(Math.floor(displaySeconds / 60) % 2 === 1);
	const fillFraction = $derived(secondsWithinMinute / 60);
	const fillHeight = $derived(10 * fillFraction);
	const fillY = $derived(filled ? 2 : 22 - fillHeight);
	const flipDegrees = $derived(filled ? 180 : 0);
</script>

<div
	role="timer"
	aria-live="off"
	aria-label={label || undefined}
	class="inline-flex max-w-full shrink-0 items-center rounded-[var(--sida-radius-xs)] border border-line-subtle bg-elevated font-medium leading-none {sizes[size]} {tones[tone]} {klass}"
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
			<clipPath id={clipId}>
				<path d={filled ? upperBulb : lowerBulb} />
			</clipPath>
		</defs>
		<!-- Frame (static) -->
		<path d="M5 22h14" />
		<path d="M5 2h14" />
		<!-- Glass outline -->
		<path d={upperBulb} />
		<path d={lowerBulb} />
		<!-- Sand fill clipped to the lower bulb -->
		<rect
			class="timer-sand"
			x="6"
			y={fillY}
			width="12"
			height={fillHeight}
			fill="currentColor"
			stroke="none"
			clip-path={`url(#${clipId})`}
		/>
	</svg>
	{#if showDigits}
		<span class="tabular-nums">{digits}</span>
	{/if}
</div>
