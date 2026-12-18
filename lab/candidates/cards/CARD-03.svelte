<script lang="ts">
	import { ChevronRight, ArrowUpRight } from '@lucide/svelte';
	import { cardFixture } from './_shared/cardFixture';

	interface Props {
		image?: string;
		alt?: string;
		eyebrow?: string;
		title?: string;
		description?: string;
		meta?: string;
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
		meta = cardFixture.meta,
		actionLabel = cardFixture.actionLabel,
		external = false,
		class: klass = ''
	}: Props = $props();
</script>

<article class="group flex w-full flex-col overflow-hidden rounded-[8px] border border-line-subtle bg-canvas shadow-sm transition hover:shadow-md @md:flex-row {klass}">
	<div class="aspect-[16/9] overflow-hidden bg-panel @md:aspect-auto @md:w-2/5 @md:self-stretch">
		<img
			src={image}
			alt={alt}
			loading="lazy"
			class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
		/>
	</div>
	<div class="flex flex-1 flex-col gap-2 p-5">
		<p class="text-xs font-semibold uppercase tracking-wide text-accent-text">{eyebrow}</p>
		<h3 class="text-lg font-semibold leading-snug text-ink">{title}</h3>
		<p class="line-clamp-3 text-sm leading-relaxed text-ink-secondary">{description}</p>
		<div class="mt-auto flex items-center justify-between gap-3 pt-2">
			<span class="text-xs text-ink-tertiary">{meta}</span>
			<button
				type="button"
				class="inline-flex items-center gap-1 text-sm font-semibold text-accent-text transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{actionLabel}
				{#if external}
					<ArrowUpRight class="size-3.5" aria-hidden="true" />
				{:else}
					<ChevronRight class="size-3.5" aria-hidden="true" />
				{/if}
			</button>
		</div>
	</div>
</article>