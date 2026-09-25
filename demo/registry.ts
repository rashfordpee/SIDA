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
 * Imported once by `src/routes/+layout.svelte` before anything renders.
 */
import { registerProduct } from '$lib/sida/config/register';
import { registerLandingContent } from '$lib/sida/landing/content';
import { registerPage } from '$lib/sida/config/pageRegistry';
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

registerLandingContent(payiqueContent);
registerLandingContent(cliniqxContent);
registerLandingContent(unicalContent);
registerLandingContent(oneSchoolContent);
