<script lang="ts">
	import { ACTION_IDS, parseInfoNetBody } from './parseInfoNetBody';
	import ActionButton from './ActionButton.svelte';
	import Callout from './Callout.svelte';

	interface Props {
		body: string;
		/** receives the resolved command string (same path as InfoNET actions today) */
		onaction?: (command: string) => void;
		class?: string;
	}

	let { body, onaction, class: klass = '' }: Props = $props();

	const segments = $derived(parseInfoNetBody(body));
</script>

<div class="flex flex-col gap-3 text-sm leading-relaxed text-ink-secondary {klass}">
	{#each segments as seg, i (i)}
		{#if seg.type === 'markdown'}
			<div class="infonet-md">{@html seg.html}</div>
		{:else if seg.type === 'action'}
			<div>
				<ActionButton
					label={seg.label}
					variant={seg.variant}
					onaction={() => onaction?.(ACTION_IDS[seg.action])}
				/>
			</div>
		{:else if seg.type === 'callout'}
			<Callout tone={seg.tone} html={seg.html} />
		{:else if seg.type === 'image'}
			<figure class="overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-elevated">
				<img
					src={seg.src}
					alt={seg.alt}
					loading="lazy"
					class="h-auto max-h-[24rem] w-full object-cover"
					onerror={(e) => {
						(e.currentTarget.closest('figure') as HTMLElement | null)?.remove();
					}}
				/>
			</figure>
		{:else}
			<p>
				<a
					href={seg.href}
					class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					{@html seg.text}
				</a>
			</p>
		{/if}
	{/each}
</div>

<!-- Markdown output is injected via {@html}; style it with SIDA tokens rather
     than utility classes the raw HTML can't carry. -->
<style>
	.infonet-md :global(p) {
		margin: 0 0 0.5rem;
	}
	.infonet-md :global(p:last-child) {
		margin-bottom: 0;
	}
	.infonet-md :global(h1),
	.infonet-md :global(h2),
	.infonet-md :global(h3),
	.infonet-md :global(h4) {
		margin: 0.75rem 0 0.375rem;
		color: var(--sida-text-primary);
		font-weight: 600;
		line-height: 1.3;
	}
	.infonet-md :global(h1) {
		font-size: 1.125rem;
	}
	.infonet-md :global(h2) {
		font-size: 1rem;
	}
	.infonet-md :global(h3),
	.infonet-md :global(h4) {
		font-size: 0.9375rem;
	}
	.infonet-md :global(a) {
		color: var(--sida-product-accent-text);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 2px;
	}
	.infonet-md :global(ul),
	.infonet-md :global(ol) {
		margin: 0 0 0.5rem;
		padding-left: 1.25rem;
	}
	.infonet-md :global(ul) {
		list-style: disc;
	}
	.infonet-md :global(ol) {
		list-style: decimal;
	}
	.infonet-md :global(li) {
		margin: 0.125rem 0;
	}
	.infonet-md :global(strong) {
		color: var(--sida-text-primary);
		font-weight: 600;
	}
	.infonet-md :global(blockquote) {
		margin: 0.5rem 0;
		border-left: 3px solid var(--sida-border-default);
		padding-left: 0.75rem;
		color: var(--sida-text-tertiary);
	}
	.infonet-md :global(code) {
		border-radius: var(--sida-radius-xs);
		background: var(--sida-surface-elevated);
		padding: 0.1rem 0.3rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.8125rem;
	}
	.infonet-md :global(hr) {
		margin: 0.75rem 0;
		border-color: var(--sida-border-subtle);
	}
</style>
