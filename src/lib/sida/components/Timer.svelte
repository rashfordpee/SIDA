<script lang="ts">
	import { Hourglass } from '@lucide/svelte';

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
		sm: 'h-5 gap-1 px-2 text-xs',
		md: 'h-6 gap-1.5 px-2.5 text-sm',
		lg: 'h-7 gap-2 px-3 text-base'
	};

	const iconSizes: Record<Size, string> = {
		sm: 'size-3.5',
		md: 'size-4',
		lg: 'size-5'
	};

	const tones: Record<Tone, string> = {
		neutral: 'border-line-subtle bg-elevated text-ink-secondary',
		success: 'border-line-subtle bg-success-subtle text-success',
		warning: 'border-line-subtle bg-warning-subtle text-warning',
		danger: 'border-line-subtle bg-danger-subtle text-danger',
		information: 'border-line-subtle bg-information-subtle text-information'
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

	const progress = $derived.by(() => {
		if (duration === undefined) return elapsed / 60;
		const total = Math.max(0, duration);
		if (total === 0) return 1;
		return Math.min(1, elapsed / total);
	});

	const rotation = $derived(reducedMotion ? 0 : progress * 360);
</script>

<div
	role="timer"
	aria-live="off"
	aria-label={label || undefined}
	class="inline-flex max-w-full shrink-0 items-center rounded-full border font-medium leading-none {sizes[size]} {tones[tone]} {klass}"
>
	<Hourglass
		aria-hidden="true"
		class="{iconSizes[size]} shrink-0 origin-center transition-transform duration-slow ease-standard motion-reduce:transition-none"
		style={`transform: rotate(${rotation}deg)`}
	/>
	{#if showDigits}
		<span class="tabular-nums">{digits}</span>
	{/if}
</div>
