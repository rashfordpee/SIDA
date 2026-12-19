/**
 * Demo-app product registry — NOT part of the published package.
 *
 * This repo's own local demo hosts four reference products (PayIQue,
 * ClinIQx, UNICAL IDID, 1School). They live here under `demo/` (see also
 * `demo/products/`, `demo/landing-content/`, `demo/pages/`) and are
 * registered into the product-agnostic SIDA registries at startup, exactly
 * the way a consumer registers their own product. Nothing in `src/lib`
 * references these files, so `svelte-package` cannot bundle them.
 *
 * Initialized once by the root layout module script before anything renders.
 */
import { registerProduct } from '$lib/sida/config/register';
import { sidaSettings } from '$lib/sida/foundation/stores';
import { registerLandingContent } from '$lib/sida/landing/content';
import { registerPage } from '$lib/sida/config/pageRegistry';
import { registerGlobalCommands, registerIntents } from '$lib/sida/shell/intents';
import { payiqueConfig } from './products/payique';
import { cliniqxConfig } from './products/cliniqx';
import { unicalConfig } from './products/unical';
import { oneSchoolConfig } from './products/1school';
import { payiqueContent } from './landing-content/payique';
import { cliniqxContent } from './landing-content/cliniqx';
import { unicalContent } from './landing-content/unical';
import { oneSchoolContent } from './landing-content/1school';
import TransactionsPage from './pages/TransactionsPage.svelte';
import AppointmentsPage from './pages/AppointmentsPage.svelte';
import PatientsPage from './pages/PatientsPage.svelte';
import GovernancePage from './pages/GovernancePage.svelte';

/** Canonical ids for the demo's registered dashboard screens. Nav items and
 *  intents reference these ids instead of ad-hoc strings. Demo-owned: the
 *  published package carries no built-in page ids. */
export const PAGE_IDS = {
	transactions: 'transactions',
	appointments: 'appointments',
	patients: 'patients',
	governance: 'governance'
} as const;

/**
 * Populate the demo registries once at app startup (called from the root layout
 * module script so the binding stays used and survives production tree-shaking).
 */
export function registerDemo(): void {
	registerPage({
		id: PAGE_IDS.transactions,
		title: 'Transactions',
		description: 'Your recent payment history.',
		component: TransactionsPage
	});
	registerPage({
		id: PAGE_IDS.appointments,
		title: 'Appointments',
		description: "Today's schedule and requests.",
		component: AppointmentsPage
	});
	registerPage({
		id: PAGE_IDS.patients,
		title: 'Patients',
		description: 'Search and review patient records.',
		component: PatientsPage
	});
	registerPage({
		id: PAGE_IDS.governance,
		title: 'Governance',
		description: 'University-wide oversight and system administration.',
		component: GovernancePage
	});

	// Pages first: product validation rejects nav items whose pageId is not
	// (yet) registered, so the page registry must be populated before this.
	registerProduct(payiqueConfig);
	registerProduct(cliniqxConfig);
	registerProduct(unicalConfig);
	registerProduct(oneSchoolConfig);

	// Demo default: the package default product is '' (neutralized — the
	// registry starts empty), so the demo activates its own default here.
	// Consumers do the same for their product after registering.
	sidaSettings.update((s) => ({ ...s, product: 'payique' }));

	registerLandingContent(payiqueContent);
	registerLandingContent(cliniqxContent);
	registerLandingContent(unicalContent);
	registerLandingContent(oneSchoolContent);

	// ── Reference intent packs (were lib built-ins; now demo seeds) ──────────
	// Global exact matches, available in every product scope (verbatim).
	registerGlobalCommands({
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
	});

	registerIntents('payique', {
		viewOverride: 'transactions',
		slashes: [
			{ token: 'payment', label: 'Payments and transfers', menu: 'payment' },
			{ token: 'payments', label: 'Payments and transfers', menu: 'payment' },
			{ token: 'request', label: 'Request a payment', direct: 'Request a payment' },
			{ token: 'transactions', label: 'Payment history', direct: 'View pending payments' },
			{ token: 'receipts', label: 'Receipts', direct: 'Download a receipt' }
		],
		hashes: [
			{ token: 'payments', label: 'Payments', menu: 'payment' },
			{ token: 'transactions', label: 'Payment history', direct: 'View pending payments' },
			{ token: 'receipts', label: 'Receipts', direct: 'Download a receipt' }
		],
		menus: {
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
		}
	});

	registerIntents('cliniqx', {
		viewOverride: 'appointments',
		slashes: [
			{ token: 'appointment', label: 'Book or review appointments', menu: 'appointment' },
			{ token: 'appointments', label: 'Book or review appointments', menu: 'appointment' },
			{ token: 'patients', label: 'Patients and records', menu: 'patient' },
			{ token: 'records', label: 'Patients and records', menu: 'patient' },
			{ token: 'today', label: "Today's appointments", direct: 'What appointments do I have today?' }
		],
		hashes: [
			{ token: 'appointments', label: 'Appointments', menu: 'appointment' },
			{ token: 'patients', label: 'Patients', menu: 'patient' },
			{ token: 'records', label: 'Records', menu: 'patient' }
		],
		menus: {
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
		}
	});

	// UNICAL IDID and 1School ship no command surface: empty packs keep their
	// autocomplete silent (rather than inheriting another product's menus).
	registerIntents('unical', {});
	registerIntents('1school', {});
}
