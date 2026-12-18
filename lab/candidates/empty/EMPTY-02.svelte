<script lang="ts">
	import { FolderOpen } from '@lucide/svelte';

	interface Props {
		title?: string;
		description?: string;
		actionLabel?: string;
		class?: string;
	}

	let {
		title = 'Nothing here yet',
		description = 'This area stays quiet until there is something to show. It will appear here when it arrives.',
		actionLabel = '',
		class: klass = ''
	}: Props = $props();
</script>

<div class="flex w-full flex-col items-center justify-center gap-3 rounded-[8px] border border-line-subtle bg-canvas px-6 py-12 text-center {klass}">
	<span aria-hidden="true" class="flex size-12 items-center justify-center rounded-full bg-accent-subtle text-accent-text">
		<FolderOpen class="size-5" />
	</span>
	<h3 class="text-base font-semibold text-ink">{title}</h3>
	{#if description}
		<p class="max-w-xs text-sm leading-relaxed text-ink-tertiary">{description}</p>
	{/if}
	{#if actionLabel}
		<button
			type="button"
			class="mt-1 inline-flex items-center gap-1.5 rounded-[4px] bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			{actionLabel}
		</button>
	{/if}
</div>