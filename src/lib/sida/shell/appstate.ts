import { writable, derived, get } from 'svelte/store';
import { sidaSettings } from '$lib/sida/foundation/stores';
import { getProduct } from '$lib/sida/config';
import { type ProductId } from '$lib/sida/config/types';
import { newChat } from './conversation';
import { clearChatsForOtherProducts } from './chats';

export type WorkflowId = 'make-payment' | 'book-appointment' | null;
export type ActiveView = 'home' | string;

export type InfoNetChannel = 'all' | 'news' | 'notice' | 'alert';

export interface AppState {
	/** active navigation item id; 'home' is the command centre */
	view: ActiveView;
	/** active structured workflow, if any (overrides view) */
	workflow: WorkflowId;
	/** mobile navigation drawer visibility */
	drawerOpen: boolean;
	/** full InfoNET page: channel to preselect when opened */
	infonetChannel: InfoNetChannel;
	/** InfoNET item open in the single-item detail view (null = channel list) */
	infonetItem: string | null;
	/** how the open detail was reached: from the desktop right panel ('panel')
	 *  or from inside the InfoNET page itself ('page'). Drives the responsive
	 *  detail Back: desktop panel-origin returns to the previous mainframe,
	 *  while page-origin (and all mobile) returns to the channel list. */
	infonetDetailOrigin: 'panel' | 'page' | null;
	/** InfoNET item ids the user has already viewed (marks them read on top of
	 *  any static read flag, so unread counts/dots clear after a detail visit) */
	viewedInfoNetIds: string[];
	/** navigation views the user has already opened, keyed
	 *  `${productId}:${viewId}` — drives clear-on-visit nav badges */
	seenViews: string[];
	/** previous mainframe state so Back from InfoNET returns exactly there */
	prev: { view: ActiveView; workflow: WorkflowId };
	/** command composer submission flag for transient feedback */
	composerBusy: boolean;
}

const VIEWED_KEY = 'sida:viewed-infonet';

/** Read-state survives reloads next to the entries themselves — otherwise a
 *  refresh would resurrect every "new" pill (see infonetStore persistence). */
function readViewed(): string[] {
	if (typeof localStorage === 'undefined') return [];
	try {
		const raw = localStorage.getItem(VIEWED_KEY);
		if (!raw) return [];
		const parsed: unknown = JSON.parse(raw);
		return Array.isArray(parsed) && parsed.every((v) => typeof v === 'string') ? parsed : [];
	} catch {
		return [];
	}
}

const initial: AppState = {
	view: 'home',
	workflow: null,
	drawerOpen: false,
	infonetChannel: 'all',
	infonetItem: null,
	infonetDetailOrigin: null,
	viewedInfoNetIds: readViewed(),
	seenViews: [],
	prev: { view: 'home', workflow: null },
	composerBusy: false
};

export const appState = writable<AppState>(initial);

if (typeof window !== 'undefined') {
	appState.subscribe((s) => {
		try {
			localStorage.setItem(VIEWED_KEY, JSON.stringify(s.viewedInfoNetIds));
		} catch {
			/* storage may be unavailable (private mode) — session-only fallback */
		}
	});
}

export function openWorkflow(id: WorkflowId | string) {
	if (id === 'make-payment' || id === 'book-appointment') {
		appState.update((s) => ({ ...s, workflow: id as 'make-payment' | 'book-appointment' }));
	}
}

export function closeWorkflow() {
	appState.update((s) => ({ ...s, workflow: null }));
}

export function goToView(view: string) {
	const seenKey = `${get(sidaSettings).product}:${view}`;
	appState.update((s) => ({
		...s,
		view,
		workflow: null,
		drawerOpen: false,
		infonetItem: null,
		infonetDetailOrigin: null,
		// Arriving at a view counts as seeing it, so its nav badge clears.
		seenViews: s.seenViews.includes(seenKey) ? s.seenViews : [...s.seenViews, seenKey]
	}));
}

/**
 * Single product-switching mechanism for both the presentation tooling and the
 * Top Context Bar switcher. Swapping the product re-maps every SIDA scope
 * (accent / navigation / commands / InfoNET) and returns the Mainframe to a
 * clean Idle Command State. User identity, theme and shell preferences
 * are deliberately untouched.
 */
export function switchProduct(pid: ProductId) {
	sidaSettings.update((s) => ({ ...s, product: pid }));
	goToView('home');
	newChat();
	clearChatsForOtherProducts(pid);
}

/** Open the full InfoNET page inside the Mainframe, remembering where we came from. */
export function goToInfoNet(channel: InfoNetChannel) {
	appState.update((s) => {
		const alreadyOpen = s.view === 'infonet';
		return {
			...s,
			view: 'infonet',
			workflow: null,
			drawerOpen: false,
			infonetChannel: channel,
			infonetItem: null,
			infonetDetailOrigin: null,
			// Switching channel while the page is already open must not overwrite
			// the original return point with InfoNET itself.
			prev: alreadyOpen ? s.prev : { view: s.view, workflow: s.workflow }
		};
	});
}

/** Open a single InfoNET item's detail view (still inside the InfoNET page). */
export function goToInfoNetDetail(id: string, channel: InfoNetChannel) {
	appState.update((s) => {
		const alreadyOpen = s.view === 'infonet';
		// The detail Back target depends on where this detail was reached from:
		// a right-panel card (mainframe view was something else) behaves as the
		// ambient panel surface on desktop, while a card inside the InfoNET page
		// itself keeps the page flow. Switching detail→detail ("More in…")
		// preserves the original origin.
		const origin: 'panel' | 'page' = alreadyOpen ? (s.infonetDetailOrigin ?? 'page') : 'panel';
		return {
			...s,
			view: 'infonet',
			workflow: null,
			drawerOpen: false,
			infonetChannel: channel,
			infonetItem: id,
			infonetDetailOrigin: origin,
			prev: alreadyOpen ? s.prev : { view: s.view, workflow: s.workflow }
		};
	});
}

/** Return from the item detail view to the InfoNET channel list. */
export function backFromInfoNetDetail() {
	appState.update((s) => ({ ...s, infonetItem: null, infonetDetailOrigin: null }));
}

/** Return from the InfoNET page to the exact Mainframe state we came from. */
export function backFromInfoNet() {
	appState.update((s) => ({
		...s,
		view: s.prev.view,
		workflow: s.prev.workflow,
		drawerOpen: false,
		infonetItem: null,
		infonetDetailOrigin: null
	}));
}

/** active product configuration, reactive */
export const activeProduct = derived(sidaSettings, ($s) => getProduct($s.product));

export const activeProductId = derived(sidaSettings, ($s) => $s.product);

/** effective read state for an InfoNET item: static flag OR already viewed */
export function isInfoNetItemRead(
	item: { id: string; read?: boolean },
	viewed: ReadonlyArray<string>
): boolean {
	return !!item.read || viewed.includes(item.id);
}

/** record that an InfoNET item has been viewed, clearing its unread state */
export function markInfoNetRead(id: string) {
	appState.update((s) =>
		s.viewedInfoNetIds.includes(id) ? s : { ...s, viewedInfoNetIds: [...s.viewedInfoNetIds, id] }
	);
}

/** whether a nav badge for a view should still show (hidden once visited) */
export function isNavBadgeVisible(
	item: { id: string; badge?: number },
	productId: string,
	seen: ReadonlyArray<string>
): boolean {
	return !!item.badge && !seen.includes(`${productId}:${item.id}`);
}