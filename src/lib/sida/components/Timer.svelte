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
		/** Shows the time digits beside the timer icon */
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

	let elapsed = $state(0);
	let reducedMotion = $state(false);
	let syncedDuration: number | undefined;
	let durationReady = false;

	$effect(() => {
		if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
		const query = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = query.matches;
		const onChange = (event: MediaQueryListEvent) => {
			reducedMotion = event.matches;
		};
		query.addEventListener('change', onChange);
		return () => query.removeEventListener('change', onChange);
	});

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

	const elapsedSeconds = $derived(
		duration === undefined ? elapsed : Math.max(0, duration - (remaining ?? 0))
	);

	const handAngle = $derived(reducedMotion ? 0 : elapsedSeconds * 6);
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
		class="{iconSizes[size]} shrink-0"
	>
		<circle cx="12" cy="14" r="8" />
		<line x1="10" y1="2" x2="14" y2="2" />
		<g class="timer-hand" style={`transform: rotate(${handAngle}deg)`}>
			<line x1="12" y1="14" x2="12" y2="7" />
		</g>
	</svg>
	{#if showDigits}
		<span class="text-ink tabular-nums">{digits}</span>
	{/if}
</div>

<style>
	.timer-hand {
		transform-box: view-box;
		transform-origin: 12px 14px;
		transition: transform 1s linear;
	}

	@media (prefers-reduced-motion: reduce) {
		.timer-hand {
			transition: none;
		}
	}
</style>
