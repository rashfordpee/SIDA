<script lang="ts">
	import Shell from '$lib/sida/shell/Shell.svelte';
	import CommandCentre from '$lib/sida/shell/CommandCentre.svelte';
	import ModuleView from '$lib/sida/shell/ModuleView.svelte';
	import InfonetPage from '$lib/sida/shell/InfonetPage.svelte';
	import ProfilePage from '$lib/sida/shell/ProfilePage.svelte';
	import MakePayment from '$lib/sida/workflows/MakePayment.svelte';
	import BookAppointment from '$lib/sida/workflows/BookAppointment.svelte';
	import PageRenderer from '$lib/sida/pages/PageRenderer.svelte';
	import Toast from '$lib/sida/components/Toast.svelte';
	import { sidaSettings } from '$lib/sida/foundation/stores';
	import { getProduct } from '$lib/sida/config';
	import { getPageDef } from '$lib/sida/config/pageRegistry';
	import { resolve, type IntentResult } from '$lib/sida/shell/intents';
	import { appState, activeProduct, closeWorkflow, backFromInfoNet, backFromInfoNetDetail, goToInfoNetDetail, switchProduct } from '$lib/sida/shell/appstate';
	import { payBeneficiaries, payiqueTransactions } from '$mock/payiqueMock';
	import { facilities, clinicalServices, cliniqxAppointments, cliniqxPatients } from '$mock/cliniqxMock';
	import { browser } from '$app/environment';
	import { page } from '$app/state';

	const launch = browser ? page.url.searchParams.get('launch') : null;
	if (launch) {
		try {
			// Registry-driven: unknown slugs throw (ignored — stay on the
			// current product) and external products are never state-switched
			// into this app; they live on their own domain.
			const target = getProduct(launch);
			if (!target.externalUrl) switchProduct(launch);
		} catch {
			/* unknown product slug — ignore */
		}
		history.replaceState(history.state, '', '/');
	}

	let busy = $state(false);

	const product = $derived($activeProduct);
	const view = $derived($appState.view);
	const workflow = $derived($appState.workflow);
	const meta = $derived(metaFor(view));

	// Stable parent name for nested pages (InfoNET, workflows). A bare "Back"
	// (null) is used when the previous screen is contextual and has no stable
	// name — e.g. a workflow open beneath InfoNET.
	function parentName(v: string): string | null {
		if (v === 'home') return 'Home';
		if (v === 'infonet') return 'InfoNET';
		const def = getPageDef(v);
		if (def) return def.title;
		if (moduleMeta[v]) return moduleMeta[v].title;
		return metaFor(v).title || null;
	}
	const backParent = $derived(
		workflow !== null
			? parentName(view)
			: view === 'infonet'
				? $appState.prev.workflow !== null
					? null
					: parentName($appState.prev.view)
				: null
	);

	function handleCommand(raw: string): IntentResult {
		const result = resolve(raw, product);
		busy = true;
		setTimeout(() => {
			busy = false;
		}, 4000);
		if (result.kind === 'workflow' && result.workflow) {
			appState.update((s) => ({ ...s, workflow: result.workflow as 'make-payment' | 'book-appointment' }));
		} else if (result.kind === 'view' && result.view) {
			appState.update((s) => ({ ...s, view: result.view!, workflow: null }));
		}
		return result;
	}

	// Empty-module metadata for views NOT backed by the page registry (receipts,
	// payment-requests, wallet, etc.). Registry-backed screens get their
	// heading/description from pageRegistry instead.
	const moduleMeta: Record<string, { title: string; description: string; hasContent: boolean }> = {
		'payment-requests': { title: 'Payment Requests', description: 'Requests sent and requests awaiting your action.', hasContent: false },
		wallet: { title: 'Wallet', description: 'Balances and linked accounts.', hasContent: false },
		beneficiaries: { title: 'Beneficiaries', description: 'Who you pay regularly.', hasContent: false },
		receipts: { title: 'Receipts', description: 'Confirmations you can redownload.', hasContent: false },
		reports: { title: 'Reports', description: 'Fictional summaries and exports.', hasContent: false },
		administration: { title: 'Administration', description: 'Configure preferences.', hasContent: false },
		'health-records': { title: 'Health Records', description: 'Clinical notes and care history.', hasContent: false },
		services: { title: 'Services', description: 'Available care services.', hasContent: false },
		facilities: { title: 'Facilities', description: 'Clinics and hospitals.', hasContent: false },
		billing: { title: 'Billing', description: 'Insurance statements and claims.', hasContent: false }
	};

	function metaFor(v: string): { title: string; description: string; hasContent: boolean } {
		const def = getPageDef(v);
		if (def) return { title: def.title, description: def.description, hasContent: true };
		return (
			moduleMeta[v] ?? {
				title: v.replace(/(^|-)/g, ($0, $1) => ($1 === '-' ? ' ' : $1.toUpperCase())),
				description: 'Overview of this section.',
				hasContent: false
			}
		);
	}
</script>

<Shell>
	<div class="flex min-h-0 w-full min-w-0 flex-1 flex-col" aria-live="polite">
		{#if workflow === 'make-payment'}
			<MakePayment parent={backParent} beneficiaries={payBeneficiaries} onclose={closeWorkflow} />
		{:else if workflow === 'book-appointment'}
			<BookAppointment parent={backParent} {facilities} {clinicalServices} onclose={closeWorkflow} />
		{:else if view === 'home'}
			<CommandCentre onresolve={handleCommand} {busy} />
		{:else if view === 'infonet'}
			<InfonetPage
				parent={backParent}
				defaultChannel={$appState.infonetChannel}
				itemId={$appState.infonetItem}
				oncommand={handleCommand}
				onback={backFromInfoNet}
				onopenitem={(id, channel) => goToInfoNetDetail(id, channel)}
				onbacklist={backFromInfoNetDetail}
			/>
		{:else if view === 'profile'}
			<ProfilePage extraFields={getProduct($sidaSettings.product).profileFields} />
		{:else}
			{@const def = getPageDef(view)}
			{#if def}
				{@const pageData =
					view === 'transactions'
						? payiqueTransactions
						: view === 'appointments'
							? cliniqxAppointments
							: view === 'patients'
								? cliniqxPatients
								: undefined}
				<PageRenderer page={def} data={pageData} />
			{:else}
				<ModuleView title={meta.title} description={meta.description} empty={!meta.hasContent} />
			{/if}
		{/if}
	</div>
</Shell>

<Toast />