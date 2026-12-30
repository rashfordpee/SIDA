<script lang="ts">
	import { FileText, Download } from '@lucide/svelte';
	import Dialog from '$lib/sida/components/Dialog.svelte';
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import Tabs from '$lib/sida/components/Tabs.svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import Pagination from '$lib/sida/components/Pagination.svelte';
	import { activeChat, filesOpen, filesTab } from './chats';

	/** two rows per page: 3-col image grid → 6, full-width doc rows → 2 */
	const IMAGES_PER_PAGE = 6;
	const DOCS_PER_PAGE = 2;

	let isDesktop = $state(false);
	let page = $state(1);
	/** in-modal large preview (view swap, not a nested dialog) */
	let previewId = $state<string | null>(null);

	// Mirror the Tailwind lg: breakpoint (1024px): modal Dialog on desktop,
	// bottom-sheet Drawer on mobile. One branch mounts at a time so only a
	// single focus trap, Escape handler and aria-modal tree ever exist.
	$effect(() => {
		if (typeof window === 'undefined') return;
		const mq = window.matchMedia('(min-width: 1024px)');
		isDesktop = mq.matches;
		const onChange = () => (isDesktop = mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	const files = $derived($activeChat?.files ?? []);
	const images = $derived(files.filter((f) => f.kind === 'image'));
	const docs = $derived(files.filter((f) => f.kind !== 'image'));

	const perPage = $derived($filesTab === 'images' ? IMAGES_PER_PAGE : DOCS_PER_PAGE);
	const list = $derived($filesTab === 'images' ? images : docs);
	const pageItems = $derived(list.slice((page - 1) * perPage, page * perPage));
	const preview = $derived(previewId ? (images.find((f) => f.id === previewId) ?? null) : null);

	// Reset paging + preview whenever the tab or the file set changes.
	$effect(() => {
		$filesTab;
		files.length;
		page = 1;
		previewId = null;
	});

	function formatSize(bytes?: number): string {
		if (bytes === undefined) return '';
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
		return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
	}
</script>

{#snippet body()}
	<Tabs
		items={[
			{ id: 'images', label: `Images (${images.length})` },
			{ id: 'docs', label: `Docs (${docs.length})` }
		]}
		bind:value={$filesTab}
		idPrefix="chat-files"
		label="File types"
	/>
	<div class="mt-4">
		{#if preview}
			<div>
				<BackNavigation
					parent="Images"
					class="ml-0 mb-1"
					onclick={() => (previewId = null)}
				/>
				<figure class="mt-2">
					<img
						src={preview.url}
						alt={preview.name}
						class="max-h-[50dvh] w-full rounded-[var(--sida-radius-xs)] border border-line-subtle object-contain"
					/>
					<figcaption class="mt-2 truncate text-sm text-ink-secondary" title={preview.name}>
						{preview.name}
					</figcaption>
				</figure>
			</div>
		{:else if $filesTab === 'images'}
			{#if images.length === 0}
				<EmptyState
					title="No images yet"
					description="Images you share in this chat will appear here."
				/>
			{:else}
				<ul class="grid grid-cols-3 gap-2">
					{#each pageItems as file (file.id)}
						<li>
							<button
								type="button"
								title={file.name}
								aria-label={`Preview ${file.name}`}
								onclick={() => (previewId = file.id)}
								class="block aspect-square w-full overflow-hidden rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel transition hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
							>
								<img
									src={file.url}
									alt=""
									aria-hidden="true"
									loading="lazy"
									class="size-full object-cover"
								/>
							</button>
						</li>
					{/each}
				</ul>
				{#if images.length > IMAGES_PER_PAGE}
					<div class="mt-3">
						<Pagination total={images.length} perPage={IMAGES_PER_PAGE} bind:page />
					</div>
				{/if}
			{/if}
		{:else if docs.length === 0}
			<EmptyState
				title="No docs yet"
				description="Documents you share in this chat will appear here."
			/>
		{:else}
			<ul class="flex flex-col gap-2">
				{#each pageItems as file (file.id)}
					<li
						class="flex min-w-0 items-center gap-3 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel px-3 py-2.5"
					>
						<span
							aria-hidden="true"
							class="flex size-9 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] bg-elevated text-ink-tertiary"
						>
							<FileText size={16} />
						</span>
						<a
							href={file.url}
							target="_blank"
							rel="noopener noreferrer"
							title={`${file.name} (opens in a new tab)`}
							class="min-w-0 flex-1 truncate text-sm font-medium text-ink transition hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
						>
							{file.name}
							{#if file.size !== undefined}
								<span class="ml-1 font-normal text-ink-tertiary">{formatSize(file.size)}</span>
							{/if}
						</a>
						<a
							href={file.url}
							download={file.name}
							aria-label={`Download ${file.name}`}
							title={`Download ${file.name}`}
							class="flex size-9 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
						>
							<Download size={16} aria-hidden="true" />
						</a>
					</li>
				{/each}
			</ul>
			{#if docs.length > DOCS_PER_PAGE}
				<div class="mt-3">
					<Pagination total={docs.length} perPage={DOCS_PER_PAGE} bind:page />
				</div>
			{/if}
		{/if}
	</div>
{/snippet}

{#if isDesktop}
	<Dialog bind:open={$filesOpen} title="Files in chat" width="lg" onclose={() => filesOpen.set(false)}>
		{#snippet children()}
			{@render body()}
		{/snippet}
	</Dialog>
{:else}
	<Drawer
		bind:open={$filesOpen}
		title="Files in chat"
		position="bottom"
		onclose={() => filesOpen.set(false)}
	>
		{@render body()}
	</Drawer>
{/if}
