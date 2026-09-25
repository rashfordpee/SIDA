<script lang="ts">
	import { goto } from '$app/navigation';
	import { Pencil, Plus, Trash2 } from 'lucide-svelte';
	import type { PageData } from './$types';
	import Tabs from '$lib/sida/components/Tabs.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Pill from '$lib/sida/components/Pill.svelte';
	import Menu from '$lib/sida/components/Menu.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
	import ConfirmDialog from '$lib/sida/components/ConfirmDialog.svelte';
	import DisintegrationEffect from '$lib/sida/components/DisintegrationEffect.svelte';
	import { relativeTime, formatDeadline } from '$lib/sida/foundation/format';
	import {
		infonetEntries,
		removeEntry,
		type InfoNetEditorKind
	} from '$lib/sida/infonet/infonetStore';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const pid = $derived(data.productId);

	const kindLabel: Record<InfoNetEditorKind, string> = {
		news: 'News',
		notice: 'Notice',
		alert: 'Alert',
		event: 'Event'
	};

	const tabs = [
		{ id: 'all', label: 'All' },
		{ id: 'news', label: 'News' },
		{ id: 'notice', label: 'Notices' },
		{ id: 'alert', label: 'Alerts' },
		{ id: 'event', label: 'Events' }
	];

	let active = $state('all');
	let confirmOpen = $state(false);
	let pendingDeleteId = $state<string | null>(null);
	let disintegratingId = $state<string | null>(null);

	const entries = $derived($infonetEntries[pid] ?? []);
	const list = $derived(active === 'all' ? entries : entries.filter((e) => e.kind === active));

	function toneFor(kind: InfoNetEditorKind) {
		if (kind === 'alert') return 'danger' as const;
		if (kind === 'event') return 'accent' as const;
		if (kind === 'notice') return 'information' as const;
		return 'neutral' as const;
	}

	function stamp(entry: { publishedAt?: string; timestamp: string }): string {
		return entry.publishedAt ? relativeTime(entry.publishedAt) : entry.timestamp;
	}

	function requestDelete(id: string) {
		pendingDeleteId = id;
		confirmOpen = true;
	}

	function confirmedDelete() {
		confirmOpen = false;
		disintegratingId = pendingDeleteId;
	}

	function onDisintegrated(id: string) {
		removeEntry(pid, id);
		disintegratingId = null;
		pendingDeleteId = null;
	}
</script>

<div
	class="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-y-auto overscroll-y-contain px-gutter py-6 [scrollbar-gutter:stable] md:px-8"
>
	<div class="mx-auto w-full max-w-3xl">
		<BackNavigation parent="App" onclick={() => goto('/')} />

		<div class="flex flex-wrap items-start justify-between gap-3">
			<div>
				<h1 class="text-lg font-bold text-ink">InfoNET items</h1>
				<p class="mt-1 text-sm text-ink-secondary">
					Author news, notices, alerts and events for {data.productName}.
				</p>
			</div>
			<div class="hidden lg:block">
				<Button href="/admin/{pid}/new" variant="primary" size="small">
					{#snippet startIcon()}<Plus size={15} aria-hidden="true" />{/snippet}
					Create item
				</Button>
			</div>
		</div>

		<div class="mt-5">
			<Tabs items={tabs} bind:value={active} idPrefix="admin-infonet" label="Filter by type" />
		</div>

		<div class="mt-5">
			{#if list.length > 0}
				<ul class="flex flex-col gap-2">
					{#each list as entry (entry.id)}
						{@const deadlineCue = formatDeadline(entry.deadlineAt)}
						<li>
							<DisintegrationEffect
								trigger={disintegratingId === entry.id}
								onComplete={() => onDisintegrated(entry.id)}
							>
								<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
									<div class="flex flex-wrap items-start justify-between gap-3">
										<div class="min-w-0 flex-1">
											<div class="flex flex-wrap items-center gap-2">
												<Pill tone={toneFor(entry.kind)} size="sm">{kindLabel[entry.kind]}</Pill>
												<span class="text-xs text-ink-tertiary">{stamp(entry)}</span>
												{#if deadlineCue}
													{#if deadlineCue.expired}
														<Pill tone="danger" size="sm">Expired</Pill>
													{:else}
														<span class="text-xs font-semibold {deadlineCue.tone === 'warning' ? 'text-warning' : 'text-accent-text'}">{deadlineCue.text}</span>
													{/if}
												{/if}
												{#if entry.body}
													<span class="text-xs text-ink-tertiary">· MDX body</span>
												{/if}
											</div>
											<p title={entry.headline} class="mt-1.5 truncate text-sm font-semibold text-ink">{entry.headline}</p>
											<p title={entry.summary} class="mt-0.5 truncate text-xs text-ink-tertiary">{entry.summary}</p>
										</div>

										<!-- desktop: inline actions -->
										<div class="hidden shrink-0 items-center gap-1 lg:flex">
											<Button href="/admin/{pid}/{entry.id}" variant="secondary" size="small">
												Edit
											</Button>
											<Button variant="ghost" size="small" onclick={() => requestDelete(entry.id)}>
												Delete
											</Button>
										</div>

										<!-- mobile: collapse into a 3-dot menu -->
										<Menu
											class="lg:hidden"
											menuLabel="Item actions"
											items={[
												{ id: 'edit', label: 'Edit', icon: Pencil },
												{ id: 'delete', label: 'Delete', icon: Trash2, danger: true }
											]}
											onSelect={(id) => (id === 'edit' ? goto(`/admin/${pid}/${entry.id}`) : requestDelete(entry.id))}
										/>
									</div>
								</div>
							</DisintegrationEffect>
						</li>
					{/each}
				</ul>
			{:else}
				<EmptyState
					title="No items in this channel"
					description="Create an item to see it appear here and in the product InfoNET."
				>
					{#snippet action()}
						<Button href="/admin/{pid}/new" variant="primary" size="small">Create item</Button>
					{/snippet}
				</EmptyState>
			{/if}
		</div>
	</div>
</div>

<!-- Mobile create FAB -->
<IconButton
	label="New InfoNET item"
	variant="accent"
	size="large"
	class="fixed right-[max(20px,env(safe-area-inset-right))] bottom-[max(20px,env(safe-area-inset-bottom))] z-30 rounded-full shadow-lg lg:hidden"
	onclick={() => goto(`/admin/${pid}/new`)}
>
	<Plus size={22} aria-hidden="true" />
</IconButton>

<ConfirmDialog
	bind:open={confirmOpen}
	title="Delete this item?"
	description="This removes the item from the Content Editor and the product InfoNET."
	dangerNote="This cannot be undone."
	confirmWord="DELETE"
	confirmLabel="Delete permanently"
	onConfirm={confirmedDelete}
	onCancel={() => (confirmOpen = false)}
/>
