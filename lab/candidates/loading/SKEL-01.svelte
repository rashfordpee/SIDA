<script lang="ts">
	import Skeleton, { type SkeletonMotion } from './_shared/Skeleton.svelte';

	interface Props {
		motion?: SkeletonMotion;
		lines?: number;
		class?: string;
	}

	let { motion = 'pulse', lines = 4, class: klass = '' }: Props = $props();
</script>

<div role="status" class="w-full {klass}">
	<span class="sr-only">Loading content…</span>
	<Skeleton {motion} class="mb-3 h-5 w-1/3" />
	{#each Array(lines) as _, i (i)}
		<Skeleton
			{motion}
			class="mb-2 h-3.5 last:mb-0 {i === lines - 1 ? 'w-3/4' : 'w-full'}"
		/>
	{/each}
</div>