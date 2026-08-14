<script lang="ts">
	import { ArrowLeft, ArrowRight, CalendarCheck } from 'lucide-svelte';
	import Select from '$lib/sida/components/Select.svelte';
	import TextArea from '$lib/sida/components/TextArea.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import StepIndicator from '$lib/sida/components/StepIndicator.svelte';
	import ReviewSummary from '$lib/sida/components/ReviewSummary.svelte';
	import LoadingState from '$lib/sida/components/LoadingState.svelte';
	import Dialog from '$lib/sida/components/Dialog.svelte';
	import { facilities, clinicalServices } from '$lib/mock/cliniqxMock';
	import { toasts } from '$lib/sida/foundation/toasts';

	interface Props {
		onclose: () => void;
	}

	let { onclose }: Props = $props();

	const steps = [
		{ label: 'Facility' },
		{ label: 'Service' },
		{ label: 'Date & time' },
		{ label: 'Review' }
	];

	const facilityOptions = facilities.map((f) => ({ value: f, label: f }));
	const serviceOptions = clinicalServices.map((s) => ({ value: s, label: s }));
	const dateOptions = ['Today', 'Tomorrow', 'Sat 15 Aug', 'Mon 17 Aug'].map((d) => ({ value: d, label: d }));
	const timeOptions = ['08:00', '09:30', '11:00', '13:30', '15:00', '16:30'].map((t) => ({ value: t, label: t }));

	let step = $state(0);
	let facility = $state('');
	let service = $state('');
	let date = $state('Tomorrow');
	let time = $state('');
	let note = $state('');
	let errors = $state<{ facility?: string; service?: string; time?: string }>({});
	let phase = $state<'form' | 'processing' | 'done'>('form');
	let ref = $state(`APT-${Math.floor(10000 + Math.random() * 89999)}`);
	const hasDraft = $derived(
		step > 0 || facility !== '' || service !== '' || time !== '' || note !== ''
	);
	let confirmClose = $state(false);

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

	function validateStep(): boolean {
		const next: typeof errors = {};
		if (step === 0 && !facility) next.facility = 'Choose a facility to continue.';
		if (step === 1 && !service) next.service = 'Choose a service to continue.';
		if (step === 2 && !time) next.time = 'Pick an available time slot.';
		errors = next;
		return Object.keys(next).length === 0;
	}

	function focusFirstInvalid() {
		requestAnimationFrame(() => {
			const el = document.querySelector<HTMLElement>('[aria-invalid="true"]');
			el?.focus();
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
				title: 'Appointment booked',
				description: `${serviceOptionLabel()}, ${date} at ${time}`
			});
		}, 1400);
	}

	function serviceOptionLabel(): string {
		return serviceOptions.find((s) => s.value === service)?.label ?? (service || 'Appointment');
	}

	function copyRef() {
		if (navigator.clipboard) navigator.clipboard.writeText(ref).catch(() => {});
		toasts.push({ tone: 'information', title: 'Appointment reference ready', description: ref });
	}
</script>

<div class="flex min-h-0 w-full min-w-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-y-contain px-gutter py-6 md:px-8">
	{#if phase === 'done'}
		<div class="flex flex-col items-center gap-4 py-10 text-center">
			<span class="flex size-16 items-center justify-center rounded-full bg-success-subtle text-success"><CalendarCheck size={30} aria-hidden="true" /></span>
			<h1 class="text-xl font-bold text-ink">Appointment booked</h1>
			<p class="max-w-sm text-sm text-ink-secondary">
				{serviceOptionLabel()} at {facility}, {date} at {time}. Reference <span class="font-mono text-ink">{ref}</span>.
			</p>
			<div class="mt-2 flex flex-col gap-2 sm:flex-row">
				<Button variant="secondary" onclick={copyRef}>Copy reference</Button>
				<Button variant="primary" onclick={onclose}>Back to command centre</Button>
			</div>
		</div>
	{:else}
		<header class="flex flex-col gap-3">
			<div class="flex items-center gap-2">
				<button type="button" onclick={requestClose} aria-label="Close appointment workflow" class="flex size-11 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">
					<ArrowLeft size={18} />
				</button>
				<h1 class="text-lg font-bold text-ink">Book an appointment</h1>
			</div>
			<StepIndicator {steps} current={step} />
		</header>

		{#if phase === 'processing'}
			<LoadingState label="Confirming your appointment…" size="lg" class="py-16" />
		{:else}
			<div class="flex flex-col gap-4">
				{#if step === 0}
					<Select label="Facility" options={facilityOptions} bind:value={facility} error={errors.facility} helper="Where should the appointment take place?" />
				{:else if step === 1}
					<Select label="Service" options={serviceOptions} bind:value={service} error={errors.service} helper="What type of care is needed?" />
				{:else if step === 2}
					<Select label="Preferred date" options={dateOptions} bind:value={date} />
					<Select label="Available time" options={timeOptions} bind:value={time} error={errors.time} />
					<TextArea label="Note (optional)" placeholder="e.g. Patient prefers a morning slot" bind:value={note} rows={2} />
				{:else}
					<ReviewSummary
						title="Review appointment"
						fields={[
							{ label: 'Facility', value: facility || '—', onedit: () => editTo(0) },
							{ label: 'Service', value: serviceOptionLabel(), onedit: () => editTo(1) },
							{ label: 'Date', value: date, onedit: () => editTo(2) },
							{ label: 'Available time', value: time || '—', onedit: () => editTo(2) },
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
			title="Leave this appointment?"
			onclose={() => (confirmClose = false)}
		>
			<p class="text-sm text-ink-secondary">
				Your entered facility, service and time will be discarded. No appointment has been booked.
			</p>
			{#snippet actions()}
				<Button variant="ghost" onclick={() => (confirmClose = false)}>Keep editing</Button>
				<Button variant="danger" onclick={confirmAndClose}>Discard and leave</Button>
			{/snippet}
		</Dialog>
	{/if}
</div>