<script lang="ts">
	import { ChevronRight, ArrowUpRight } from '@lucide/svelte';
	import { cardFixture } from './_shared/cardFixture';

	interface Props {
		image?: string;
		alt?: string;
		eyebrow?: string;
		title?: string;
		description?: string;
		actionLabel?: string;
		/** external/new-context destination uses an up-right arrow; internal nav uses a chevron */
		external?: boolean;
		class?: string;
	}

	let {
		image = cardFixture.image,
		alt = cardFixture.alt,
		eyebrow = cardFixture.eyebrow,
		title = cardFixture.title,
		description = cardFixture.description,
		actionLabel = cardFixture.actionLabel,
		external = false,
		class: klass = ''
	}: Props = $props();
</script>

<article class="group relative w-full overflow-hidden rounded-[8px] shadow-sm transition hover:shadow-md {klass}">
	<div class="aspect-[4/5] w-full bg-panel @md:aspect-[16/10]">
		<img
			src={image}
			alt={alt}
			loading="lazy"
			class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
		/>
	</div>
	<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
	<div class="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5">
		<p class="text-xs font-semibold uppercase tracking-wide text-white/85">{eyebrow}</p>
		<h3 class="text-lg font-semibold leading-snug text-white">{title}</h3>
		<p class="text-sm text-white/85">{description}</p>
		<button
			type="button"
			class="mt-3 inline-flex w-fit items-center gap-1.5 rounded-[4px] bg-white px-3 py-2 text-sm font-semibold text-ink shadow-sm transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring-inverse)"
		>
			{actionLabel}
			{#if external}
				<ArrowUpRight class="size-4" aria-hidden="true" />
			{:else}
				<ChevronRight class="size-4" aria-hidden="true" />
			{/if}
		</button>
	</div>
</article>