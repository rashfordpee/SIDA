<script lang="ts">
	import { Inbox } from '@lucide/svelte';

	interface Props {
		title?: string;
		description?: string;
		actionLabel?: string;
		class?: string;
	}

	let {
		title = 'No rows to show',
		description = '',
		actionLabel = 'Clear filter',
		class: klass = ''
	}: Props = $props();

	let cleared = $state(false);
</script>

<div class="flex w-full items-center justify-between gap-3 rounded-[4px] border border-dashed border-line-default bg-panel px-4 py-3 {klass}">
	<div class="flex min-w-0 items-center gap-3">
		<span aria-hidden="true" class="flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-elevated text-ink-tertiary">
			<Inbox class="size-4" />
		</span>
		<p class="min-w-0 truncate text-sm text-ink-secondary">
			{title}
			{#if description}<span class="text-ink-tertiary"> — {description}</span>{/if}
		</p>
	</div>
	{#if !cleared && actionLabel}
		<button
			type="button"
			onclick={() => (cleared = true)}
			class="shrink-0 text-sm font-semibold text-accent-text transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			{actionLabel}
		</button>
	{/if}
</div>