import { writable, get } from 'svelte/store';
import type { QuickMenuAction } from './intents';
import { activeChatId, chats, setMessages } from './chats';
import type { ChatFile } from './chats';

/**
 * Persisted command-conversation state.
 * Lives outside the view so Back from InfoNET or from a structured workflow
 * restores the exact conversation workspace left behind. Cleared only when the
 * active product changes (stale replies must never leak across products).
 */
export interface ConversationEntry {
	id: number;
	role: 'user' | 'youreka';
	text: string;
	/** files shared with this turn (ride along verbatim through save/load) */
	files?: ChatFile[];
}

/** Restrained thread cap: the strongest turns remain, older ones fall away. */
const MAX = 7;

let nextId = 1;

function capped(list: ConversationEntry[], entry: ConversationEntry): ConversationEntry[] {
	return [...list.slice(-(MAX - 1)), entry];
}

export const conversation = writable<ConversationEntry[]>([]);

export function pushUser(text: string, files?: ChatFile[]) {
	conversation.update((list) => capped(list, { id: nextId++, role: 'user', text, files }));
}

export function pushYoureka(text: string, files?: ChatFile[]) {
	conversation.update((list) => capped(list, { id: nextId++, role: 'youreka', text, files }));
}

export function clearConversation() {
	conversation.set([]);
	nextId = 1;
}

/**
 * Load a chat's persisted messages into the live conversation store.
 * Called when the user switches chats via the Recent list.
 */
export function loadChat(id: string) {
	const chat = get(chats).find((c) => c.id === id);
	if (!chat) return;
	const msgs = chat.messages.slice(-MAX);
	conversation.set(msgs);
	nextId = msgs.length > 0 ? Math.max(...msgs.map((e) => e.id)) + 1 : 1;
}

/**
 * Persist the current conversation state back to the active chat,
 * then clear the live store. Called before switching away.
 */
export function unloadChat() {
	const id = get(activeChatId);
	if (id) {
		const msgs = get(conversation);
		setMessages(id, msgs);
	}
	conversation.set([]);
	contextActions.set(null);
	nextId = 1;
}

/** The dock's single action row: null means "no contextual actions". */
export const contextActions = writable<QuickMenuAction[] | null>(null);

/** Last product the conversation belonged to (used to detect stale threads). */
export const conversationProduct = writable<string | null>(null);

/** Bumped whenever New Chat resets the workspace; mounted views clear local
 *  state (e.g. the composer draft) in response. */
export const newChatSignal = writable(0);

/** New Chat: return the Mainframe to a clean Idle Command State. It clears the
 *  thread and contextual actions and signals mounted surfaces to reset. It
 *  must never change the active product, user, or session. */
export function newChat() {
	unloadChat();
	activeChatId.set(null);
	newChatSignal.update((n) => n + 1);
}