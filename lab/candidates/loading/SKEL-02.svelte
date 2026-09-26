<script lang="ts">
	import Skeleton, { type SkeletonMotion } from './_shared/Skeleton.svelte';

	interface Props {
		motion?: SkeletonMotion;
		class?: string;
	}

	let { motion = 'pulse', class: klass = '' }: Props = $props();
</script>

<div role="status" class="w-full overflow-hidden rounded-[8px] border border-line-subtle bg-canvas shadow-sm {klass}">
	<span class="sr-only">Loading media card…</span>
	<Skeleton {motion} class="aspect-[16/9] w-full" />
	<div class="space-y-2.5 p-4">
		<div class="flex items-center justify-between">
			<Skeleton {motion} class="h-3 w-1/4" />
			<Skeleton {motion} class="h-3 w-10" />
		</div>
		<Skeleton {motion} class="h-4 w-2/3" />
		<Skeleton {motion} class="h-3.5 w-full" />
		<Skeleton {motion} class="h-3.5 w-4/5" />
	</div>
</div>