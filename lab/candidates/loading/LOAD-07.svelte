<script lang="ts">
	import PropBar from '../_shared/PropBar.svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	let size = $state<'sm' | 'md' | 'lg'>('md');
</script>

<div class="flex flex-col items-center gap-8 {klass}">
	<div class="flex items-center gap-6">
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
			class="timer-shell {size === 'lg' ? 'size-10' : size === 'sm' ? 'size-4' : 'size-6'}"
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
	</div>

	<PropBar
		label="Size"
		options={[
			{ value: 'sm', label: 'Sm' },
			{ value: 'md', label: 'Md' },
			{ value: 'lg', label: 'Lg' }
		]}
		value={size}
		onchange={(v) => (size = v as 'sm' | 'md' | 'lg')}
	/>
</div>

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
