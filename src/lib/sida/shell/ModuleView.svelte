<script lang="ts">
	import type { Snippet } from 'svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import { goToView } from './appstate';

	interface Props {
		title: string;
		description?: string;
		empty?: boolean;
		children?: Snippet;
		class?: string;
	}

	let {
		title,
		description = '',
		empty = false,
		children,
		class: klass = ''
	}: Props = $props();
</script>

<div class="flex min-h-0 w-full min-w-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-y-contain px-gutter py-6 [scrollbar-gutter:stable] md:px-8 {klass}">
	<div>
		<h1 class="text-lg font-bold text-ink">{title}</h1>
		{#if description}<p class="mt-2 text-sm text-ink-secondary">{description}</p>{/if}
	</div>

	{#if empty}
		<EmptyState title={`No ${title.toLowerCase()} yet`} description={description}>
			{#snippet action()}
				<Button variant="primary" onclick={() => goToView('home')}>Back to command centre</Button>
			{/snippet}
		</EmptyState>
	{:else if children}
		{@render children()}
	{:else}
		<EmptyState title={title} description={description}>
			{#snippet action()}
				<Button variant="primary" onclick={() => goToView('home')}>Back to command centre</Button>
			{/snippet}
		</EmptyState>
	{/if}
</div>