<script lang="ts">
	interface Props {
		/** How big: small, medium, or large */
		size?: 'sm' | 'md' | 'lg';
		/** Extra classes on the root element. */
		class?: string;
	}

	let { size = 'md', class: klass = '' }: Props = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class="timer-shell text-ink-secondary {size === 'lg' ? 'size-10' : size === 'sm' ? 'size-4' : 'size-6'} {klass}"
>
	<!-- Frame (static) -->
	<path d="M5 22h14" />
	<path d="M5 2h14" />

	<!-- Sand in upper bulb -->
	<g class="timer-sand timer-sand--upper">
		<path
			d="M7.5 3.5v3a1.5 1.5 0 0 0 .4 1L12 11.5l4.1-4a1.5 1.5 0 0 0 .4-1v-3z"
			fill="currentColor"
			stroke="none"
		/>
	</g>

	<!-- Sand in lower bulb -->
	<g class="timer-sand timer-sand--lower">
		<path
			d="M16.5 20.5v-3a1.5 1.5 0 0 0-.4-1L12 12.5l-4.1 4a1.5 1.5 0 0 0-.4 1v3z"
			fill="currentColor"
			stroke="none"
		/>
	</g>
</svg>

<style>
	.timer-shell {
		animation: timer-flip 4s ease-in-out infinite;
	}

	.timer-sand {
		transform-box: fill-box;
		transform-origin: center;
	}

	.timer-sand--upper {
		animation: timer-drain-upper 4s ease-in-out infinite;
	}

	.timer-sand--lower {
		animation: timer-drain-lower 4s ease-in-out infinite;
	}

	@keyframes timer-flip {
		0%,
		40% {
			transform: rotate(0deg);
		}
		50%,
		90% {
			transform: rotate(180deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}

	@keyframes timer-drain-upper {
		0%,
		5% {
			opacity: 1;
		}
		40%,
		55% {
			opacity: 0;
		}
		90%,
		100% {
			opacity: 1;
		}
	}

	@keyframes timer-drain-lower {
		0%,
		5% {
			opacity: 0;
		}
		40%,
		55% {
			opacity: 1;
		}
		90%,
		100% {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.timer-shell {
			animation: timer-flip 4s ease-in-out infinite !important;
		}
		.timer-sand--upper {
			animation: timer-pulse-upper 4s ease-in-out infinite !important;
		}
		.timer-sand--lower {
			animation: timer-pulse-lower 4s ease-in-out infinite !important;
		}
	}

	@keyframes timer-pulse-upper {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.4;
		}
	}

	@keyframes timer-pulse-lower {
		0%,
		100% {
			opacity: 0;
		}
		50% {
			opacity: 0.6;
		}
	}
</style>
