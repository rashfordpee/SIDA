import { writable, derived, get } from 'svelte/store';
import type { ConversationEntry } from './conversation';

export type ChatFileKind = 'image' | 'doc';

export interface ChatFile {
	id: string;
	name: string;
	url: string;
	addedAt: number;
	/** captured at pick time from File.type / extension — cannot be inferred later */
	kind: ChatFileKind;
	mime?: string;
	size?: number;
}

/** File payload as produced by the composer picker (id/addedAt assigned on store). */
export interface NewChatFile {
	name: string;
	url: string;
	kind: ChatFileKind;
	mime?: string;
	size?: number;
}

export interface ChatMeta {
	id: string;
	title: string;
	pinned: boolean;
	unread: boolean;
	createdAt: number;
	updatedAt: number;
	files: ChatFile[];
	project: string | null;
	messages: ConversationEntry[];
}

// ── Stores ──────────────────────────────────────────────
export const chats = writable<ChatMeta[]>([]);
export const activeChatId = writable<string | null>(null);
export const renamingChatId = writable<string | null>(null);
/** files viewer: single mount point (Shell) shared by both chat menus + thread taps */
export const filesOpen = writable(false);
export const filesTab = writable<'images' | 'docs'>('images');

export function openFiles(tab: 'images' | 'docs' = 'images'): void {
	filesTab.set(tab);
	filesOpen.set(true);
}

export const activeChat = derived(
	[chats, activeChatId],
	([$chats, $id]) => $chats.find((c) => c.id === $id) ?? null
);

/** Sorted: pinned first, then by updatedAt desc. */
export const sortedChats = derived(chats, ($chats) =>
	[...$chats].sort((a, b) => {
		if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
		return b.updatedAt - a.updatedAt;
	})
);

// ── Helpers ─────────────────────────────────────────────
let nextId = 1;
function uid(): string {
	return `chat-${Date.now()}-${nextId++}`;
}

/** Create a new chat, set it active, return its id. */
export function createChat(title?: string, project: string | null = null): string {
	const id = uid();
	const now = Date.now();
	const chat: ChatMeta = {
		id,
		title: title ?? 'New chat',
		pinned: false,
		unread: false,
		createdAt: now,
		updatedAt: now,
		files: [],
		project,
		messages: []
	};
	chats.update((list) => [chat, ...list]);
	activeChatId.set(id);
	return id;
}

/** Chats belonging to the given product scope (excludes cross-product leaks). */
export function chatsForProduct(project: string): ChatMeta[] {
	return get(chats).filter((c) => c.project === project);
}

/** Remove chats that do not belong to `project` (used when switching products). */
export function clearChatsForOtherProducts(project: string) {
	chats.update((list) => list.filter((c) => c.project === project));
}

/** Remove all chats (used by the sign-out stub). */
export function clearChats() {
	chats.set([]);
	activeChatId.set(null);
}

/** Update arbitrary fields on a chat. */
export function updateChat(
	id: string,
	patch: Partial<Pick<ChatMeta, 'title' | 'pinned' | 'unread' | 'project' | 'files'>>
) {
	chats.update((list) =>
		list.map((c) => (c.id === id ? { ...c, ...patch, updatedAt: Date.now() } : c))
	);
}

/** Append picked files to a chat (ids + timestamps assigned here). */
export function addChatFile(id: string, ...files: NewChatFile[]): void {
	if (files.length === 0) return;
	const now = Date.now();
	chats.update((list) =>
		list.map((c) =>
			c.id === id
				? {
						...c,
						files: [
							...c.files,
							...files.map((f, i) => ({ ...f, id: `file-${now}-${i}`, addedAt: now }))
						],
						updatedAt: now
					}
				: c
		)
	);
}

export function deleteChat(id: string) {
	chats.update((list) => list.filter((c) => c.id !== id));
	if (get(activeChatId) === id) activeChatId.set(null);
}

export function togglePin(id: string) {
	chats.update((list) =>
		list.map((c) => (c.id === id ? { ...c, pinned: !c.pinned, updatedAt: Date.now() } : c))
	);
}

export function toggleUnread(id: string) {
	chats.update((list) =>
		list.map((c) => (c.id === id ? { ...c, unread: !c.unread, updatedAt: Date.now() } : c))
	);
}

export function renameChat(id: string, title: string) {
	updateChat(id, { title });
}

/** Append a message to a chat's persisted thread. */
export function appendMessage(id: string, entry: ConversationEntry) {
	chats.update((list) =>
		list.map((c) =>
			c.id === id ? { ...c, messages: [...c.messages, entry], updatedAt: Date.now() } : c
		)
	);
}

/** Overwrite a chat's messages (used when unloading). */
export function setMessages(id: string, messages: ConversationEntry[]) {
	chats.update((list) =>
		list.map((c) => (c.id === id ? { ...c, messages, updatedAt: Date.now() } : c))
	);
}

export function autoTitle(text: string): string {
	const trimmed = text.trim();
	return trimmed.length > 50 ? trimmed.slice(0, 50) + '…' : trimmed;
}
