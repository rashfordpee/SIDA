<script lang="ts">
	import { ChevronRight, ArrowUpRight } from '@lucide/svelte';
	import { cardFixture } from './_shared/cardFixture';

	interface Props {
		image?: string;
		alt?: string;
		eyebrow?: string;
		title?: string;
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
		meta = cardFixture.meta,
		actionLabel = cardFixture.actionLabel,
		external = false,
		class: klass = ''
	}: Props = $props();
</script>

<article class="group relative w-full overflow-hidden rounded-[4px] border border-line-subtle bg-canvas shadow-sm transition hover:shadow-md {klass}">
	<div class="aspect-[16/9] w-full bg-panel">
		<img
			src={image}
			alt={alt}
			loading="lazy"
			class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
		/>
	</div>
	<div class="border-t border-line-subtle bg-canvas px-4 py-3">
		<p class="text-xs font-semibold uppercase tracking-wide text-accent-text">{eyebrow}</p>
		<div class="mt-1 flex items-center justify-between gap-3">
			<h3 class="min-w-0 truncate text-base font-semibold text-ink">{title}</h3>
			<button
				type="button"
				class="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent-text transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{actionLabel}
				{#if external}
					<ArrowUpRight class="size-3.5" aria-hidden="true" />
				{:else}
					<ChevronRight class="size-3.5" aria-hidden="true" />
				{/if}
			</button>
		</div>
		<p class="mt-1 line-clamp-1 text-xs text-ink-tertiary">{meta}</p>
	</div>
</article>