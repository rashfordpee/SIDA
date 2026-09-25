import type { ProductConfig, ProductId } from '$lib/sida/config/types';

export interface IntentResult {
	kind: 'workflow' | 'view' | 'response';
	workflow?: 'make-payment' | 'book-appointment';
	view?: string;
	/** conversational response text (rendered in the command thread, not a toast) */
	text?: string;
	/** contextually relevant actions offered under a response */
	actions?: QuickMenuAction[];
}

export interface QuickMenuAction {
	id: string;
	label: string;
	command: string;
	/** optional dock icon; falls back to the product hot-action with the same id */
	icon?: string;
}

export interface QuickMenu {
	title: string;
	items: QuickMenuAction[];
}

export interface Suggestion {
	/** full command as typed, e.g. `/payment` or `#payments` */
	command: string;
	/** concise human-readable label */
	label: string;
	/** next-state menu to reveal when the command family is ambiguous */
	menu: QuickMenu | null;
	/** execute immediately when the intent is unambiguous */
	direct?: string;
}

const VIEW_OVERRIDES: Record<ProductId, string> = {
	payique: 'transactions',
	cliniqx: 'appointments',
	unical: 'home',
	'1school': 'home'
};

const EXACT: Record<string, IntentResult> = {
	'make a payment': { kind: 'workflow', workflow: 'make-payment' },
	'make payment': { kind: 'workflow', workflow: 'make-payment' },
	'pay now': { kind: 'workflow', workflow: 'make-payment' },
	'send money': { kind: 'workflow', workflow: 'make-payment' },
	'request a payment': { kind: 'view', view: 'payment-requests' },
	'request payment': { kind: 'view', view: 'payment-requests' },
	'view pending payments': { kind: 'view', view: 'transactions' },
	'show pending payments': { kind: 'view', view: 'transactions' },
	'pending payments': { kind: 'view', view: 'transactions' },
	'pending transactions': { kind: 'view', view: 'transactions' },
	'what payments are pending': { kind: 'view', view: 'transactions' },
	'download a receipt': { kind: 'view', view: 'receipts' },
	'show receipts': { kind: 'view', view: 'receipts' },
	'book an appointment': { kind: 'workflow', workflow: 'book-appointment' },
	'book appointment': { kind: 'workflow', workflow: 'book-appointment' },
	'schedule an appointment': { kind: 'workflow', workflow: 'book-appointment' },
	'find a patient': { kind: 'view', view: 'patients' },
	'what appointments do i have today': { kind: 'view', view: 'appointments' },
	'appointments today': { kind: 'view', view: 'appointments' },
	'view todays appointments': { kind: 'view', view: 'appointments' },
	'register a patient': { kind: 'view', view: 'patients' },
	'review pending requests': { kind: 'view', view: 'appointments' }
};

/** Resolve free-text input into an intent. Returns a conversational
 *  `response` (never a toast) when nothing structured matches. */
export function resolve(input: string, product: ProductConfig): IntentResult {
	const q = normalize(input);
	const productId = product.id;

	if (q === 'scan a payment code') {
		return {
			kind: 'response',
			text: 'Scanning a payment code is a mobile pattern. Here the composer takes you into the Make Payment flow where you can paste a code in the reference field.',
			actions: [{ id: 'make-payment', label: 'Make a payment', command: 'Make a payment' }]
		};
	}

	if (EXACT[q]) return EXACT[q];

	// loose phrase matching
	if (/book appointment|book an appointment|schedule/.test(q)) {
		return { kind: 'workflow', workflow: 'book-appointment' };
	}
	if (/make (a )?payment|pay |send money|transfer/.test(q)) {
		return { kind: 'workflow', workflow: 'make-payment' };
	}
	if (/pending|in flight|awaiting/.test(q)) {
		return { kind: 'view', view: VIEW_OVERRIDES[productId] };
	}
	if (/today/.test(q)) {
		return { kind: 'view', view: 'appointments' };
	}

	return {
		kind: 'response',
		text: `Hi. What would you like to do in ${product.name}?`
	};
}

