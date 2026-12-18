<script lang="ts">
	import { ChevronDown, Pin, MailOpen, Pencil, Files, Trash2 } from '@lucide/svelte';
	import Menu from '$lib/sida/components/Menu.svelte';
	import ConfirmDialog from '$lib/sida/components/ConfirmDialog.svelte';
	import { toasts } from '$lib/sida/foundation/toasts';
	import {
		activeChat,
		renamingChatId,
		togglePin,
		toggleUnread,
		deleteChat,
		openFiles
	} from './chats';

	const chat = $derived($activeChat);
	let confirmDelete = $state(false);

	const items = $derived(
		chat
			? [
					{ id: 'pin', label: chat.pinned ? 'Unpin' : 'Pin', icon: Pin },
					{ id: 'unread', label: chat.unread ? 'Mark as read' : 'Mark as unread', icon: MailOpen },
					{ id: 'rename', label: 'Rename', icon: Pencil },
					{ id: 'files', label: 'Files in chat', icon: Files },
					{ id: 'sep', separator: true },
					{ id: 'delete', label: 'Delete', icon: Trash2, danger: true }
				]
			: []
	);

	function onSelect(id: string) {
		if (!chat) return;
		if (id === 'pin') togglePin(chat.id);
		else if (id === 'unread') toggleUnread(chat.id);
		else if (id === 'rename') renamingChatId.set(chat.id);
		else if (id === 'files') openFiles('images');
		else if (id === 'delete') confirmDelete = true;
	}

	function confirmedDelete() {
		if (!chat) return;
		deleteChat(chat.id);
		toasts.push({ tone: 'information', title: 'Chat deleted' });
	}
</script>

{#if chat}
	<Menu
		triggerVariant="icon"
		triggerIcon={ChevronDown}
		menuLabel="Chat options"
		align="responsive"
		{items}
		{onSelect}
	/>
{/if}

<ConfirmDialog
	bind:open={confirmDelete}
	title="Delete this chat?"
	description="This removes the chat thread and its messages."
	dangerNote="This cannot be undone."
	confirmWord="DELETE"
	confirmLabel="Delete permanently"
	onConfirm={confirmedDelete}
	onCancel={() => (confirmDelete = false)}
/>
