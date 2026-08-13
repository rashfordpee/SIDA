<script lang="ts">
	import { ArrowUpRight } from 'lucide-svelte';
	import type { Snippet } from 'svelte';

	export type InfoNetKind = 'news' | 'notice' | 'alert';

	interface Props {
		kind: InfoNetKind;
		headline: string;
		summary?: string;
		timestamp: string;
		read?: boolean;
		actionLabel?: string;
		action?: Snippet;
		onaction?: () => void;
		class?: string;
	}

	let {
		kind,
		headline,
		summary = '',
		timestamp,
		read = false,
		actionLabel = '',
		action,
		onaction,
		class: klass = ''
	}: Props = $props();

	const kindLabel: Record<InfoNetKind, string> = {
		news: 'News',
		notice: 'Notice',
		alert: 'Alert'
	};
</script>

<article
	class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4 transition hover:border-line-strong {kind === 'alert' ? 'border-danger-subtle bg-danger-subtle/30' : ''} {!read ? 'bg-accent-subtle/40' : ''} {klass}"
	aria-label={headline}
>
	<div class="flex items-center justify-between gap-2">
		<p class="flex items-center gap-2 text-xs text-ink-tertiary">
			<span class="font-medium text-ink-secondary">{kindLabel[kind]}</span>
			<span aria-hidden="true" class="size-1 shrink-0 rounded-full bg-ink-tertiary/60"></span>
			<span>{timestamp}</span>
		</p>
		{#if !read}
			<span class="flex items-center gap-1 text-xs font-medium text-accent-text">
				<span aria-hidden="true" class="size-2 rounded-full bg-accent"></span>
				<span class="sr-only">Unread</span>
			</span>
		{/if}
	</div>
	<h3 class="mt-2 text-sm font-semibold text-ink">{headline}</h3>
	{#if summary}<p class="mt-1 text-sm text-ink-secondary">{summary}</p>{/if}
	{#if action || actionLabel}
		<div class="mt-3">
			{#if action}
				{@render action()}
			{:else}
				<button
					type="button"
					onclick={onaction}
					class="inline-flex items-center gap-1 text-xs font-semibold text-accent-text transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					{actionLabel}
					<ArrowUpRight size={13} />
				</button>
			{/if}
		</div>
	{/if}
</article>