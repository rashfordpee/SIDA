import { writable, derived } from 'svelte/store';
import { sidaSettings } from '$lib/sida/foundation/stores';
import { getProduct } from '$lib/sida/config';
import { type ProductId } from '$lib/sida/config/types';
import { newChat } from './conversation';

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
	/** previous mainframe state so Back from InfoNET returns exactly there */
	prev: { view: ActiveView; workflow: WorkflowId };
	/** command composer submission flag for transient feedback */
	composerBusy: boolean;
}

const initial: AppState = {
	view: 'home',
	workflow: null,
	drawerOpen: false,
	infonetChannel: 'all',
	prev: { view: 'home', workflow: null },
	composerBusy: false
};

export const appState = writable<AppState>(initial);

export function openWorkflow(id: WorkflowId | string) {
	if (id === 'make-payment' || id === 'book-appointment') {
		appState.update((s) => ({ ...s, workflow: id as 'make-payment' | 'book-appointment' }));
	}
}

export function closeWorkflow() {
	appState.update((s) => ({ ...s, workflow: null }));
}

export function goToView(view: string) {
	appState.update((s) => ({ ...s, view, workflow: null, drawerOpen: false }));
}

/**
 * Single product-switching mechanism for both the presentation tooling and the
 * Top Context Bar switcher. Swapping the product re-maps every SIDA scope
 * (accent / navigation / commands / InfoNET) and returns the Mainframe to a
 * clean Idle Command State. User identity, theme, tone and shell preferences
 * are deliberately untouched.
 */
export function switchProduct(pid: ProductId) {
	sidaSettings.update((s) => ({ ...s, product: pid }));
	goToView('home');
	newChat();
}

/** Open the full InfoNET page inside the Mainframe, remembering where we came from. */
export function goToInfoNet(channel: InfoNetChannel) {
	appState.update((s) => ({
		...s,
		view: 'infonet',
		workflow: null,
		drawerOpen: false,
		infonetChannel: channel,
		prev: { view: s.view, workflow: s.workflow }
	}));
}

/** Return from the InfoNET page to the exact Mainframe state we came from. */
export function backFromInfoNet() {
	appState.update((s) => ({
		...s,
		view: s.prev.view,
		workflow: s.prev.workflow,
		drawerOpen: false
	}));
}

/** active product configuration, reactive */
export const activeProduct = derived(sidaSettings, ($s) => getProduct($s.product));

export const activeProductId = derived(sidaSettings, ($s) => $s.product);