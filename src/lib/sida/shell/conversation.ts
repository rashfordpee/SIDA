import { writable } from 'svelte/store';
import type { QuickMenuAction } from './intents';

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
}

/** Restrained thread cap: the strongest turns remain, older ones fall away. */
const MAX = 7;

let nextId = 1;

function capped(list: ConversationEntry[], entry: ConversationEntry): ConversationEntry[] {
	return [...list.slice(-(MAX - 1)), entry];
}

export const conversation = writable<ConversationEntry[]>([]);

export function pushUser(text: string) {
	conversation.update((list) => capped(list, { id: nextId++, role: 'user', text }));
}

export function pushYoureka(text: string) {
	conversation.update((list) => capped(list, { id: nextId++, role: 'youreka', text }));
}

export function clearConversation() {
	conversation.set([]);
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
	clearConversation();
	contextActions.set(null);
	newChatSignal.update((n) => n + 1);
}