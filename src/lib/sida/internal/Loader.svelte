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
	const WAVES = 10;
	const SAMPLES = WAVES * 8;

	const round = (value: number) => Math.round(value * 100) / 100;

	function buildWavyRing(): string {
		const points = Array.from({ length: SAMPLES }, (_, index) => {
			const theta = (index / SAMPLES) * Math.PI * 2;
			const radius = RADIUS + AMPLITUDE * Math.sin(WAVES * theta);
			return {
				x: CENTER + radius * Math.cos(theta),
				y: CENTER + radius * Math.sin(theta)
			};
		});
		let d = `M ${round(points[0].x)} ${round(points[0].y)}`;
		for (let i = 0; i < SAMPLES; i++) {
			const p0 = points[(i - 1 + SAMPLES) % SAMPLES];
			const p1 = points[i];
			const p2 = points[(i + 1) % SAMPLES];
			const p3 = points[(i + 2) % SAMPLES];
			const c1x = p1.x + (p2.x - p0.x) / 6;
			const c1y = p1.y + (p2.y - p0.y) / 6;
			const c2x = p2.x - (p3.x - p1.x) / 6;
			const c2y = p2.y - (p3.y - p1.y) / 6;
			d += ` C ${round(c1x)} ${round(c1y)} ${round(c2x)} ${round(c2y)} ${round(p2.x)} ${round(p2.y)}`;
		}
		return `${d} Z`;
	}

	const wavyRing = buildWavyRing();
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
		class="{sizes[size]}"
	>
		<g class="loader-spin">
			<path class="loader-track" d={wavyRing} stroke-opacity="0.25" />
			<path
				class="loader-active"
				d={wavyRing}
				pathLength="100"
				stroke-dasharray="90 10"
				stroke-dashoffset="0"
			/>
		</g>
	</svg>
</span>

<style>
	.loader-spin {
		transform-box: view-box;
		transform-origin: 24px 24px;
		animation: loader-spin 1400ms linear infinite;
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
