<script lang="ts">
	import { ChevronRight, ArrowUpRight } from '@lucide/svelte';
	import PropBar from '../_shared/PropBar.svelte';
	import { cardFixture } from './_shared/cardFixture';
	import MediaFrame from './_shared/MediaFrame.svelte';

	interface Props {
		radius?: '4' | '8';
		density?: 'standard' | 'compact';
		image?: string;
		alt?: string;
		eyebrow?: string;
		title?: string;
		description?: string;
		meta?: string;
		actionLabel?: string;
		/** external/new-context destination uses an up-right arrow; internal nav uses a chevron */
		external?: boolean;
		/** image framing: focal point (0–100 each) and crop zoom (1–3) */
		imageFocusX?: number;
		imageFocusY?: number;
		imageZoom?: number;
		class?: string;
	}

	let {
		radius = '4',
		density = 'standard',
		image = cardFixture.image,
		alt = cardFixture.alt,
		eyebrow = cardFixture.eyebrow,
		title = cardFixture.title,
		description = cardFixture.description,
		meta = cardFixture.meta,
		actionLabel = cardFixture.actionLabel,
		external = false,
		imageFocusX = 50,
		imageFocusY = 50,
		imageZoom = 1,
		class: klass = ''
	}: Props = $props();

	const radiusOptions = [
		{ value: '4', label: '4px' },
		{ value: '8', label: '8px' }
	];
	const densityOptions = [
		{ value: 'standard', label: 'Standard' },
		{ value: 'compact', label: 'Compact' }
	];
</script>

<article
	class="group flex w-full flex-col overflow-hidden border border-line-subtle bg-canvas shadow-sm transition hover:shadow-md {radius === '8' ? 'rounded-[8px]' : 'rounded-[4px]'} {klass}"
>
	<div class="aspect-[16/9] overflow-hidden bg-panel transition duration-300 group-hover:scale-[1.02]">
		<MediaFrame {image} {alt} focusX={imageFocusX} focusY={imageFocusY} zoom={imageZoom} />
	</div>
	<div class="flex flex-1 flex-col {density === 'compact' ? 'gap-1.5 p-4' : 'gap-2 p-5'}">
		<div class="flex items-center justify-between gap-3">
			<p class="text-xs font-semibold uppercase tracking-wide text-accent-text">{eyebrow}</p>
			{#if density === 'standard'}
				<span class="rounded-[4px] bg-accent-subtle px-2 py-0.5 text-xs font-medium text-accent-text">New</span>
			{/if}
		</div>
		<h3 class="{density === 'compact' ? 'text-[15px]' : 'text-lg'} font-semibold leading-snug text-ink">{title}</h3>
		<p class="line-clamp-2 text-sm leading-relaxed text-ink-secondary">{description}</p>
		{#if density === 'standard'}
			<div class="mt-auto flex items-center justify-between gap-3 border-t border-line-subtle pt-3">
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
		{:else}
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
		{/if}
	</div>
	<div class="flex flex-wrap items-center gap-2 border-t border-line-subtle bg-panel px-4 py-2">
		<PropBar label="Radius" options={radiusOptions} value={radius} onchange={(v) => (radius = v as '4' | '8')} />
		<PropBar label="Density" options={densityOptions} value={density} onchange={(v) => (density = v as 'standard' | 'compact')} />
	</div>
</article>