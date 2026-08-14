<script lang="ts">
	import Shell from '$lib/sida/shell/Shell.svelte';
	import CommandCentre from '$lib/sida/shell/CommandCentre.svelte';
	import ModuleView from '$lib/sida/shell/ModuleView.svelte';
	import InfonetPage from '$lib/sida/shell/InfonetPage.svelte';
	import MakePayment from '$lib/sida/workflows/MakePayment.svelte';
	import BookAppointment from '$lib/sida/workflows/BookAppointment.svelte';
	import Toast from '$lib/sida/components/Toast.svelte';
	import Status from '$lib/sida/components/Status.svelte';
	import SearchField from '$lib/sida/components/SearchField.svelte';
	import { formatNaira } from '$lib/sida/foundation/format';
	import { resolve, type IntentResult } from '$lib/sida/shell/intents';
	import { appState, activeProduct, closeWorkflow, backFromInfoNet, switchProduct } from '$lib/sida/shell/appstate';
	import { payiqueTransactions } from '$lib/mock/payiqueMock';
	import { cliniqxAppointments, cliniqxPatients } from '$lib/mock/cliniqxMock';
	import { browser } from '$app/environment';
	import { page } from '$app/state';

	const launch = browser ? page.url.searchParams.get('launch') : null;
	if (launch === 'payique' || launch === 'cliniqx') {
		switchProduct(launch);
		history.replaceState(history.state, '', '/');
	}

	let busy = $state(false);
	let txQuery = $state('');
	let apptQuery = $state('');
	let patientQuery = $state('');

	const product = $derived($activeProduct);
	const view = $derived($appState.view);
	const workflow = $derived($appState.workflow);
	const meta = $derived(metaFor(view));

	const filteredTransactions = $derived(
		txQuery.trim()
			? payiqueTransactions.filter((t) =>
					`${t.beneficiary} ${t.reference} ${t.purpose} ${t.amount} ${formatNaira(t.amount)}`.toLowerCase().includes(txQuery.toLowerCase())
				)
			: payiqueTransactions
	);

	const filteredAppointments = $derived(
		apptQuery.trim()
			? cliniqxAppointments.filter((a) =>
					`${a.patient} ${a.service} ${a.facility} ${a.date} ${a.time}`.toLowerCase().includes(apptQuery.toLowerCase())
				)
			: cliniqxAppointments
	);

	const filteredPatients = $derived(
		patientQuery.trim()
			? cliniqxPatients.filter((p) =>
					`${p.name} ${p.record} ${p.careGiver}`.toLowerCase().includes(patientQuery.toLowerCase())
				)
			: cliniqxPatients
	);

	function handleCommand(raw: string): IntentResult {
		const result = resolve(raw, product);
		busy = true;
		setTimeout(() => {
			busy = false;
		}, 420);
		if (result.kind === 'workflow' && result.workflow) {
			appState.update((s) => ({ ...s, workflow: result.workflow as 'make-payment' | 'book-appointment' }));
		} else if (result.kind === 'view' && result.view) {
			appState.update((s) => ({ ...s, view: result.view!, workflow: null }));
		}
		return result;
	}

	const moduleMeta: Record<string, { title: string; description: string; hasContent: boolean }> = {
		'payment-requests': { title: 'Payment Requests', description: 'Requests sent and requests awaiting your action.', hasContent: false },
		transactions: { title: 'Transactions', description: 'Your recent payment history.', hasContent: true },
		wallet: { title: 'Wallet', description: 'Balances and linked accounts.', hasContent: false },
		beneficiaries: { title: 'Beneficiaries', description: 'Who you pay regularly.', hasContent: false },
		receipts: { title: 'Receipts', description: 'Confirmations you can redownload.', hasContent: false },
		reports: { title: 'Reports', description: 'Fictional summaries and exports.', hasContent: false },
		administration: { title: 'Administration', description: 'Configure preferences.', hasContent: false },
		appointments: { title: 'Appointments', description: "Today's schedule and requests.", hasContent: true },
		patients: { title: 'Patients', description: 'Search and review patient records.', hasContent: true },
		'health-records': { title: 'Health Records', description: 'Clinical notes and care history.', hasContent: false },
		services: { title: 'Services', description: 'Available care services.', hasContent: false },
		facilities: { title: 'Facilities', description: 'Clinics and hospitals.', hasContent: false },
		billing: { title: 'Billing', description: 'Insurance statements and claims.', hasContent: false }
	};

	function metaFor(v: string): { title: string; description: string; hasContent: boolean } {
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
			<MakePayment onclose={closeWorkflow} />
		{:else if workflow === 'book-appointment'}
			<BookAppointment onclose={closeWorkflow} />
		{:else if view === 'home'}
			<CommandCentre onresolve={handleCommand} {busy} />
		{:else if view === 'infonet'}
			<InfonetPage
				defaultChannel={$appState.infonetChannel}
				oncommand={handleCommand}
				onback={backFromInfoNet}
			/>
		{:else}
		<ModuleView title={meta.title} description={meta.description} empty={!meta.hasContent}>
			{#if meta.hasContent && view === 'transactions'}
				{#snippet content()}
					<div class="flex flex-col gap-2">
						<div class="flex items-center gap-2">
							<SearchField bind:value={txQuery} class="flex-1" placeholder="Search transactions" />
						</div>
						<div class="w-full max-w-full overflow-x-auto overflow-y-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel shadow-sm">
							<div class="min-w-[32rem]">
								{#each filteredTransactions as t (t.id)}
									<div class="flex items-center gap-3 border-b border-line-subtle px-4 py-3 last:border-b-0">
										<div class="min-w-0 flex-1">
											<p class="truncate text-sm font-medium text-ink" title={t.beneficiary}>{t.beneficiary}</p>
											<p class="truncate text-xs text-ink-tertiary" title={`${t.reference}, ${t.date}, ${t.purpose}`}>{t.reference}, {t.date}, {t.purpose}</p>
										</div>
										<span class="shrink-0 whitespace-nowrap text-sm font-semibold text-ink">{formatNaira(t.amount)}</span>
										<Status
											status={t.status === 'confirmed' ? 'success' : t.status === 'pending' ? 'warning' : 'danger'}
											label={t.status === 'confirmed' ? 'Confirmed' : t.status === 'pending' ? 'Pending' : 'Failed'}
											size="sm"
										/>
									</div>
								{:else}
									<div class="flex flex-col items-center gap-2 px-4 py-10 text-center">
										<p class="text-sm font-medium text-ink">No transactions match "{txQuery}"</p>
										<button type="button" onclick={() => (txQuery = '')} class="text-sm font-semibold text-accent-text hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">Clear search</button>
									</div>
								{/each}
							</div>
						</div>
					</div>
				{/snippet}
				{@render content()}
			{:else if meta.hasContent && view === 'appointments'}
				{#snippet appt()}
					<div class="flex flex-col gap-2">
						<SearchField bind:value={apptQuery} placeholder="Search appointments" />
						<div class="w-full max-w-full overflow-x-auto overflow-y-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel shadow-sm">
							<div class="min-w-[32rem]">
								{#each filteredAppointments as a (a.id)}
									<div class="flex items-center gap-3 border-b border-line-subtle px-4 py-3 last:border-b-0">
										<div class="min-w-0 flex-1">
											<p class="truncate text-sm font-medium text-ink" title={`${a.patient}, ${a.service}`}>{a.patient}, {a.service}</p>
											<p class="truncate text-xs text-ink-tertiary" title={`${a.facility}, ${a.date} at ${a.time}`}>{a.facility}, {a.date} at {a.time}</p>
										</div>
										<Status
											status={a.status === 'confirmed' ? 'success' : a.status === 'tentative' ? 'warning' : 'neutral'}
											label={a.status === 'confirmed' ? 'Confirmed' : a.status === 'tentative' ? 'Tentative' : 'Completed'}
											size="sm"
										/>
									</div>
								{:else}
									<div class="flex flex-col items-center gap-2 px-4 py-10 text-center">
										<p class="text-sm font-medium text-ink">No appointments match "{apptQuery}"</p>
										<button type="button" onclick={() => (apptQuery = '')} class="text-sm font-semibold text-accent-text hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">Clear search</button>
									</div>
								{/each}
							</div>
						</div>
					</div>
				{/snippet}
				{@render appt()}
			{:else if meta.hasContent && view === 'patients'}
				{#snippet patients()}
					<div class="flex flex-col gap-2">
						<SearchField bind:value={patientQuery} placeholder="Search patients" />
						<div class="w-full max-w-full overflow-x-auto overflow-y-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel shadow-sm">
							<div class="min-w-[32rem]">
								{#each filteredPatients as p (p.id)}
									<div class="flex items-center gap-3 border-b border-line-subtle px-4 py-3 last:border-b-0">
										<div class="min-w-0 flex-1">
											<p class="truncate text-sm font-medium text-ink" title={p.name}>{p.name}</p>
											<p class="truncate text-xs text-ink-tertiary" title={`${p.record}, ${p.careGiver}`}>{p.record}, {p.careGiver}</p>
										</div>
									</div>
								{:else}
									<div class="flex flex-col items-center gap-2 px-4 py-10 text-center">
										<p class="text-sm font-medium text-ink">No patients match "{patientQuery}"</p>
										<button type="button" onclick={() => (patientQuery = '')} class="text-sm font-semibold text-accent-text hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">Clear search</button>
									</div>
								{/each}
							</div>
						</div>
					</div>
				{/snippet}
				{@render patients()}
			{/if}
		</ModuleView>
	{/if}
	</div>
</Shell>

<Toast />