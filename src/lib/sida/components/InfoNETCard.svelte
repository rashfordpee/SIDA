<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import type { Snippet } from 'svelte';

	export type InfoNetKind = 'news' | 'notice' | 'alert';

	interface Props {
		/** Which kind of item it is */
		kind: InfoNetKind;
		/** The card headline */
		headline: string;
		/** One-line preview text */
		summary?: string;
		/** Time text (replaced by the deadline cue when set) */
		timestamp: string;
		/** deadline cue text (from formatDeadline) — replaces the timestamp slot when set */
		deadlineText?: string;
		/** Tone of the deadline cue: accent or warning */
		deadlineTone?: 'accent' | 'warning';
		/** Whether it already looks read */
		read?: boolean;
		/** Override labels for the InfoNET kinds */
		kindLabels?: Partial<Record<InfoNetKind, string>>;
		/** Shows an unread dot when the card is unread */
		unreadDot?: boolean;
		/** Label for the inline card action */
		actionLabel?: string;
		/** Custom inline action snippet (overrides actionLabel) */
		action?: Snippet;
		/** Runs when the card action is pressed */
		onaction?: () => void;
		/** makes the whole card a keyboard-accessible action (used by the desktop panel) */
		onclick?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		kind,
		headline,
		summary = '',
		timestamp,
		deadlineText = '',
		deadlineTone = 'accent',
		read = false,
		kindLabels = {},
		unreadDot = false,
		actionLabel = '',
		action,
		onaction,
		onclick,
		class: klass = ''
	}: Props = $props();

	const defaultKindLabels: Record<InfoNetKind, string> = {
		news: 'News',
		notice: 'Notice',
		alert: 'Alert'
	};
	const resolvedLabels = $derived({ ...defaultKindLabels, ...kindLabels });

	const cardClass = $derived(
		'relative rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4 transition hover:border-line-strong ' +
			(kind === 'alert' ? 'border-danger-subtle bg-danger-subtle-30 ' : '') +
			klass
	);
</script>

{#snippet body()}
	<div class="flex items-center justify-between gap-2">
		<p class="flex items-center gap-2 text-xs text-ink-tertiary">
			<span class="font-medium text-ink-secondary">{resolvedLabels[kind]}</span>
			<span aria-hidden="true">·</span>
			{#if deadlineText}
				<span class="font-semibold {deadlineTone === 'warning' ? 'text-warning' : 'text-accent-text'}">{deadlineText}</span>
			{:else}
				<span>{timestamp}</span>
			{/if}
		</p>
		{#if !read && unreadDot}
			<span class="flex items-center gap-1 text-xs font-medium text-accent-text">
				<span aria-hidden="true" class="size-2 rounded-full bg-accent"></span>
				<span class="sr-only">Unread</span>
			</span>
		{/if}
	</div>
	<h3 class="mt-2 text-sm font-semibold text-ink">{headline}</h3>
	{#if summary}<p class="mt-1 text-sm text-ink-secondary">{summary}</p>{/if}
	{#if action || actionLabel}
		<div class="relative z-10 mt-3">
			{#if action}
				{@render action()}
			{:else}
				<button
					type="button"
					onclick={onaction}
					class="inline-flex items-center gap-1 text-xs font-semibold text-accent-text transition hover:text-accent active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					{actionLabel}
					<ArrowUpRight size={13} />
				</button>
			{/if}
		</div>
	{/if}
{/snippet}

<article class="{cardClass}" aria-label={headline}>
	{@render body()}
	{#if onclick}
		<button
			type="button"
			onclick={onclick}
			aria-label={headline}
			tabindex="0"
			class="absolute inset-0 z-0 rounded-[var(--sida-radius-sm)] active:bg-state-hover/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		></button>
	{/if}
</article>