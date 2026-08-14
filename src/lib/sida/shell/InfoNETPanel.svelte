<script lang="ts">
	import { PanelRightClose } from 'lucide-svelte';
	import { activeProduct } from './appstate';
	import { sidaSettings } from '$lib/sida/foundation/stores';
	import InfoNETCard from '$lib/sida/components/InfoNETCard.svelte';
	import type { InfoNetKind } from '$lib/sida/config/types';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	const product = $derived($activeProduct);

	let channel = $state<'all' | InfoNetKind>('all');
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

<aside class="flex h-full w-full flex-col overflow-hidden border-l border-line-subtle bg-panel {klass}" aria-label="InfoNET">
	<div class="flex shrink-0 items-center gap-2 border-b border-line-subtle px-3 py-3">
		<h2 class="text-sm font-bold text-ink">InfoNET</h2>
		<span class="rounded-full bg-accent-subtle px-2 py-1 text-xs font-semibold text-accent-text">{unread} new</span>

		<div class="ml-auto">
			<button
				type="button"
				title="Collapse InfoNET"
				aria-label="Collapse InfoNET"
				onclick={() => sidaSettings.update((s) => ({ ...s, infoNetExpanded: !s.infoNetExpanded }))}
				class="flex size-11 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<PanelRightClose size={18} />
			</button>
		</div>
	</div>

	<div class="flex shrink-0 gap-1 border-b border-line-subtle px-3 pt-2 pb-2">
		{#each tabs as tab (tab.id)}
			<button
				type="button"
				onclick={() => (channel = tab.id)}
				aria-pressed={channel === tab.id}
				class="rounded-full px-3 py-1 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {channel === tab.id ? 'bg-accent-subtle text-accent-text' : 'text-ink-tertiary hover:bg-elevated hover:text-ink'}">{tab.label}</button>
		{/each}
	</div>

	<div class="flex-1 space-y-3 overflow-y-auto overscroll-y-contain p-3">
		{#if list.length > 0}
			{#each list as item (item.id)}
				<InfoNETCard
					kind={item.kind}
					headline={item.headline}
					summary={item.summary}
					timestamp={item.timestamp}
					read={item.read}
					actionLabel={item.actionLabel}
				/>
			{/each}
		{:else}
			<p class="px-2 py-6 text-center text-sm text-ink-tertiary">Nothing in this channel.</p>
		{/if}
	</div>
</aside>