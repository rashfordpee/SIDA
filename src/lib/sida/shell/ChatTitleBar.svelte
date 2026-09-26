<script lang="ts">
	import { activeChat, renamingChatId, renameChat } from './chats';
	import ChatMenu from './ChatMenu.svelte';

	let renameValue = $state('');
	let renameInput = $state<HTMLInputElement>();

	const chat = $derived($activeChat);
	const renaming = $derived($renamingChatId !== null && $renamingChatId === chat?.id);

	function commitRename() {
		if (chat && renameValue.trim()) renameChat(chat.id, renameValue.trim());
		renamingChatId.set(null);
	}
	function cancelRename() {
		renamingChatId.set(null);
	}

	$effect(() => {
		if (renaming) {
			renameValue = chat?.title ?? '';
			requestAnimationFrame(() => renameInput?.focus());
		}
	});
</script>

{#if chat}
	<div class="hidden shrink-0 items-center gap-1 border-b border-line-subtle bg-canvas px-gutter py-2 lg:flex md:px-8">
		{#if renaming}
			<input
				bind:this={renameInput}
				bind:value={renameValue}
				onkeydown={(e) => {
					if (e.key === 'Enter') commitRename();
					if (e.key === 'Escape') cancelRename();
				}}
				onblur={commitRename}
				aria-label="Chat name"
				class="min-w-0 flex-1 rounded-[var(--sida-radius-xs)] bg-transparent px-1 text-base font-semibold text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			/>
		{:else}
			<h2 title={chat.title} class="min-w-0 flex-1 truncate text-base font-semibold text-ink">{chat.title}</h2>
		{/if}

		<ChatMenu />
	</div>
{/if}
