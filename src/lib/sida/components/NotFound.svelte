<script lang="ts">
	import notFoundElement from '../assets/404.svg';
	import { ArrowLeft } from '@lucide/svelte';

	interface Props {
		/** The heading */
		title?: string;
		/** The explanation */
		description?: string;
		/** The action button label */
		actionLabel?: string;
		/** Runs when the action is pressed */
		onAction?: () => void;
		/** Illustration image URL (defaults to the bundled 404 asset) */
		imageSrc?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		title = 'Page not found',
		description = 'The page you’re looking for doesn’t exist or has moved.',
		actionLabel = 'Back to home',
		onAction,
		imageSrc = notFoundElement,
		class: klass = ''
	}: Props = $props();
</script>

<div
	class="flex w-full flex-col items-center justify-center gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel px-6 py-14 text-center {klass}"
>
	<img src={imageSrc} alt="" class="h-auto w-full max-w-[200px]" aria-hidden="true" />
	<h3 class="text-lg font-semibold text-ink">{title}</h3>
	<p class="max-w-sm text-sm leading-relaxed text-ink-tertiary">{description}</p>
	{#if onAction}
		<div class="mt-3">
			<button
				type="button"
				onclick={onAction}
				class="inline-flex min-h-11 items-center gap-2 rounded-[var(--sida-radius-xs)] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<ArrowLeft class="size-4" aria-hidden="true" />
				{actionLabel}
			</button>
		</div>
	{/if}
</div>
