<script lang="ts">
	import { CircleAlert, RefreshCw, X } from '@lucide/svelte';
	import type { IconComponent } from '../config/types';

	interface Props {
		/** The error heading */
		title?: string;
		/** What happened, plainly */
		description?: string;
		/** The action button label (often Retry) */
		actionLabel?: string;
		/** Action button icon (defaults to RefreshCw; null hides the icon) */
		actionIcon?: IconComponent | null;
		/** Filled block or outlined box */
		surface?: 'filled' | 'outlined';
		/** Shows the dismiss control and allows dismissing (default true) */
		dismissible?: boolean;
		/** Runs when the action is pressed */
		onAction?: () => void;
		/** Runs when dismissed */
		onDismiss?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		title = 'This section could not be loaded',
		description = 'The latest activity failed to sync. Your saved work is safe — you can retry, or continue with what is shown.',
		actionLabel = 'Retry',
		actionIcon: ActionIcon = RefreshCw,
		surface = 'filled',
		dismissible = true,
		onAction,
		onDismiss,
		class: klass = ''
	}: Props = $props();

	let dismissed = $state(false);
</script>

{#if !dismissible || !dismissed}
	<div
		role="alert"
		class="flex w-full items-start gap-3 rounded-[var(--sida-radius-xs)] px-4 py-3 {klass} {surface === 'outlined'
			? 'border border-danger bg-canvas'
			: 'border border-danger bg-danger-subtle'}"
	>
		<span aria-hidden="true" class="mt-0.5 shrink-0 text-danger"><CircleAlert class="size-4" /></span>
		<div class="min-w-0 flex-1">
			<p class="text-sm font-semibold text-ink">{title}</p>
			{#if description}<p class="mt-0.5 text-sm leading-relaxed text-ink-secondary">{description}</p>{/if}
			{#if actionLabel && onAction}
				<button
					type="button"
					onclick={onAction}
					class="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-danger transition hover:opacity-80 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					{#if ActionIcon}<ActionIcon class="size-3.5" aria-hidden="true" />{/if}
					{actionLabel}
				</button>
			{/if}
		</div>
		{#if dismissible}
			<button
				type="button"
				aria-label="Dismiss error"
				onclick={() => {
					dismissed = true;
					onDismiss?.();
				}}
				class="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-elevated hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<X class="size-4" aria-hidden="true" />
			</button>
		{/if}
	</div>
{/if}
