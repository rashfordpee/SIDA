<script lang="ts">
	import { SearchX } from '@lucide/svelte';

	interface Props {
		query?: string;
		class?: string;
	}

	let { query = 'invoice', class: klass = '' }: Props = $props();

	let cleared = $state(false);
</script>

<div class="flex w-full flex-col items-center justify-center gap-3 rounded-[4px] border border-line-subtle bg-panel px-6 py-10 text-center {klass}">
	<span aria-hidden="true" class="flex size-10 items-center justify-center rounded-[4px] bg-elevated text-ink-tertiary">
		<SearchX class="size-4" />
	</span>
	<h3 class="text-sm font-semibold text-ink">No results for “{query}”</h3>
	<p class="max-w-xs text-sm leading-relaxed text-ink-tertiary">
		Check the spelling, or try a shorter term. You can also clear the filter to see everything.
	</p>
	{#if !cleared}
		<button
			type="button"
			onclick={() => (cleared = true)}
			class="mt-1 inline-flex min-h-9 items-center rounded-[4px] px-3 text-sm font-semibold text-accent-text transition hover:bg-accent-subtle focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			Clear filters
		</button>
	{/if}
</div>