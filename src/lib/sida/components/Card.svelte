<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ChevronRight, ArrowUpRight } from '@lucide/svelte';

	interface Props {
		/** Stacked or side-by-side */
		variant?: 'vertical' | 'horizontal';
		/** The image URL */
		image?: string;
		/** Alt text for the card image */
		alt?: string;
		/** Small text above the title */
		eyebrow?: string;
		/** The card title */
		title?: string;
		/** The card text */
		description?: string;
		/** Custom body content rendered after the title in place of description, meta and action */
		children?: Snippet;
		/** Small meta line shown beside the action */
		meta?: string;
		/** The action button label */
		actionLabel?: string;
		/** external/new-context destination uses an up-right arrow; internal nav uses a chevron */
		external?: boolean;
		/** vertical only: corner radius (4px or 8px) */
		radius?: '4' | '8';
		/** vertical only: content density */
		density?: 'standard' | 'compact';
		/** vertical only: focal point as a percentage of the image, 0–100 each */
		imageFocusX?: number;
		/** Vertical focal point of the image, 0–100 (defaults to 50) */
		imageFocusY?: number;
		/** vertical only: crop zoom, 1–3 */
		imageZoom?: number;
		/** vertical + standard density only: small pill above the title (empty = hidden) */
		badgeLabel?: string;
		/** Runs when the action is pressed */
		onAction?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		variant = 'vertical',
		image = '',
		alt = '',
		eyebrow = '',
		title = '',
		description = '',
		children,
		meta = '',
		actionLabel = '',
		external = false,
		radius = '4',
		density = 'standard',
		imageFocusX = 50,
		imageFocusY = 50,
		imageZoom = 1,
		badgeLabel = '',
		onAction,
		class: klass = ''
	}: Props = $props();
</script>

{#if variant === 'horizontal'}
	<article class="@container group flex w-full flex-col overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-canvas shadow-sm transition hover:shadow-md {klass}">
		<div class="flex w-full flex-col @md:flex-row">
			{#if image}
				<div class="aspect-[16/9] overflow-hidden bg-panel @md:aspect-auto @md:w-2/5 @md:self-stretch">
					<img
						src={image}
						{alt}
						loading="lazy"
						class="h-full w-full object-cover transition duration-slow group-hover:scale-[1.02]"
					/>
				</div>
			{/if}
			<div class="flex flex-1 flex-col gap-2 p-5">
				{#if eyebrow}<p class="whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-accent-text">{eyebrow}</p>{/if}
				{#if title}<h3 class="min-w-0 break-words text-lg font-semibold leading-snug text-ink">{title}</h3>{/if}
				{#if children}
					{@render children()}
				{:else}
					{#if description}<p class="line-clamp-3 min-w-0 break-words text-sm leading-relaxed text-ink-secondary">{description}</p>{/if}
					{#if meta || actionLabel}
						<div class="mt-auto flex items-center justify-between gap-3 pt-2">
							{#if meta}<span class="min-w-0 break-words text-xs text-ink-tertiary">{meta}</span>{/if}
							{#if actionLabel}
								<button
									type="button"
									onclick={onAction}
									class="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-accent-text transition hover:text-accent active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
								>
									{actionLabel}
									{#if external}
										<ArrowUpRight class="size-3.5" aria-hidden="true" />
									{:else}
										<ChevronRight class="size-3.5" aria-hidden="true" />
									{/if}
								</button>
							{/if}
						</div>
					{/if}
				{/if}
			</div>
		</div>
	</article>
{:else}
	<article
		class="group flex w-full flex-col overflow-hidden border border-line-subtle bg-canvas shadow-sm transition hover:shadow-md {radius === '8' ? 'rounded-[var(--sida-radius-sm)]' : 'rounded-[var(--sida-radius-xs)]'} {klass}"
	>
		{#if image}
			<div class="aspect-[16/9] overflow-hidden bg-panel transition duration-slow group-hover:scale-[1.02]">
				<div class="relative h-full w-full overflow-hidden">
					<img
						src={image}
						{alt}
						loading="lazy"
						class="absolute inset-0 h-full w-full object-cover"
						style="object-position: {imageFocusX}% {imageFocusY}%; transform: scale({imageZoom}); transform-origin: {imageFocusX}% {imageFocusY}%;"
					/>
				</div>
			</div>
		{/if}
		<div class="flex flex-1 flex-col {density === 'compact' ? 'gap-1.5 p-4' : 'gap-2 p-5'}">
			<div class="flex items-center justify-between gap-3">
				{#if eyebrow}<p class="min-w-0 truncate whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-accent-text">{eyebrow}</p>{/if}
				{#if density === 'standard' && badgeLabel}
					<span class="max-w-[50%] shrink-0 truncate whitespace-nowrap rounded-[var(--sida-radius-xs)] bg-accent-subtle px-2 py-0.5 text-xs font-medium text-accent-text">{badgeLabel}</span>
				{/if}
			</div>
			{#if title}<h3 class="{density === 'compact' ? 'text-[15px]' : 'text-lg'} min-w-0 font-semibold leading-snug break-words text-ink">{title}</h3>{/if}
			{#if children}
				{@render children()}
			{:else}
				{#if description}<p class="line-clamp-2 min-w-0 break-words text-sm leading-relaxed text-ink-secondary">{description}</p>{/if}
				{#if meta || actionLabel}
					<div class="mt-auto flex items-center justify-between gap-3 {density === 'standard' ? 'border-t border-line-subtle pt-3' : 'pt-2'}">
						{#if meta}<span class="min-w-0 break-words text-xs text-ink-tertiary">{meta}</span>{/if}
						{#if actionLabel}
							<button
								type="button"
								onclick={onAction}
								class="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-accent-text transition hover:text-accent active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
							>
								{actionLabel}
								{#if external}
									<ArrowUpRight class="size-3.5" aria-hidden="true" />
								{:else}
									<ChevronRight class="size-3.5" aria-hidden="true" />
								{/if}
							</button>
						{/if}
					</div>
				{/if}
			{/if}
		</div>
	</article>
{/if}
