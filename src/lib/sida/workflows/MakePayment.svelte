<script lang="ts">
	import { ArrowLeft, ArrowRight, ReceiptText } from 'lucide-svelte';
	import TextInput from '$lib/sida/components/TextInput.svelte';
	import TextArea from '$lib/sida/components/TextArea.svelte';
	import Select from '$lib/sida/components/Select.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import StepIndicator from '$lib/sida/components/StepIndicator.svelte';
	import ReviewSummary from '$lib/sida/components/ReviewSummary.svelte';
	import LoadingState from '$lib/sida/components/LoadingState.svelte';
	import Dialog from '$lib/sida/components/Dialog.svelte';
	import { payBeneficiaries } from '$lib/mock/payiqueMock';
	import { toasts } from '$lib/sida/foundation/toasts';

	interface Props {
		onclose: () => void;
	}

	let { onclose }: Props = $props();

	const steps = [
		{ label: 'Beneficiary' },
		{ label: 'Amount' },
		{ label: 'Purpose' },
		{ label: 'Review' }
	];

	const purposeOptions = [
		{ value: 'invoice', label: 'Invoice payment' },
		{ value: 'personal', label: 'Personal transfer' },
		{ value: 'salary', label: 'Salary / wage' },
		{ value: 'refund', label: 'Refund' },
		{ value: 'other', label: 'Other' }
	];

	let step = $state(0);
	let beneficiary = $state('');
	let amount = $state('');
	let purpose = $state('');
	let note = $state('');
	let errors = $state<{ beneficiary?: string; amount?: string }>({});
	let phase = $state<'form' | 'processing' | 'done'>('form');
	let ref = $state(`RCT-${Math.floor(100000 + Math.random() * 899999)}`);
	const hasDraft = $derived(
		step > 0 || beneficiary !== '' || amount !== '' || purpose !== '' || note !== ''
	);
	let confirmClose = $state(false);

	const currency = new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' });
	const formattedAmount = $derived(amount === '' ? '' : currency.format(Number(amount)));

	function requestClose() {
		if (phase === 'done') {
			onclose();
			return;
		}
		if (hasDraft && phase === 'form') {
			confirmClose = true;
			return;
		}
		onclose();
	}

	function confirmAndClose() {
		confirmClose = false;
		onclose();
	}

	function beneficiaryLabel(): string {
		const b = payBeneficiaries.find((x) => x.id === beneficiary);
		return b ? `${b.name} (${b.bank} ${b.account})` : beneficiary;
	}

	function purposeLabel(): string {
		return purposeOptions.find((p) => p.value === purpose)?.label ?? purpose;
	}

	function validateStep(): boolean {
		const next: typeof errors = {};
		if (step === 0 && !beneficiary) next.beneficiary = 'Choose a beneficiary to continue.';
		if (step === 1 && (amount === '' || Number(amount) <= 0)) next.amount = 'Enter an amount greater than zero.';
		errors = next;
		return Object.keys(next).length === 0;
	}

	function focusFirstInvalid() {
		requestAnimationFrame(() => {
			const cands = [
				document.querySelector<HTMLElement>('[data-err-field]'),
				document.querySelector<HTMLElement>('[aria-invalid="true"]')
			];
			(cands.find((el) => el) ?? null)?.focus?.();
		});
	}

	function next() {
		if (phase !== 'form') return; // double-submit guard while processing
		if (!validateStep()) {
			focusFirstInvalid();
			return;
		}
		if (step < steps.length - 1) {
			step += 1;
			errors = {};
		} else {
			submit();
		}
	}

	function back() {
		errors = {};
		step = Math.max(0, step - 1);
	}

	function editTo(i: number) {
		errors = {};
		step = i;
	}

	function submit() {
		phase = 'processing';
		setTimeout(() => {
			phase = 'done';
			toasts.push({
				tone: 'success',
				title: 'Payment sent',
				description: `${formattedAmount} to ${beneficiaryLabel() || 'beneficiary'}`
			});
		}, 1400);
	}

	function copyReceipt() {
		if (navigator.clipboard) navigator.clipboard.writeText(ref).catch(() => {});
		toasts.push({ tone: 'information', title: 'Receipt reference ready', description: ref });
	}
</script>

