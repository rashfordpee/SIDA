<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** primary identity line */
		name: string;
		/** secondary metadata line (role · org · identifier) */
		meta?: string;
		/** Leading avatar or icon */
		avatar?: Snippet;
		/** Trailing action slot */
		action?: Snippet;
		/** Extra classes on the root element. */
		class?: string;
	}

	let { name, meta = '', avatar, action, class: klass = '' }: Props = $props();
</script>

<div class="flex items-center gap-3 {klass}">
	{#if avatar}<div class="shrink-0">{@render avatar()}</div>{/if}
	<div class="min-w-0 flex-1">
		<p title={name} class="truncate text-sm font-medium text-ink">{name}</p>
		{#if meta}<p title={meta} class="truncate text-xs text-ink-tertiary">{meta}</p>{/if}
	</div>
	{#if action}<div class="shrink-0">{@render action()}</div>{/if}
</div>
