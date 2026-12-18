<script lang="ts">
	import { ChevronDown } from '@lucide/svelte';
	import type { ContentSection } from '$lib/sida/landing/content/types';

	interface Props {
		/** The sections: { heading, body } each */
		items: ContentSection[];
	}

	let { items }: Props = $props();

	let open = $state<Set<number>>(new Set());

	function toggle(i: number) {
		const next = new Set(open);
		if (next.has(i)) {
			next.delete(i);
		} else {
			next.add(i);
		}
		open = next;
	}
</script>

<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel">
	{#each items as item, i (item.heading)}
		{@const expanded = open.has(i)}
		<div class="{i > 0 ? 'border-t border-line-subtle' : ''}">
			<button
				type="button"
				id={`faq-trigger-${i}`}
				aria-expanded={expanded}
				aria-controls={`faq-panel-${i}`}
				onclick={() => toggle(i)}
				class="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-ink transition hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{item.heading}
				<ChevronDown
					size={16}
					aria-hidden="true"
					class="shrink-0 text-ink-tertiary transition-transform duration-base ease-standard motion-reduce:transition-none {expanded ? 'rotate-180' : ''}"
				/>
			</button>
			<div
				id={`faq-panel-${i}`}
				role="region"
				aria-labelledby={`faq-trigger-${i}`}
				class="grid transition-[grid-template-rows] duration-base ease-standard motion-reduce:transition-none {expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}"
			>
				<div class="overflow-hidden">
					<div class="space-y-3 px-4 pb-4">
						{#each item.body as paragraph (paragraph)}
							<p class="text-base leading-relaxed text-ink-secondary">{paragraph}</p>
						{/each}
					</div>
				</div>
			</div>
		</div>
	{/each}
</div>