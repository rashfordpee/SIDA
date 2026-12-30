<script lang="ts">
	import { fade } from 'svelte/transition';
	import CommandComposer from '$lib/sida/components/CommandComposer.svelte';
	import HotAction from '$lib/sida/components/HotAction.svelte';
	import YrkaWorking from '$lib/sida/components/YrkaWorking.svelte';
	import { CornerDownLeft, FileText, ArrowDown } from '@lucide/svelte';
	import { activeProduct } from './appstate';
	import { sidaMemberFirstName } from '$lib/sida/foundation/stores';
	import { iconFor } from '$lib/sida/config/icons';
	import {
		suggestions,
		sectionToken,
		type IntentResult,
		type QuickMenuAction,
		type Suggestion
	} from './intents';
	import {
		conversation,
		contextActions,
		conversationProduct,
		newChatSignal,
		pushUser,
		pushYoureka,
		clearConversation,
		unloadChat
	} from './conversation';
	import ChatTitleBar from './ChatTitleBar.svelte';
	import { createChat, autoTitle, activeChatId, addChatFile, openFiles } from './chats';
	import type { PickedFile } from '$lib/sida/components/CommandComposer.svelte';

	interface Props {
		/** resolve a command into an intent; navigates on workflow/view */
		onresolve: (query: string) => IntentResult;
		busy: boolean;
	}

	let { onresolve, busy = false }: Props = $props();
	const product = $derived($activeProduct);

	// Pending YOUreka reply while a command is processing. Set synchronously in
	// execute(); flushed into the conversation when the busy window closes.
	interface PendingReply {
		text: string | null;
		actions: QuickMenuAction[] | null;
	}
	let pending = $state<PendingReply | null>(null);
	$effect(() => {
		if (busy || !pending) return;
		if (pending.text) pushYoureka(pending.text);
		contextActions.set(pending.actions);
		pending = null;
	});

	// Two Home modes: Idle shows a centred command-entry composition; the first
	// message moves the Mainframe into the Active conversation workspace with the
	// composer in its persistent bottom dock. The thread itself is persisted.
	// Show a soft edge fade on the idle hot-action chip row when content is
	// scrolled out of view, so the hidden swipe region reads as scrollable.
	let chipRowEl = $state<HTMLElement>();
	let chipLeftEdge = $state(false);
	let chipRightEdge = $state(false);
	function updateChipEdges() {
		if (!chipRowEl) return;
		chipLeftEdge = chipRowEl.scrollLeft > 2;
		chipRightEdge = chipRowEl.scrollWidth - chipRowEl.scrollLeft - chipRowEl.clientWidth > 2;
	}
	$effect(() => {
		if (!chipRowEl) return;
		updateChipEdges();
		const ro = new ResizeObserver(() => updateChipEdges());
		ro.observe(chipRowEl);
		return () => ro.disconnect();
	});

	const active = $derived($conversation.length > 0);
	// Default Hot Actions belong to Idle only. In Active state the dock shows
	// contextual actions alone; an empty row renders nothing.
	const activeActions = $derived($contextActions ?? []);

	// Composer draft drives live `/` and `#` autocomplete above the composer.
	let draft = $state('');
	const prefix = $derived(
		draft.trimStart().startsWith('/') ? '/' : draft.trimStart().startsWith('#') ? '#' : null
	);
	const candidates = $derived(prefix ? suggestions(draft, product.id) : []);
	const suggestionsOpen = $derived(candidates.length > 0);

	// Reset a stale conversation when the active product changes.
	$effect(() => {
		const current = product.id;
		if ($conversationProduct !== null && $conversationProduct !== current) {
			clearConversation();
			contextActions.set(null);
		}
		conversationProduct.set(current);
	});

	// New Chat clears the workspace; reset any local composer draft.
	$effect(() => {
		$newChatSignal;
		draft = '';
	});

	// Mobile keyboard offset: lifts the idle composition / command dock above the
	// on-screen keyboard (layout-driven: the region shrinks, nothing is clipped).
	// Only a real keyboard counts — pinch/browser zoom also shrinks the visual
	// viewport, so ignore any shrink that is a zoom (scale > 1 or narrow width).
	let kb = $state(0);
	$effect(() => {
		if (typeof window === 'undefined' || !('visualViewport' in window)) return;
		const vv = window.visualViewport as VisualViewport;
		const update = () => {
			const diff = window.innerHeight - vv.height;
			const zoomed = vv.scale > 1 || vv.width < window.innerWidth - 1;
			kb = diff > 0 && !zoomed ? diff : 0;
		};
		vv.addEventListener('resize', update);
		vv.addEventListener('scroll', update);
		update();
		return () => {
			vv.removeEventListener('resize', update);
			vv.removeEventListener('scroll', update);
		};
	});

	// Arrow keys move focus between composer and autocomplete options; Escape
	// dismisses the listbox (clears the draft). The action keeps the dock free
	// of a static-element a11y warning.
	function dockKeyboard(node: HTMLElement) {
		const onKey = (e: KeyboardEvent) => {
			if (suggestionsOpen) {
				const opts = node.querySelectorAll<HTMLButtonElement>('[role="option"]');
				if (opts && opts.length > 0) {
					if (e.key === 'ArrowDown') {
						e.preventDefault();
						opts[0].focus();
						return;
					}
					if (e.key === 'ArrowUp') {
						e.preventDefault();
						opts[opts.length - 1].focus();
						return;
					}
				}
				if (e.key === 'Escape') {
					e.preventDefault();
					draft = '';
					return;
				}
			}
		};
		node.addEventListener('keydown', onKey);
		return {
			destroy() {
				node.removeEventListener('keydown', onKey);
			}
		};
	}

	// Conversation scrolling: the conversation region is the primary scroll
	// container. New turns auto-scroll only when the reader is already near the
	// bottom; scrolling upward is always respected (no surprise yank-down).
	let convoEl = $state<HTMLElement>();
	let nearBottom = $state(true);
	function onConvoScroll() {
		if (!convoEl) return;
		nearBottom = convoEl.scrollHeight - convoEl.scrollTop - convoEl.clientHeight < 56;
	}
	$effect(() => {
		if ($conversation.length === 0 || !convoEl) return;
		const p = pending;
		requestAnimationFrame(() => {
			if (!nearBottom || !convoEl) return;
			convoEl.scrollTo({ top: convoEl.scrollHeight, behavior: 'smooth' });
		});
	});

	function jumpToLatest() {
		if (!convoEl) return;
		convoEl.scrollTo({ top: convoEl.scrollHeight, behavior: 'smooth' });
	}

	function actionIcon(id: string): string {
		return product.hotActions.find((h) => h.id === id)?.icon ?? 'home';
	}

	function apply(s: Suggestion) {
		draft = '';
		if (s.menu) {
			// Command family: move into the conversation workspace, ask the
			// question, and offer the family's options from the dock.
			pushUser(s.command);
			pushYoureka(`What would you like to do with ${s.menu.title.toLowerCase()}?`);
			contextActions.set(s.menu.items);
			return;
		}
		execute(s.direct ?? s.command, s.label);
	}

	function onFiles(files: PickedFile[]) {
		const id = $activeChatId ?? createChat('Shared files', product.id);
		addChatFile(id, ...files);
		const now = Date.now();
		pushUser(
			'',
			files.map((f) => ({ ...f, id: crypto.randomUUID(), addedAt: now }))
		);
	}

	function execute(command: string, echo: string) {
		const wasIdle = !active;
		if (wasIdle) createChat(autoTitle(echo), product.id);
		pushUser(echo);
		const r = onresolve(command);
		if (r.kind === 'response') {
			// Defer the reply: while the command is processing (busy), the
			// pending YOUreka position shows the YrkaWorking "Tinkering…"
			// indicator; the resolved response lands only when busy clears.
			pending = { text: r.text ?? null, actions: r.actions && r.actions.length > 0 ? r.actions : null };
		}
	}

	function run(query: string) {
		if (!query?.trim()) return;
		const trimmed = query.trim();
		draft = '';
		if (trimmed.startsWith('/') || trimmed.startsWith('#')) {
			const list = suggestions(trimmed, product.id);
			const token = sectionToken(trimmed);
			const exact = list.find((s) => sectionToken(s.command) === token);
			if (exact) {
				apply(exact);
				return;
			}
			if (list.length === 1) {
				apply(list[0]);
				return;
			}
			if (list.length > 1) {
				pushUser(trimmed);
				contextActions.set(
					list.map((s) => ({ id: s.command, label: s.label, command: s.direct ?? s.command }))
				);
				pushYoureka("I don't recognise that command. Here's what's available:");
				return;
			}
			pushUser(trimmed);
			contextActions.set(null);
			pushYoureka("I don't have a command called that. Type / or # to see what you can do.");
			return;
		}
		execute(trimmed, trimmed);
	}
