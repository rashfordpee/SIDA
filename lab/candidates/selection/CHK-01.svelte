<script lang="ts">
	import { Check } from '@lucide/svelte';

	interface Option {
		value: string;
		label: string;
		helper?: string;
		disabled?: boolean;
		/** render this option in the indeterminate (mixed) checkbox state */
		indeterminate?: boolean;
	}

	interface Props {
		kind?: 'checkbox' | 'radio';
		label?: string;
		options?: Option[];
		value?: string[] | string;
		disabled?: boolean;
		class?: string;
	}

	let {
		kind = 'checkbox',
		label = 'Membership privileges',
		options,
		value = $bindable(),
		disabled = false,
		class: klass = ''
	}: Props = $props();

	// Audition specimen mode: with no options prop, show a realistic checkbox
	// set (including a real indeterminate option) AND a radio group so both
	// patterns are visible in the one candidate.
	const specimen = $derived(!options || options.length === 0);

	const checkDefaults: Option[] = [
		{ value: 'dashboard', label: 'Dashboard access', helper: 'Can view the organisation dashboard' },
		{ value: 'transfers', label: 'Initiate transfers', indeterminate: true },
		{ value: 'reports', label: 'Export reports' },
		{ value: 'audit', label: 'Audit log access', disabled: true }
	];
	const radioDefaults: Option[] = [
		{ value: 'daily', label: 'Daily digest' },
		{ value: 'weekly', label: 'Weekly digest' },
		{ value: 'none', label: 'No email updates' }
	];

	let checkValue = $state<string[]>(['dashboard']);
	let indeterminateVals = $state<string[]>(['transfers']);
	let radioValue = $state('weekly');
	let checkboxGroupId = crypto.randomUUID();
	let radioGroupId = crypto.randomUUID();

	function toggleCheck(v: string) {
		if (disabled) return;
		indeterminateVals = indeterminateVals.filter((x) => x !== v);
		checkValue = checkValue.includes(v) ? checkValue.filter((x) => x !== v) : [...checkValue, v];
	}
	function toggleRadio(v: string) {
		if (disabled) return;
		radioValue = v;
	}
	function toggleProp(v: string) {
		if (disabled) return;
		if (kind === 'radio') {
			value = v;
		} else {
			const list = Array.isArray(value) ? value : [];
			value = list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
		}
	}

	const isCheckedProp = (v: string) => (kind === 'radio' ? value === v : Array.isArray(value) && value.includes(v));

	const controlClass = (checked: boolean, indeterminate: boolean) =>
		'relative flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border transition ' +
		(checked
			? 'border-accent bg-accent'
			: indeterminate
				? 'border-accent bg-accent-subtle'
				: 'border-line-default bg-canvas') +
		' peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--sida-focus-ring)';
</script>

<fieldset class="relative min-w-0 {klass}" disabled={disabled}>
	<legend class="mb-3 text-sm font-medium text-ink">
		{label}
	</legend>

	{#if specimen}
		<p class="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Checkbox set</p>
		<div class="flex flex-col gap-2">
			{#each checkDefaults as opt (opt.value)}
				{@const isDisabled = opt.disabled || disabled}
				{@const isChecked = checkValue.includes(opt.value)}
				{@const isMixed = indeterminateVals.includes(opt.value) && !isChecked}
				<label
					class="group inline-flex cursor-pointer items-center gap-3 rounded-[4px] px-1 py-0.5 transition hover:bg-elevated {opt.helper ? 'items-start' : 'items-center'} {isDisabled ? 'cursor-not-allowed opacity-50' : ''}"
				>
					<input
						type="checkbox"
						name={checkboxGroupId}
						checked={isChecked}
						indeterminate={indeterminateVals.includes(opt.value)}
						disabled={isDisabled}
						onchange={() => toggleCheck(opt.value)}
						class="peer sr-only"
					/>
					<span aria-hidden="true" class="{controlClass(isChecked, isMixed)}">
						{#if isMixed}
							<span class="absolute h-0.5 w-2.5 rounded-full bg-accent-text"></span>
						{:else}
							<Check aria-hidden="true" class="size-4 text-white transition {isChecked ? 'opacity-100' : 'opacity-0'}" />
						{/if}
					</span>
					<span class="flex flex-col">
						<span class="text-sm text-ink">{opt.label}</span>
						{#if opt.helper}<span class="text-xs text-ink-tertiary">{opt.helper}</span>{/if}
					</span>
				</label>
			{/each}
		</div>

		<p class="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Radio group</p>
		<div class="flex flex-col gap-2">
			{#each radioDefaults as opt (opt.value)}
				<label
					class="group inline-flex cursor-pointer items-center gap-3 rounded-[4px] px-1 py-0.5 transition hover:bg-elevated {opt.disabled || disabled ? 'cursor-not-allowed opacity-50' : ''}"
				>
					<input
						type="radio"
						name={radioGroupId}
						checked={radioValue === opt.value}
						disabled={opt.disabled || disabled}
						onchange={() => toggleRadio(opt.value)}
						class="peer sr-only"
					/>
					<span aria-hidden="true" class="{controlClass(radioValue === opt.value, false)} rounded-full">
						<span class="size-2.5 rounded-full bg-accent-contrast opacity-0 transition group-has-[:checked]:opacity-100"></span>
					</span>
					<span class="flex flex-col">
						<span class="text-sm text-ink">{opt.label}</span>
					</span>
				</label>
			{/each}
		</div>
	{:else}
		<div class="flex flex-col gap-2">
			{#each options as opt (opt.value)}
				{@const isChecked = isCheckedProp(opt.value)}
				{@const isDisabled = opt.disabled || disabled}
				{@const isMixed = kind === 'checkbox' && !!opt.indeterminate}
				<label
					class="group inline-flex cursor-pointer items-center gap-3 rounded-[4px] px-1 py-0.5 transition hover:bg-elevated {opt.helper ? 'items-start' : 'items-center'} {isDisabled ? 'cursor-not-allowed opacity-50' : ''}"
				>
					<input
						type={kind}
						name={checkboxGroupId}
						checked={isChecked}
						indeterminate={kind === 'checkbox' ? opt.indeterminate : undefined}
						disabled={isDisabled}
						onchange={() => toggleProp(opt.value)}
						class="peer sr-only"
					/>
					<span
						aria-hidden="true"
						class="{controlClass(isChecked, isMixed)} {kind === 'radio' ? 'rounded-full' : ''}"
					>
						{#if kind === 'radio'}
							<span class="size-2.5 rounded-full bg-accent-contrast opacity-0 transition group-has-[:checked]:opacity-100"></span>
						{:else if isMixed}
							<span class="absolute h-0.5 w-2.5 rounded-full bg-accent-text"></span>
						{:else}
							<Check aria-hidden="true" class="size-4 text-white transition {isChecked ? 'opacity-100' : 'opacity-0'}" />
						{/if}
					</span>
					<span class="flex flex-col">
						<span class="text-sm text-ink">{opt.label}</span>
						{#if opt.helper}<span class="text-xs text-ink-tertiary">{opt.helper}</span>{/if}
					</span>
				</label>
			{/each}
		</div>
	{/if}
</fieldset>