<div class="flex min-h-0 w-full min-w-0 flex-1 flex-col gap-5 overflow-y-auto px-gutter py-6 md:px-8">
	{#if phase === 'done'}
		<div class="flex flex-col items-center gap-4 py-10 text-center">
			<span class="flex size-16 items-center justify-center rounded-full bg-success-subtle text-success"><ReceiptText size={30} aria-hidden="true" /></span>
			<h1 class="text-xl font-bold text-ink">Payment sent</h1>
			<p class="max-w-sm text-sm text-ink-secondary">
				{formattedAmount} to {beneficiaryLabel()} has been submitted. Your receipt reference is <span class="font-mono text-ink">{ref}</span>.
			</p>
			<div class="mt-2 flex flex-col gap-2 sm:flex-row">
				<Button variant="secondary" onclick={copyReceipt}>Copy receipt reference</Button>
				<Button variant="primary" onclick={onclose}>Back to command centre</Button>
			</div>
		</div>
	{:else}
		<header class="flex flex-col gap-3">
			<div class="flex items-center gap-2">
				<button type="button" onclick={requestClose} aria-label="Close payment workflow" class="flex size-11 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">
					<ArrowLeft size={18} />
				</button>
				<h1 class="text-lg font-bold text-ink">Make a payment</h1>
			</div>
			<StepIndicator {steps} current={step} />
		</header>

		{#if phase === 'processing'}
			<LoadingState label="Finalising your payment…" size="lg" class="py-16" />
		{:else}
			<div class="flex flex-col gap-4">
				{#if step === 0}
					<section class="flex flex-col gap-2">
						<span class="text-sm font-medium text-ink">Who are you paying?</span>
						<div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
							{#each payBeneficiaries as b (b.id)}
								<button
									type="button"
									onclick={() => (beneficiary = b.id)}
									aria-pressed={beneficiary === b.id}
									data-err-field={errors.beneficiary ? '' : undefined}
									class="flex flex-col items-start gap-1 rounded-[var(--sida-radius-sm)] border px-3 py-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {beneficiary === b.id ? 'border-accent bg-accent-subtle' : 'border-line-default bg-panel hover:border-line-strong'}">
									<span class="text-sm font-semibold text-ink">{b.name}</span>
									<span class="text-xs text-ink-tertiary">{b.bank}, {b.account}</span>
								</button>
							{/each}
						</div>
						{#if errors.beneficiary}<p class="text-xs font-medium text-danger">{errors.beneficiary}</p>{/if}
					</section>
				{:else if step === 1}
					<TextInput
						label="Amount"
						placeholder="0.00"
						type="number"
						min="0"
						bind:value={amount}
						error={errors.amount}
						helper={formattedAmount ? `Equals ${formattedAmount}` : undefined}
					/>
				{:else if step === 2}
					<Select label="Purpose" options={purposeOptions} bind:value={purpose} helper="Choose the reason for this payment." />
					<TextArea label="Note (optional)" placeholder="e.g. Invoice INV-2201" bind:value={note} rows={2} />
				{:else}
					<ReviewSummary
						title="Review payment"
						fields={[
							{ label: 'Beneficiary', value: beneficiaryLabel(), onedit: () => editTo(0) },
							{ label: 'Amount', value: formattedAmount || '—', onedit: () => editTo(1) },
							{ label: 'Purpose', value: purposeLabel() || '—', onedit: () => editTo(2) },
							...(note ? [{ label: 'Note', value: note, onedit: () => editTo(2) }] : [])
						]}
					/>
				{/if}
			</div>

			<footer class="mt-auto flex justify-between gap-2 pt-2">
				<Button variant="ghost" onclick={back} disabled={step === 0}>Back</Button>
				<Button variant="primary" onclick={next}>Continue</Button>
			</footer>
		{/if}
	{/if}

	{#if confirmClose}
		<Dialog
			bind:open={confirmClose}
			title="Leave this payment?"
			onclose={() => (confirmClose = false)}
		>
			<p class="text-sm text-ink-secondary">
				Your entered beneficiary, amount and purpose will be discarded. This payment has not been sent.
			</p>
			{#snippet actions()}
				<Button variant="ghost" onclick={() => (confirmClose = false)}>Keep editing</Button>
				<Button variant="danger" onclick={confirmAndClose}>Discard and leave</Button>
			{/snippet}
		</Dialog>
	{/if}
</div>