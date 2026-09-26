<script lang="ts">
	interface Props {
		label?: string;
		checked?: boolean;
		disabled?: boolean;
		helper?: string;
		class?: string;
	}

	let {
		label,
		checked = $bindable(),
		disabled = false,
		helper = '',
		class: klass = ''
	}: Props = $props();

	// Audition specimen mode: no label passed → show a small settings row with
	// on / off / disabled states so the switch's real anatomy is visible.
	const specimen = $derived(label === undefined);
	let specimenOn = $state(true);
	let specimenOff = $state(false);

	interface Row {
		key: string;
		l: string;
		h: string;
		v: boolean;
		fn: (v: boolean) => void;
	}
	const rows = $derived.by((): Row[] => [
		{ key: 'on', l: 'Email notifications', h: 'Receive product and security updates', v: specimenOn, fn: (v: boolean) => (specimenOn = v) },
		{ key: 'off', l: 'Weekly digest', h: 'A summary of your activity', v: specimenOff, fn: (v: boolean) => (specimenOff = v) },
		{ key: 'disabled', l: 'Promotional emails', h: 'Locked by your organisation', v: false, fn: () => {} }
	]);
</script>

{#if specimen}
	<div class="flex w-full flex-col gap-3 {klass}">
		{#each rows as row (row.key)}
		<button
			type="button"
			role="switch"
			aria-checked={row.v}
			aria-label={row.l}
			disabled={row.key === 'disabled'}
			onclick={() => row.fn(!row.v)}
			class="group inline-flex items-center gap-3 text-left {row.key === 'disabled' ? 'cursor-not-allowed' : 'cursor-pointer'}"
		>
			<span
				aria-hidden="true"
				class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200 ease-standard group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-(--sida-focus-ring) {row.v ? 'border-accent bg-accent' : 'border-line-strong bg-elevated'} {row.key === 'disabled' ? 'opacity-50' : ''}"
			>
				<span
					class="absolute size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-standard {row.v ? 'translate-x-[calc(2.75rem_-_1rem_-_4px)]' : 'translate-x-[2px]'}"
				></span>
			</span>
			<span class="flex flex-col">
				<span class="text-sm text-ink">{row.l}</span>
				<span class="text-xs text-ink-tertiary">{row.h}</span>
			</span>
		</button>
		{/each}
	</div>
{:else}
	<button
		type="button"
		role="switch"
		aria-checked={checked}
		aria-label={label}
		disabled={disabled}
		onclick={() => (checked = !checked)}
		class="group inline-flex items-center gap-3 {disabled ? 'cursor-not-allowed' : 'cursor-pointer'} {klass}"
	>
		<span
			aria-hidden="true"
			class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200 ease-standard group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-(--sida-focus-ring) {checked ? 'border-accent bg-accent' : 'border-line-strong bg-elevated'} {disabled ? 'opacity-50' : ''}"
		>
			<span
				class="absolute size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-standard {checked ? 'translate-x-[calc(2.75rem_-_1rem_-_4px)]' : 'translate-x-[2px]'}"
			></span>
		</span>
		<span class="flex flex-col text-left">
			<span class="text-sm text-ink">{label}</span>
			{#if helper}<span class="text-xs text-ink-tertiary">{helper}</span>{/if}
		</span>
	</button>
{/if}