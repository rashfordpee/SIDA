<script lang="ts">
	interface Props {
		/** How big: small, medium, or large */
		size?: 'sm' | 'md' | 'lg';
		/** Accessible name for the loading status */
		label?: string;
		/** Extra classes on the wrapper */
		class?: string;
	}

	type Size = NonNullable<Props['size']>;

	let { size = 'md', label = 'Loading', class: klass = '' }: Props = $props();

	const sizes: Record<Size, string> = {
		sm: 'size-4',
		md: 'size-6',
		lg: 'size-10'
	};

	const CENTER = 24;
	const RADIUS = 18;
	const AMPLITUDE = 2.2;
	const WAVES = 2.5;
	const SAMPLES = 56;

	const round = (value: number) => Math.round(value * 100) / 100;

	function polar(radius: number, degrees: number) {
		const radians = (degrees * Math.PI) / 180;
		return {
			x: CENTER + radius * Math.cos(radians),
			y: CENTER + radius * Math.sin(radians)
		};
	}

	const trackStart = polar(RADIUS, 45);
	const trackEnd = polar(RADIUS, 315);
	const trackPath = `M ${round(trackStart.x)} ${round(trackStart.y)} A ${RADIUS} ${RADIUS} 0 1 1 ${round(trackEnd.x)} ${round(trackEnd.y)}`;

	function buildWavyPath(): string {
		const points = Array.from({ length: SAMPLES + 1 }, (_, index) => {
			const u = index / SAMPLES;
			const radius = RADIUS + AMPLITUDE * Math.sin(WAVES * Math.PI * 2 * u);
			return polar(radius, 315 + 90 * u);
		});
		let d = `M ${round(points[0].x)} ${round(points[0].y)}`;
		for (let i = 1; i < points.length - 1; i++) {
			const next = points[i + 1];
			const midX = (points[i].x + next.x) / 2;
			const midY = (points[i].y + next.y) / 2;
			d += ` Q ${round(points[i].x)} ${round(points[i].y)} ${round(midX)} ${round(midY)}`;
		}
		const last = points[points.length - 1];
		d += ` L ${round(last.x)} ${round(last.y)}`;
		return d;
	}

	const wavyPath = buildWavyPath();
</script>

<span
	role="status"
	aria-label={label || 'Loading'}
	class="inline-flex shrink-0 items-center justify-center {klass}"
>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 48 48"
		fill="none"
		stroke="currentColor"
		stroke-width="4.75"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
		class="loader-spin {sizes[size]}"
	>
		<path d={trackPath} stroke-opacity="0.25" />
		<path d={wavyPath} />
	</svg>
</span>

<style>
	.loader-spin {
		animation: loader-spin 1400ms linear infinite;
		transform-origin: center;
	}

	@keyframes loader-spin {
		to {
			transform: rotate(360deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.loader-spin {
			animation: none;
		}
	}
</style>
