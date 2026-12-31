<script lang="ts">
	import { CircleCheck } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import MediaCopy from './MediaCopy.svelte';

	interface Props {
		/** Small text above the title. */
		eyebrow?: string;
		/** Section heading. */
		title: string;
		/** Supporting paragraph. */
		body?: string;
		/** Short proof points rendered as a check list. */
		bullets?: string[];
		/** Optional single action link/button. */
		action?: { label: string; href: string };
		/** Media side at desktop width; inverted from the hero by default. */
		mediaPosition?: 'left' | 'right';
		/** Optional anchor id applied to the root section. */
		id?: string;
		/** Extra classes on the root section. */
		class?: string;
		/** Arbitrary media: image, video, iframe, or other content. */
		media?: Snippet;
	}

	let {
		eyebrow = '',
		title,
		body = '',
		bullets = [],
		action,
		mediaPosition = 'left',
		id,
		class: klass = '',
		media: mediaSnippet
	}: Props = $props();
</script>

<MediaCopy {id} {mediaPosition} class={klass}>
	{#snippet copy()}
		<div class="max-w-xl">
			{#if eyebrow}
				<p class="text-xs font-semibold uppercase tracking-wide text-accent-text">{eyebrow}</p>
			{/if}
			<h2 class="text-balance text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
				{title}
			</h2>
			{#if body}
				<p class="mt-4 text-pretty text-base leading-relaxed text-ink-secondary md:text-lg">{body}</p>
			{/if}
			{#if bullets.length > 0}
				<ul class="mt-6 flex flex-col gap-2.5">
					{#each bullets as bullet (bullet)}
						<li class="flex items-start gap-2 text-sm leading-relaxed text-ink-secondary">
							<CircleCheck class="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden="true" />
							<span>{bullet}</span>
						</li>
					{/each}
				</ul>
			{/if}
			{#if action}
				<div class="mt-7">
					<Button href={action.href} variant="primary">{action.label}</Button>
				</div>
			{/if}
		</div>
	{/snippet}
	{#snippet media()}
		{@render mediaSnippet?.()}
	{/snippet}
</MediaCopy>
