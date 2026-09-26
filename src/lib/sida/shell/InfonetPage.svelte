<script lang="ts">
	import { fade } from 'svelte/transition';
	import { activeProduct, appState, isInfoNetItemRead, markInfoNetRead } from './appstate';
	import { customerEntries, infonetEntries } from '$lib/sida/infonet/infonetStore';
	import { formatDeadline } from '$lib/sida/foundation/format';
	import InfoNetBody from '$lib/sida/infonet/InfoNetBody.svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import InfoNETCard from '$lib/sida/components/InfoNETCard.svelte';
	import type { InfoNetKind } from '$lib/sida/config/types';
	import type { InfoNetChannel } from './appstate';

	interface Props {
		defaultChannel?: InfoNetChannel;
		parent?: string | null;
		itemId?: string | null;
		oncommand?: (command: string) => void;
		onback?: () => void;
		onopenitem?: (id: string, channel: InfoNetChannel) => void;
		onbacklist?: () => void;
		class?: string;
	}

	let {
		defaultChannel = 'all',
		parent = null,
		itemId = null,
		oncommand,
		onback,
		onopenitem,
		onbacklist,
		class: klass = ''
	}: Props = $props();

	const product = $derived($activeProduct);
	const viewed = $derived($appState.viewedInfoNetIds);
	const items = $derived(customerEntries($infonetEntries, product.id));

	// Desktop vs mobile determines the detail Back target. Tailwind's `lg:`
	// breakpoint is the default 1024px — mirror it via matchMedia (same pattern
	// as InfoNetEdgeTab's reduced-motion probe).
	let isDesktop = $state(false);
	$effect(() => {
		if (typeof window === 'undefined') return;
		const mq = window.matchMedia('(min-width: 1024px)');
		isDesktop = mq.matches;
		const onChange = () => (isDesktop = mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	const detailOrigin = $derived($appState.infonetDetailOrigin);
	// Desktop + panel-origin detail backs out of the focused workspace straight
	// to the previous Mainframe and restores the panel. Everything else (mobile,
	// or a detail opened from the InfoNET page itself) backs into the channel list.
	const detailBacksToMainframe = $derived(isDesktop && detailOrigin === 'panel');

	let channel = $state<'all' | InfoNetKind>('all');
	$effect(() => {
		channel = defaultChannel;
	});
	let list = $derived(
		channel === 'all' ? items : items.filter((i) => i.kind === channel)
	);

	const detail = $derived(itemId ? items.find((i) => i.id === itemId) ?? null : null);
	const detailCue = $derived(detail ? formatDeadline(detail.deadlineAt) : null);
	const moreInChannel = $derived(
		detail ? items.filter((i) => i.kind === detail.kind && i.id !== detail.id) : []
	);

	// Viewing an item marks it read so unread dots/counts clear afterwards.
	$effect(() => {
		if (detail) markInfoNetRead(detail.id);
	});

	const tabs: Array<{ id: 'all' | InfoNetKind; label: string }> = [
		{ id: 'all', label: 'All' },
		{ id: 'news', label: 'News' },
		{ id: 'notice', label: 'Notices' },
		{ id: 'alert', label: 'Alerts' }
	];

	const channelLabel: Record<InfoNetKind, string> = {
		news: 'News',
		notice: 'Notices',
		alert: 'Alerts'
	};

	const kindLabel: Record<InfoNetKind, string> = {
		news: 'News',
		notice: 'Notice',
		alert: 'Alert'
	};
</script>

<div class="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-y-auto overscroll-y-contain px-gutter py-6 [scrollbar-gutter:stable] md:px-8 {klass}">
	<div class="mx-auto w-full {detail ? 'max-w-2xl' : 'max-w-3xl'}">
		{#if detail}
			<div transition:fade={{ duration: 200 }}>
				{#if detailBacksToMainframe && onback}
					<BackNavigation {parent} onclick={onback} />
				{:else if onbacklist}
					<BackNavigation parent="InfoNET" onclick={onbacklist} />
				{/if}

			<p class="text-xs text-ink-tertiary">{detail.priority ? 'Urgent' : kindLabel[detail.kind]} ·
				{#if detailCue}
					<span class="font-semibold {detailCue.tone === 'warning' ? 'text-warning' : 'text-accent-text'}">{detailCue.text}</span>
				{:else}
					{detail.timestamp}
				{/if}
			</p>

			<h1 class="mt-3 text-xl font-bold text-ink">{detail.headline}</h1>

			{#if detail.body}
				<div class="mt-6">
					<InfoNetBody body={detail.body} onaction={(command) => oncommand?.(command)} />
				</div>
			{:else}
				<p class="mt-6 text-sm leading-relaxed text-ink-secondary">{detail.summary}</p>
			{/if}

			{#if detail.action}
				<div class="mt-6">
					<Button variant="primary" onclick={() => oncommand?.(detail.action ?? '')}>
						{detail.actionLabel || 'Continue'}
					</Button>
				</div>
			{/if}

			{#if moreInChannel.length > 0}
				<section class="mt-10">
					<h2 class="text-sm font-semibold text-ink">More in {channelLabel[detail.kind]}</h2>
					<ul class="mt-3 divide-y divide-line-subtle">
						{#each moreInChannel as item (item.id)}
							<li>
								<button
									type="button"
									onclick={() => onopenitem?.(item.id, item.kind)}
									class="flex w-full items-center justify-between gap-3 py-3 text-left text-ink transition hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
								>
									<span class="min-w-0 text-sm font-medium">{item.headline}</span>
									<span class="shrink-0 text-xs text-ink-tertiary">{item.timestamp}</span>
								</button>
							</li>
						{/each}
					</ul>
				</section>
			{/if}
			</div>
		{:else}
			{#if onback}
				<BackNavigation {parent} onclick={onback} />
			{/if}
			<h1 class="text-lg font-bold text-ink">InfoNET</h1>

			<div class="mt-5 flex shrink-0 justify-start gap-1">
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
						{@const itemCue = formatDeadline(item.deadlineAt)}
						<InfoNETCard
							kind={item.kind}
							headline={item.headline}
							summary={item.summary}
							timestamp={item.timestamp}
							deadlineText={itemCue?.text ?? ''}
							deadlineTone={itemCue?.tone === 'warning' ? 'warning' : 'accent'}
							read={isInfoNetItemRead(item, viewed)}
							actionLabel={item.actionLabel}
							onaction={() => oncommand?.(item.action ?? '')}
							onclick={() => onopenitem?.(item.id, item.kind)}
						/>
					{/each}
				{:else}
					<div class="flex flex-col items-center gap-2 px-4 py-10 text-center">
						<p class="text-sm font-medium text-ink">Nothing in this channel.</p>
						<button type="button" onclick={() => (channel = 'all')} class="text-sm font-semibold text-accent-text hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">Show all</button>
					</div>
				{/if}
			</div>
		{/if}
	</div>
</div>