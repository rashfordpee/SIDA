<script lang="ts">
	import { ArrowLeft, RotateCcw, WifiOff } from '@lucide/svelte';
	import type { IconComponent } from '../config/types';

	interface Props {
		/** The heading */
		title?: string;
		/** What happened, plainly */
		description?: string;
		/** The main action label (usually Retry) */
		primaryLabel?: string;
		/** The second action label (usually Go back) */
		secondaryLabel?: string;
		/** Runs when the main action is pressed */
		onPrimary?: () => void;
		/** Runs when the second action is pressed */
		onSecondary?: () => void;
		/** Icon shown above the message (defaults to WifiOff) */
		icon?: IconComponent;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		title = 'This page could not be loaded',
		description = 'We couldn’t reach the records for this section. Check your connection and try again — nothing on this page has changed.',
		primaryLabel = 'Reload page',
		secondaryLabel = 'Back to home',
		onPrimary,
		onSecondary,
		icon: Icon = WifiOff,
		class: klass = ''
	}: Props = $props();
</script>

<div
	role="alert"
	class="flex w-full flex-col items-center justify-center gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel px-6 py-14 text-center {klass}"
>
	<span aria-hidden="true" class="flex size-12 items-center justify-center rounded-full bg-elevated text-ink-tertiary">
		<Icon class="size-5" />
	</span>
	<h3 class="text-lg font-semibold text-ink">{title}</h3>
	<p class="max-w-sm text-sm leading-relaxed text-ink-tertiary">{description}</p>
	<div class="mt-3 flex flex-wrap items-center justify-center gap-2">
		{#if onPrimary}
			<button
				type="button"
				onclick={onPrimary}
				class="inline-flex min-h-11 items-center gap-2 rounded-[var(--sida-radius-xs)] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<RotateCcw class="size-4" aria-hidden="true" />
				{primaryLabel}
			</button>
		{/if}
		{#if onSecondary}
			<button
				type="button"
				onclick={onSecondary}
				class="inline-flex min-h-11 items-center gap-2 rounded-[var(--sida-radius-xs)] px-4 text-sm font-medium text-ink-secondary transition hover:bg-elevated hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<ArrowLeft class="size-4" aria-hidden="true" />
				{secondaryLabel}
			</button>
		{/if}
	</div>
</div>