</script>

{#snippet commandSurface()}
	<div use:dockKeyboard>
		{#if suggestionsOpen}
			<div class="mb-3 overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-default bg-panel shadow-md" role="listbox" aria-label="Command suggestions">
				<div class="divide-y divide-line-subtle">
					{#each candidates as s (s.command)}
						<button type="button" role="option" aria-selected="false" onclick={() => apply(s)} class="flex w-full items-center gap-3 px-3 py-3 text-left text-sm text-ink transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">
							<span class="rounded-[var(--sida-radius-xs)] bg-accent-subtle px-2 py-1 font-mono text-xs font-semibold text-accent-text">{s.command}</span>
							<span class="min-w-0 flex-1 truncate">{s.label}</span>
							<CornerDownLeft size={15} aria-hidden="true" class="shrink-0 text-ink-tertiary" />
						</button>
					{/each}
				</div>
			</div>
		{/if}
		<CommandComposer bind:value={draft} submitting={busy} onsubmit={run} {onFiles} />
	</div>
{/snippet}

{#if !active}
	<!-- Idle: dead-centred command-entry composition. -->
	<div class="flex min-h-0 flex-1 w-full min-w-0 flex-col overflow-hidden">
		<div
			class="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain px-gutter [scrollbar-gutter:stable] md:px-8"
			style="margin-bottom: {kb}px"
		>
			<div class="grid min-h-full w-full min-w-0 grid-cols-[minmax(0,1fr)] place-items-center py-10">
				<div class="w-full min-w-0 text-center">
					<h1 class="text-2xl font-bold text-ink">
						{#if $sidaMemberFirstName}What will you be doing today, {$sidaMemberFirstName}?{:else}What will you be doing today?{/if}
					</h1>

					<div class="mx-auto mt-8 w-full max-w-[46rem]">
						<div class="text-left">{@render commandSurface()}</div>
						<div class="relative mt-3 text-left">
							<div
								bind:this={chipRowEl}
								onscroll={updateChipEdges}
								class="flex w-full min-w-0 max-w-full items-center gap-2 overflow-x-auto overscroll-x-contain justify-start md:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
							>
								{#each product.hotActions as action (action.id)}
									{@const A = iconFor(action.icon)}
									<HotAction label={action.label} class="shrink-0" onclick={() => execute(action.command, action.label)}>
										{#snippet icon()}<A size={17} aria-hidden="true" />{/snippet}
									</HotAction>
								{/each}
							</div>
							{#if chipLeftEdge}
								<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-canvas to-transparent"></span>
							{/if}
							{#if chipRightEdge}
								<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-canvas to-transparent"></span>
							{/if}
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
{:else}
	<!-- Active: conversation workspace row + persistent command dock row. -->
	<div class="relative grid min-h-0 flex-1 w-full min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] overflow-hidden">
		<div
			bind:this={convoEl}
			onscroll={onConvoScroll}
			class="min-h-0 min-w-0 overflow-y-auto overflow-x-hidden overscroll-y-contain px-gutter [scrollbar-gutter:stable] md:px-8"
			aria-live="polite"
		>
			<ChatTitleBar />
			{#snippet entryFiles(images: { id: string; name: string; url: string }[], docs: { id: string; name: string; url: string }[])}
				{#if images.length > 0 || docs.length > 0}
					<div class="mt-2 flex flex-col gap-2">
						{#if images.length > 0}
							<div class="flex flex-wrap gap-1.5">
								{#each images as file (file.id)}
									<button
										type="button"
										title={file.name}
										aria-label={`Preview ${file.name} in Files`}
										onclick={() => openFiles('images')}
										class="block size-16 overflow-hidden rounded-[var(--sida-radius-xs)] border border-line-subtle transition hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
									>
										<img src={file.url} alt="" aria-hidden="true" loading="lazy" class="size-full object-cover" />
									</button>
								{/each}
							</div>
						{/if}
						{#each docs as file (file.id)}
							<a
								href={file.url}
								target="_blank"
								rel="noopener noreferrer"
								title={`${file.name} (opens in a new tab)`}
								class="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas px-2.5 text-xs font-medium text-ink transition hover:border-line-strong hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
							>
								<FileText size={14} aria-hidden="true" class="shrink-0 text-ink-tertiary" />
								<span class="min-w-0 flex-1 truncate">{file.name}</span>
							</a>
						{/each}
					</div>
				{/if}
			{/snippet}
			<div class="mx-auto w-full max-w-2xl space-y-3 pb-10 pt-5 md:pt-8">
				{#each $conversation as entry (entry.id)}
					{@const mine = entry.role === 'user'}
					{@const entryImages = entry.files?.filter((f) => f.kind === 'image') ?? []}
					{@const entryDocs = entry.files?.filter((f) => f.kind !== 'image') ?? []}
					<div class="flex {mine ? 'justify-end' : 'justify-start'}">
						{#if mine}
							<div class="max-w-[min(85%,26rem)] break-words rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel px-4 py-2.5 text-sm text-ink">
								{#if entry.text}{entry.text}{/if}
								{@render entryFiles(entryImages, entryDocs)}
							</div>
						{:else}
							<div class="max-w-[min(85%,34rem)] break-words py-1.5 text-[15px] leading-relaxed text-ink-secondary">
								{#if entry.text}<p>{entry.text}</p>{/if}
								{@render entryFiles(entryImages, entryDocs)}
							</div>
						{/if}
					</div>
				{/each}
				{#if busy && pending}
					<div class="flex justify-start">
						<div class="flex items-center gap-2 py-1.5" aria-label="YOUreka is processing your command">
							<YrkaWorking class="size-7 shrink-0" />
							<span class="text-[15px] text-ink-secondary">Tinkering…</span>
						</div>
					</div>
				{/if}
			</div>
		</div>

		{#if !nearBottom}
			<div class="pointer-events-none absolute inset-x-0 bottom-2 z-10 flex justify-center" transition:fade={{ duration: 150 }}>
				<button
					type="button"
					onclick={jumpToLatest}
					class="pointer-events-auto inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line-subtle bg-panel/95 py-2 pl-3 pr-4 text-sm font-medium text-ink-secondary shadow-md backdrop-blur transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					<ArrowDown size={16} aria-hidden="true" />
					Jump to latest message
				</button>
			</div>
		{/if}

		<!-- Fixed bottom command dock: a grid row of the Home Mainframe, centred
		     and constrained, stable while InfoNET or navigation resizes. -->
		<div class="min-w-0 shrink-0" style="margin-bottom: {kb}px">
			<div
				class="bg-gradient-to-t from-canvas via-canvas to-transparent px-gutter pb-[max(24px,env(safe-area-inset-bottom))] pt-2 md:px-8 md:pb-8"
			>
				<div class="mx-auto w-full max-w-[46rem]">
					{#if activeActions.length > 0}
						<div class="flex flex-wrap gap-2">
							{#each activeActions as action (action.id)}
								{@const A = iconFor(action.icon ?? actionIcon(action.id))}
								<HotAction label={action.label} onclick={() => execute(action.command, action.label)}>
									{#snippet icon()}<A size={17} aria-hidden="true" />{/snippet}
								</HotAction>
							{/each}
						</div>
						<div class="mt-3">{@render commandSurface()}</div>
					{:else}
						{@render commandSurface()}
					{/if}
				</div>
			</div>
		</div>
	</div>
{/if}