function normalize(s: string): string {
	return s
		.toLowerCase()
		.replace(/[’‘]/g, "'")
		.replace(/[.,!?]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

/* ------------------------------------------------------------------ *
 * Slash (`/`) and hashtag (`#`) command discovery.
 * `/payment`-style commands surface a compact action menu when the family
 * is ambiguous and execute directly when the intent is unambiguous.
 * This is command completion, not a conversation.                    *
 * ------------------------------------------------------------------ */

const MENUS: Record<ProductId, Record<string, QuickMenu>> = {
	payique: {
		payment: {
			title: 'Payments',
			items: [
				{ id: 'make-payment', label: 'Make a payment', command: 'Make a payment' },
				{ id: 'request-payment', label: 'Request a payment', command: 'Request a payment' },
				{ id: 'pending-transactions', label: 'Pending transactions', command: 'Pending transactions' },
				{ id: 'payment-history', label: 'Payment history', command: 'View pending payments', icon: 'receipt-text' }
			]
		},
		pending: {
			title: 'Pending payments',
			items: [
				{ id: 'show-pending', label: 'Show pending payments', command: 'Show pending payments', icon: 'hourglass' },
				{ id: 'pending-transactions', label: 'Pending transactions', command: 'Pending transactions' }
			]
		},
		receipt: {
			title: 'Receipts',
			items: [
				{ id: 'download-receipt', label: 'Download a receipt', command: 'Download a receipt', icon: 'file-down' },
				{ id: 'show-receipts', label: 'Show receipts', command: 'Show receipts', icon: 'receipt-text' }
			]
		}
	},
	cliniqx: {
		appointment: {
			title: 'Appointments',
			items: [
				{ id: 'book-appointment', label: 'Book an appointment', command: 'Book an appointment' },
				{ id: 'todays-appointments', label: "Today's appointments", command: 'What appointments do I have today?' },
				{ id: 'pending-requests', label: 'Review pending requests', command: 'Review pending requests', icon: 'hourglass' }
			]
		},
		patient: {
			title: 'Patients & records',
			items: [
				{ id: 'find-patient', label: 'Find a patient', command: 'Find a patient' },
				{ id: 'register-patient', label: 'Register a patient', command: 'Register a patient' }
			]
		},
		record: {
			title: 'Patients & records',
			items: [
				{ id: 'find-patient', label: 'Find a patient', command: 'Find a patient' },
				{ id: 'register-patient', label: 'Register a patient', command: 'Register a patient' }
			]
		},
		today: {
			title: 'Today',
			items: [{ id: 'todays-appointments', label: "Today's appointments", command: 'What appointments do I have today?' }]
		}
	},
	unical: {},
	'1school': {}
};

interface CommandDef {
	token: string;
	label: string;
	menu?: string;
	direct?: string;
}

const SLASHES: Record<ProductId, CommandDef[]> = {
	payique: [
		{ token: 'payment', label: 'Payments and transfers', menu: 'payment' },
		{ token: 'payments', label: 'Payments and transfers', menu: 'payment' },
		{ token: 'request', label: 'Request a payment', direct: 'Request a payment' },
		{ token: 'transactions', label: 'Payment history', direct: 'View pending payments' },
		{ token: 'receipts', label: 'Receipts', direct: 'Download a receipt' }
	],
	cliniqx: [
		{ token: 'appointment', label: 'Book or review appointments', menu: 'appointment' },
		{ token: 'appointments', label: 'Book or review appointments', menu: 'appointment' },
		{ token: 'patients', label: 'Patients and records', menu: 'patient' },
		{ token: 'records', label: 'Patients and records', menu: 'patient' },
		{ token: 'today', label: "Today's appointments", direct: "What appointments do I have today?" }
	],
	unical: [],
	'1school': []
};

const HASHES: Record<ProductId, CommandDef[]> = {
	payique: [
		{ token: 'payments', label: 'Payments', menu: 'payment' },
		{ token: 'transactions', label: 'Payment history', direct: 'View pending payments' },
		{ token: 'receipts', label: 'Receipts', direct: 'Download a receipt' }
	],
	cliniqx: [
		{ token: 'appointments', label: 'Appointments', menu: 'appointment' },
		{ token: 'patients', label: 'Patients', menu: 'patient' },
		{ token: 'records', label: 'Records', menu: 'patient' }
	],
	unical: [],
	'1school': []
};

function buildSuggestion(def: CommandDef, prefix: '/' | '#', productId: ProductId): Suggestion {
	const menu = def.menu ? (MENUS[productId][def.menu as string] ?? null) : null;
	return {
		command: `${prefix}${def.token}`,
		label: def.label,
		menu,
		direct: def.direct
	};
}

/** Live autocomplete candidates for a draft that starts with `/` or `#`. */
export function suggestions(value: string, productId: ProductId): Suggestion[] {
	const v = value.trimStart();
	const prefix = v.startsWith('/') ? '/' : v.startsWith('#') ? '#' : null;
	if (!prefix) return [];
	const token = v.slice(1).toLowerCase().trim().replace(/s$/, '');
	const defs = prefix === '/' ? SLASHES[productId] : HASHES[productId];
	if (!defs) return [];
	const filtered = defs.filter((d) => d.token.startsWith(token));
	if (!token || filtered.length === 0) {
		return token.length ? [] : defs.map((d) => buildSuggestion(d, prefix, productId));
	}
	const sorted = [...filtered].sort(
		(a, b) =>
			(b.token.replace(/s$/, '') === token ? 1 : 0) - (a.token.replace(/s$/, '') === token ? 1 : 0) ||
			a.token.length - b.token.length
	);
	return sorted.map((d) => buildSuggestion(d, prefix, productId));
}

export function sectionToken(raw: string): string {
	return raw.toLowerCase().replace(/^[\/#]/, '').trim().replace(/s$/, '');
}