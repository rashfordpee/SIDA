<script lang="ts">
	import type { Component } from 'svelte';
	import { ChevronDown, ChevronUp } from '@lucide/svelte';
	import PropBar from '../candidates/_shared/PropBar.svelte';
	import type { FieldKind, FieldOption } from '../candidates/inputs/_shared/fieldTypes';

	interface Props {
		field: Component<any>;
	}

	let { field: Field }: Props = $props();

	type DemoState = 'default' | 'focused' | 'filled' | 'error' | 'disabled';

	let mode = $state<DemoState>('default');
	let expanded = $state(false);
	let focusTarget = $state<HTMLElement>();
	let value = $state('');
	let error = $state('');

	$effect(() => {
		value = mode === 'filled' ? 'user@example.com' : '';
		error = mode === 'error' ? 'This email address is already in use.' : '';
	});

	$effect(() => {
		if (mode === 'focused') {
			focusTarget?.querySelector<HTMLElement>('input, textarea, select, button')?.focus();
		}
	});

	const stateOptions: Array<{ value: DemoState; label: string }> = [
		{ value: 'default', label: 'Default' },
		{ value: 'focused', label: 'Focused' },
		{ value: 'filled', label: 'Filled' },
		{ value: 'error', label: 'Error' },
		{ value: 'disabled', label: 'Disabled' }
	];

	const recipients: FieldOption[] = [
		{ value: 'lagos-industrial', label: 'Lagos Industrial Suppliers' },
		{ value: 'adebayo-osho', label: 'Adebayo Osho' },
		{ value: 'lekki-design', label: 'Lekki Design Studio' },
		{ value: 'abuja-food-mart', label: 'Abuja Food Mart' }
	];

	const channels: FieldOption[] = [
		{ value: 'bank', label: 'Bank transfer' },
		{ value: 'card', label: 'Debit card' },
		{ value: 'wallet', label: 'YOUreka wallet' }
	];

	const hintText = 'We only use this for receipts — never shared.';

	const kinds: Array<{ kind: FieldKind; label: string }> = [
		{ kind: 'text', label: 'Email address' },
		{ kind: 'textarea', label: 'Notes' },
		{ kind: 'password', label: 'Password' },
		{ kind: 'search', label: 'Search' },
		{ kind: 'number', label: 'Amount' },
		{ kind: 'select', label: 'Payment channel' },
		{ kind: 'combobox', label: 'Recipient' },
		{ kind: 'date', label: 'Preferred date' },
		{ kind: 'pin', label: 'Security PIN' },
		{ kind: 'file', label: 'Upload attachment' }
	];
</script>

<div class="flex w-full flex-col gap-4">
	<div class="flex flex-col gap-1 rounded-[4px] border border-line-subtle bg-canvas p-4 pb-8">
		<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Primary live specimen</p>
		<Field
			label="Email address"
			placeholder="you@example.com"
			value={value}
			{error}
			disabled={mode === 'disabled'}
			showFocus={mode === 'focused'}
			elementRef={(el: HTMLElement | null) => (focusTarget = el ?? undefined)}
		/>
		<div class="mt-4 border-t border-line-subtle pt-3">
			<PropBar label="State" options={stateOptions} value={mode} onchange={(v) => (mode = v as DemoState)} />
		</div>
		<div class="mt-4 border-t border-line-subtle pt-3">
			<p class="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Hint-populated twin</p>
			<Field label="Email address" placeholder="you@example.com" hint={hintText} />
		</div>
		<div class="mt-4 border-t border-line-subtle pt-3">
			<p class="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">
				Flip — scroll to the bottom, open the select, it opens upward
			</p>
			<div class="h-64 overflow-y-auto rounded-[4px] border border-line-subtle p-4">
				<div class="flex h-48 items-center">
					<p class="text-xs text-ink-tertiary">Scroll down — the select sits at the bottom with no room below.</p>
				</div>
				<Field kind="select" label="Payment channel" options={channels} placeholder="Select…" />
				<div class="h-8"></div>
			</div>
		</div>
		<div class="mt-4 border-t border-line-subtle pt-3">
			<p class="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">
				Panel surface (variable set)
			</p>
			<div class="rounded-[4px] border border-line-subtle bg-panel p-4 [--field-surface:var(--color-panel)]">
				<Field label="Display name" placeholder="Ada Lovelace" value="Ada Lovelace" />
			</div>
		</div>
	</div>

	<button
		type="button"
		aria-expanded={expanded}
		onclick={() => (expanded = !expanded)}
		class="inline-flex w-fit items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-xs font-semibold text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
	>
		<span class="text-ink-tertiary">Show full form family</span>
		<span class="flex size-4 items-center justify-center rounded-full border border-line-default text-ink-tertiary">
			{#if expanded}
				<ChevronUp class="size-3" aria-hidden="true" />
			{:else}
				<ChevronDown class="size-3" aria-hidden="true" />
			{/if}
		</span>
	</button>

	{#if expanded}
		<div class="flex flex-col gap-6 pb-8">
			{#each kinds as item (item.kind)}
				{#if item.kind === 'select'}
					<Field kind="select" label={item.label} options={channels} placeholder="Select…" hint={hintText} />
				{:else if item.kind === 'combobox'}
					<Field kind="combobox" label={item.label} options={recipients} placeholder="Search recipients…" hint={hintText} />
				{:else if item.kind === 'textarea'}
					<Field kind="textarea" label={item.label} placeholder="Add a note…" helper="Optional context for this record." hint={hintText} />
				{:else if item.kind === 'pin'}
					<Field kind="pin" label={item.label} required hint={hintText} />
				{:else if item.kind === 'file'}
					<Field kind="file" label={item.label} placeholder="Choose a file or drag it here" hint={hintText} />
				{:else if item.kind === 'search'}
					<Field kind="search" label={item.label} placeholder="Search transactions…" value="pending" hint={hintText} />
				{:else if item.kind === 'password'}
					<Field kind="password" label={item.label} placeholder="Enter your password" helper="At least 8 characters." hint={hintText} />
				{:else}
					<Field kind={item.kind} label={item.label} placeholder={item.kind === 'number' ? '0.00' : undefined} hint={hintText} />
				{/if}
			{/each}
		</div>
	{/if}
</div>