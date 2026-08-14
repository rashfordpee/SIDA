<script lang="ts">
	import { ArrowLeft } from 'lucide-svelte';
	import { activeProduct } from './appstate';
	import InfoNETCard from '$lib/sida/components/InfoNETCard.svelte';
	import type { InfoNetKind } from '$lib/sida/config/types';
	import type { InfoNetChannel } from './appstate';

	interface Props {
		defaultChannel?: InfoNetChannel;
		oncommand?: (command: string) => void;
		onback?: () => void;
		class?: string;
	}

	let { defaultChannel = 'all', oncommand, onback, class: klass = '' }: Props = $props();

	const product = $derived($activeProduct);

	let channel = $state<'all' | InfoNetKind>('all');
	$effect(() => {
		channel = defaultChannel;
	});
	let list = $derived(
		channel === 'all'
			? product.infoNet.items
			: product.infoNet.items.filter((i) => i.kind === channel)
	);
	const unread = $derived(product.infoNet.items.filter((i) => !i.read).length);

	const tabs: Array<{ id: 'all' | InfoNetKind; label: string }> = [
		{ id: 'all', label: 'All' },
		{ id: 'news', label: 'News' },
		{ id: 'notice', label: 'Notices' },
		{ id: 'alert', label: 'Alerts' }
	];
</script>

<div class="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-y-auto overscroll-y-contain px-gutter py-6 md:px-8 {klass}">
	<div class="mx-auto w-full max-w-3xl">
		<div class="flex items-start gap-3">
			{#if onback}
				<button
					type="button"
					aria-label="Back to where you were"
					onclick={onback}
					class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<ArrowLeft size={20} />
				</button>
			{/if}
			<div class="min-w-0">
				<h1 class="text-lg font-bold text-ink">InfoNET</h1>
				<p class="mt-2 text-sm text-ink-secondary">Updates, notices and alerts for {product.name}.{unread > 0 ? ` ${unread} unseen.` : ''}</p>
			</div>
		</div>

		<div class="mt-4 flex shrink-0 justify-center gap-1">
			{#each tabs as tab (tab.id)}
				<button
					type="button"
					onclick={() => (channel = tab.id)}
					aria-pressed={channel === tab.id}
					class="rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {channel === tab.id ? 'bg-accent-subtle text-accent-text' : 'text-ink-tertiary hover:bg-elevated hover:text-ink'}">{tab.label}</button>
			{/each}
		</div>

		<div class="mt-6 space-y-3">
			{#if list.length > 0}
				{#each list as item (item.id)}
					<InfoNETCard
						kind={item.kind}
						headline={item.headline}
						summary={item.summary}
						timestamp={item.timestamp}
						read={item.read}
						actionLabel={item.actionLabel}
						onaction={() => oncommand?.(item.action ?? '')}
					/>
				{/each}
			{:else}
				<div class="flex flex-col items-center gap-2 px-4 py-10 text-center">
					<p class="text-sm font-medium text-ink">Nothing in this channel.</p>
					<button type="button" onclick={() => (channel = 'all')} class="text-sm font-semibold text-accent-text hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">Show all</button>
				</div>
			{/if}
		</div>
	</div>
</div>