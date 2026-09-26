<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		description?: string;
		help?: string;
		action?: Snippet;
		children: Snippet;
		class?: string;
	}

	let { title, description = '', help = '', action, children, class: klass = '' }: Props = $props();
</script>

<section class="overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-canvas {klass}">
	<header class="flex flex-wrap items-start justify-between gap-3 border-b border-line-subtle px-5 py-4">
		<div class="min-w-0">
			<h3 class="text-[15px] font-semibold text-ink">{title}</h3>
			{#if description}<p class="mt-1 max-w-prose text-sm leading-relaxed text-ink-tertiary">{description}</p>{/if}
		</div>
		{#if action}<div class="shrink-0">{@render action()}</div>{/if}
	</header>

	<div class="px-5 py-4">
		{@render children()}
	</div>

	{#if help}
		<p class="border-t border-line-subtle px-5 py-3 text-xs text-ink-tertiary">{help}</p>
	{/if}
</section>