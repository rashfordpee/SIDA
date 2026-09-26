<script lang="ts">
	export type SkeletonMotion = 'static' | 'pulse' | 'shimmer';

	interface Props {
		motion?: SkeletonMotion;
		class?: string;
	}

	let { motion = 'static', class: klass = '' }: Props = $props();
</script>

<span
	aria-hidden="true"
	class="block rounded-[4px] bg-elevated {motion === 'pulse' ? 'animate-pulse' : ''} {motion === 'shimmer' ? 'skeleton-shimmer' : ''} {klass}"
></span>

<style>
	.skeleton-shimmer {
		background: linear-gradient(
			100deg,
			var(--sida-surface-elevated) 40%,
			color-mix(in srgb, var(--sida-surface-elevated) 55%, #ffffff 45%) 50%,
			var(--sida-surface-elevated) 60%
		);
		background-size: 200% 100%;
		animation: skeleton-sweep 2.4s ease-in-out infinite;
	}

	@keyframes skeleton-sweep {
		from {
			background-position: 120% 0;
		}
		to {
			background-position: -80% 0;
		}
	}
</style>