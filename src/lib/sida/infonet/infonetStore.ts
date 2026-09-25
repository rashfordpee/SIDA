import { writable } from 'svelte/store';
import { products } from '$lib/sida/config';
import type { InfoNetItem, ProductConfig, ProductId } from '$lib/sida/config/types';
import { isDeadlineExpired } from '$lib/sida/foundation/format';

/**
 * InfoNET CMS content model.
 *
 * `event` is an editor-only kind: it can be authored in the admin Content
 * Editor but is never surfaced in the customer-facing InfoNET (whose kinds stay
 * news / notice / alert) until that is decided separately.
 */
export type InfoNetEditorKind = InfoNetItem['kind'] | 'event';

export const INFO_NET_EDITOR_KINDS: Array<{ id: InfoNetEditorKind; label: string }> = [
	{ id: 'news', label: 'News' },
	{ id: 'notice', label: 'Notice' },
	{ id: 'alert', label: 'Alert' },
	{ id: 'event', label: 'Event' }
];

export interface InfoNetEntry {
	id: string;
	kind: InfoNetEditorKind;
	headline: string;
	summary: string;
	timestamp: string;
	priority?: boolean;
	read?: boolean;
	/** ISO date the item was authored; drives the smart relative timestamp */
	publishedAt?: string;
	/** Optional ISO deadline (YYYY-MM-DD from the CMS date input). While set
	 *  and unexpired, customer surfaces show a due cue instead of the
	 *  timestamp; once the day passes the notice is void (see customerEntries). */
	deadlineAt?: string;
	/** legacy short action (kept for items seeded from product config) */
	actionLabel?: string;
	/** legacy command clause resolved by the command centre */
	action?: string;
	/** MDX-lite body: markdown + allowlisted tags (ActionButton / Callout / Link) */
	body?: string;
}

/** Kinds that belong on the customer-facing InfoNET surfaces. */
export function isCustomerKind(kind: InfoNetEditorKind): kind is InfoNetItem['kind'] {
	return kind === 'news' || kind === 'notice' || kind === 'alert';
}

function seed(): Record<string, InfoNetEntry[]> {
	const out = {} as Record<string, InfoNetEntry[]>;
	for (const id of Object.keys(products) as ProductId[]) {
		out[id] = seedItems(id);
	}
	return out;
}

/** Seed entries for one product id from its registered config (empty when the
 *  id was never registered). Registration happens after module init, so the
 *  one-time seed() above can never see later products — every read/write path
 *  below lazy-seeds instead. Kept store-local deliberately: seeding from
 *  config/register.ts would close a config→infonet→config module cycle with
 *  top-level evaluation (load() reads `products`) at risk. */
function seedItems(product: string): InfoNetEntry[] {
	const config = (products as Record<string, ProductConfig | undefined>)[product];
	return (config?.infoNet.items ?? []).map((item) => ({ ...item }));
}

/** Ensure a product key exists before a mutation (late-registered products). */
function withProduct(
	db: Record<string, InfoNetEntry[]>,
	product: ProductId
): Record<string, InfoNetEntry[]> {
	if (db[product]) return db;
	return { ...db, [product]: seedItems(product) };
}

// ─────────────────────────────────────────────────────────────────────────────
// MOCK PERSISTENCE — localStorage-backed (was in-memory only).
// CMS entries survive reloads and HMR in this browser; nothing leaves the
// device. Bump INFONET_STORAGE_VERSION to reseed (e.g. when seed content
// changes): the version is part of the key, so old keys are orphaned by
// design — stale rows can never resurrect deleted items. This also means a
// bump wipes local CMS edits; document it when you bump.
// Uploaded-image blob: URLs still die on reload (session-only by nature) —
// those figures degrade via InfoNetBody's onerror removal until real storage.
// ─────────────────────────────────────────────────────────────────────────────
/** Bump to reseed persisted InfoNET entries (orphans the previous key). */
export const INFONET_STORAGE_VERSION = 1;
const STORAGE_KEY = `sida:infonet-v${INFONET_STORAGE_VERSION}`;

const PRODUCT_IDS = Object.keys(products) as ProductId[];

function isValidEntry(value: unknown): value is InfoNetEntry {
	if (typeof value !== 'object' || value === null) return false;
	const e = value as Record<string, unknown>;
	return (
		typeof e.id === 'string' &&
		typeof e.kind === 'string' &&
		typeof e.headline === 'string' &&
		typeof e.summary === 'string'
	);
}

function load(): Record<string, InfoNetEntry[]> {
	const seeded = seed();
	if (typeof localStorage === 'undefined') return seeded;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return seeded;
		const parsed = JSON.parse(raw) as Partial<Record<string, unknown>>;
		const out = {} as Record<string, InfoNetEntry[]>;
		// Union registered ids with persisted ids: the store loads at module
		// init, possibly before late registrations land. Persisted-only keys
		// must survive (seeded from their config when available), otherwise a
		// reload would drop products registered after first paint.
		for (const id of new Set([...PRODUCT_IDS, ...Object.keys(parsed)])) {
			const list = parsed[id];
			out[id] =
				Array.isArray(list) && list.every(isValidEntry)
					? (list as InfoNetEntry[])
					: (seeded[id] ?? seedItems(id));
		}
		return out;
	} catch {
		return seeded;
	}
}

export const infonetEntries = writable<Record<string, InfoNetEntry[]>>(load());

if (typeof window !== 'undefined') {
	infonetEntries.subscribe((db) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
		} catch {
			/* storage may be unavailable (private mode) — session-only fallback */
		}
	});
}

export function newEntryId(): string {
	return crypto.randomUUID();
}

export function addEntry(product: ProductId, entry: InfoNetEntry): void {
	const stamped: InfoNetEntry = {
		...entry,
		publishedAt: entry.publishedAt ?? new Date().toISOString(),
		timestamp: entry.timestamp || 'Just now'
	};
	infonetEntries.update((db) => {
		const ready = withProduct(db, product);
		return { ...ready, [product]: [stamped, ...ready[product]] };
	});
}

export function updateEntry(product: ProductId, id: string, patch: Partial<InfoNetEntry>): void {
	infonetEntries.update((db) => {
		const ready = withProduct(db, product);
		return {
			...ready,
			[product]: ready[product].map((entry) => (entry.id === id ? { ...entry, ...patch } : entry))
		};
	});
}

export function removeEntry(product: ProductId, id: string): void {
	infonetEntries.update((db) => {
		const ready = withProduct(db, product);
		return {
			...ready,
			[product]: ready[product].filter((entry) => entry.id !== id)
		};
	});
}

/** Customer-visible entries for a product (editor-only kinds filtered out).
 *  Void notices (deadline day passed) are withheld here — the single choke
 *  point, so panel, page, edge counts and unread pills stay truthful. They
 *  remain manageable in the CMS admin list. Day granularity: evaluated at
 *  read time, not on a timer. */
export type CustomerInfoNetEntry = InfoNetEntry & { kind: InfoNetItem['kind'] };

export function customerEntries(
	db: Record<string, InfoNetEntry[]>,
	product: ProductId
): CustomerInfoNetEntry[] {
	// Late-registered products have no store key yet — seed from their config
	// on the fly (read-only; the key materialises on first mutation above).
	const stored = db[product] ?? seedItems(product);
	return stored.filter((entry): entry is CustomerInfoNetEntry =>
		isCustomerKind(entry.kind) && !isDeadlineExpired(entry.deadlineAt)
	);
}
