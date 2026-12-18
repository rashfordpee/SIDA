<script lang="ts">
	import { tick } from 'svelte';
	import { Eye, EyeOff, Info, Search, Upload, X, ChevronDown, Check } from '@lucide/svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import type { FieldKind, FieldOption, FieldVariant } from './fieldTypes';

	interface Props {
		variant: FieldVariant;
		kind?: FieldKind;
		label: string;
		value?: string;
		placeholder?: string;
		helper?: string;
		error?: string;
		/** short explainer shown in an Info tooltip beside the label; unset = no visual change */
		hint?: string;
		optional?: boolean;
		required?: boolean;
		disabled?: boolean;
		prefix?: string;
		suffix?: string;
		options?: FieldOption[];
		rows?: number;
		class?: string;
		/** lab demo control: force the floating/focused presentation */
		showFocus?: boolean;
		/** fired when the inner control loses focus (validation hook) */
		onBlur?: () => void;
		/** lab demo control: expose the inner control element (bind a ref for imperative focus) */
		elementRef?: (el: HTMLElement | null) => void;
	}

	let {
		variant,
		kind = 'text',
		label,
		value = $bindable(),
		placeholder = '',
		helper = '',
		error = '',
		hint = '',
		optional = false,
		required = false,
		disabled = false,
		prefix = '',
		suffix = '',
		options = [],
		rows = 3,
		class: klass = '',
		showFocus = false,
		onBlur,
		elementRef
	}: Props = $props();

	let fieldId = crypto.randomUUID();

	let focused = $state(false);
	let showPassword = $state(false);
	let comboOpen = $state(false);
	let comboQuery = $state('');
	let comboActive = $state(0);
	let comboButton = $state<HTMLButtonElement>();
	let comboFilter = $state<HTMLInputElement>();
	let selectOpen = $state(false);
	let selectUp = $state(false);
	let selectPositioned = $state(false);
	let selectPanel = $state<HTMLElement>();
	let selectActive = $state(0);
	let selectButton = $state<HTMLButtonElement>();
	let pinRefs: Array<HTMLInputElement | undefined> = [];
	let pins = $state(['', '', '', '']);
	let fileRef = $state<HTMLInputElement>();
	let fileName = $state('');
	let dragging = $state(false);
	let rootRef = $state<HTMLElement>();

	const hasValue = $derived(!!value);

	/** label sits above the field (no floating): the external variant, plus the
	 * controls that can't float — the PIN group and the file dropzone. */
	const labelAbove = $derived(variant === 'external' || kind === 'pin' || kind === 'file');
	const isFloating = $derived(!labelAbove);
	/** fields whose idle state shows a format hint (MM/DD/YY, 0.00) instead of the label */
	const formatHint = $derived(kind === 'date' || kind === 'number');

	const floating = $derived(
		focused ||
			hasValue ||
			showFocus ||
			(kind === 'combobox' && comboOpen) ||
			(kind === 'select' && selectOpen) ||
			(kind === 'file' && !!fileName)
	);

	/** colour is a focus indicator only — accent while focused/opened, gray otherwise,
	 * independent of whether the field has a value (which only drives position). */
	const colored = $derived(
		focused || showFocus || (kind === 'select' && selectOpen) || (kind === 'combobox' && comboOpen)
	);

	/** In floating variants the label is the placeholder for text-like fields —
	 * never render a second placeholder text beside it. Format-hint fields keep
	 * their hint (date/number); label-above fields show their placeholder. */
	const shownPlaceholder = $derived(
		isFloating
			? formatHint
				? placeholder
				: ''
			: (placeholder || (kind === 'select' || kind === 'combobox' ? 'Select…' : kind === 'file' ? 'Choose a file or drag it here' : ''))
	);

	const surface = $derived(
		variant === 'filled'
			? {
					control: 'border-transparent bg-elevated focus:border-accent',
					float: 'bg-elevated',
					label: 'text-ink-tertiary'
				}
			: variant === 'floating-strong'
				? {
						control: 'border-line-default bg-canvas focus:border-accent',
						float: 'bg-[var(--field-surface,var(--sida-surface-canvas))]',
						label: 'text-ink-tertiary'
					}
				: variant === 'floating-restrained'
					? {
							control: 'border-line-default bg-canvas focus:border-accent',
							float: 'bg-[var(--field-surface,var(--sida-surface-canvas))]',
							label: 'text-ink-tertiary'
						}
					: {
							control: 'border-line-default bg-canvas focus:border-accent',
							float: '',
							label: ''
						}
	);

	const floatPos = $derived(variant === 'filled' ? 'top-2 translate-y-0 scale-[0.78]' : 'top-0 -translate-y-1/2 scale-[0.78]');
	const labelLeft = $derived(prefix || kind === 'search' ? 'left-11' : 'left-4');
	const padL = $derived(prefix || kind === 'search' ? 'pl-11' : 'pl-4');
	const padR = $derived(
		kind === 'select' || kind === 'combobox'
			? 'pr-3'
			: suffix || kind === 'password' || kind === 'search'
				? 'pr-11'
				: 'pr-4'
	);
	const padV = $derived(variant === 'filled' ? 'pt-7 pb-3' : 'py-2.5');

	const fieldClass = $derived(
		`w-full rounded-[4px] border text-[16px] text-ink placeholder:text-ink-tertiary transition duration-150 ease-standard ` +
			`disabled:pointer-events-none disabled:opacity-50 hover:border-line-strong focus-visible:outline-none ` +
			`${surface.control} ${error ? 'border-danger' : ''} ${padV} ${padL} ${padR} ` +
			`${isFloating && kind !== 'textarea' ? 'h-14' : ''}`
	);

	const describedBy = $derived(
		[
			error ? `${fieldId}-error` : helper ? `${fieldId}-helper` : null,
			hint ? `${fieldId}-hint` : null
		]
			.filter(Boolean)
			.join(' ') || undefined
	);

	const inputType = $derived(
		kind === 'password' ? (showPassword ? 'text' : 'password') : kind === 'number' ? 'number' : kind === 'date' ? 'date' : kind === 'search' ? 'search' : 'text'
	);

	// ---- combobox ----
	const filteredOptions = $derived(
		options.filter((o) => o.label.toLowerCase().includes(comboQuery.toLowerCase().trim()))
	);
	const selectedLabel = $derived(options.find((o) => o.value === value)?.label ?? '');

	function openCombo() {
		if (disabled) return;
		comboOpen = true;
		comboQuery = '';
		comboActive = 0;
		requestAnimationFrame(() => comboFilter?.focus());
	}
	function closeCombo() {
		comboOpen = false;
		comboButton?.focus();
	}
	function selectCombo(v: string) {
		value = v;
		closeCombo();
	}
	function comboKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (!comboOpen) return openCombo();
			comboActive = Math.min(comboActive + 1, filteredOptions.length - 1);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			comboActive = Math.max(comboActive - 1, 0);
		} else if (e.key === 'Enter') {
			e.preventDefault();
			const opt = filteredOptions[comboActive];
			if (opt) selectCombo(opt.value);
		} else if (e.key === 'Escape') {
			e.preventDefault();
			closeCombo();
		}
	}

	// ---- select (custom listbox) ----
	function openSelect() {
		if (disabled) return;
		selectOpen = true;
		selectUp = false;
		selectPositioned = false;
		selectActive = Math.max(
			0,
			options.findIndex((o) => o.value === value)
		);
		void placeSelect();
	}

	/** Nearest scroll container above the trigger (fallback: viewport). */
	function scrollAncestor(el: HTMLElement | undefined): HTMLElement | null {
		let node = el?.parentElement ?? null;
		while (node) {
			const oy = getComputedStyle(node).overflowY;
			if (oy === 'auto' || oy === 'scroll') return node;
			node = node.parentElement;
		}
		return null;
	}

	async function placeSelect() {
		await tick();
		await new Promise((resolve) => requestAnimationFrame(resolve));
		if (!selectOpen || !selectButton || !selectPanel) return;
		const trigger = selectButton.getBoundingClientRect();
		const panelH = selectPanel.offsetHeight;
		const GAP = 4;
		const scroller = scrollAncestor(selectButton);
		const viewTop = scroller ? Math.max(scroller.getBoundingClientRect().top, 0) : 0;
		const viewBottom = scroller
			? Math.min(scroller.getBoundingClientRect().bottom, window.innerHeight)
			: window.innerHeight;
		const below = viewBottom - trigger.bottom - GAP;
		const above = trigger.top - viewTop - GAP;
		// Below wins when it fits; otherwise the roomier side wins and the
		// list's own max-h scroll handles the rest. Never a silent gap.
		selectUp = below < panelH && above >= below;
		selectPositioned = true;
	}
	function closeSelect() {
		selectOpen = false;
		selectButton?.focus();
	}
	function selectOption(v: string) {
		value = v;
		closeSelect();
	}
	function selectKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (!selectOpen) return openSelect();
			selectActive = Math.min(selectActive + 1, options.length - 1);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			selectActive = Math.max(selectActive - 1, 0);
		} else if (e.key === 'Enter') {
			e.preventDefault();
			if (!selectOpen) return openSelect();
			const opt = options[selectActive];
			if (opt && !opt.disabled) selectOption(opt.value);
		} else if (e.key === ' ' && !selectOpen) {
			e.preventDefault();
			openSelect();
		} else if (e.key === 'Escape') {
			e.preventDefault();
			closeSelect();
		}
	}

	// ---- pin ----
	$effect(() => {
		if (value) {
			const chars = value.split('').slice(0, 4);
			pins = ['', '', '', ''].map((_, i) => chars[i] ?? '');
		}
	});

	function pinInput(i: number) {
		const cleaned = pins[i].replace(/\D/g, '').slice(-1);
		pins = [...pins.slice(0, i), cleaned, ...pins.slice(i + 1)];
		if (cleaned && i < 3) pinRefs[i + 1]?.focus();
		value = pins.join('');
	}
	function pinKeydown(i: number, e: KeyboardEvent) {
		if (e.key === 'Backspace' && !pins[i] && i > 0) {
			e.preventDefault();
			pinRefs[i - 1]?.focus();
		}
	}

	// ---- file ----
	function pickFile() {
		if (disabled) return;
		fileRef?.click();
	}
	function onFileChange() {
		const f = fileRef?.files?.[0];
		fileName = f ? f.name : '';
	}

	// expose the root wrapper for imperative focus (lab demo hook)
	$effect(() => {
		elementRef?.(rootRef ?? null);
	});

	// close the combobox/select when clicking elsewhere
	$effect(() => {
		if (!comboOpen && !selectOpen) return;
		function onClick(e: MouseEvent) {
			const el = e.target as HTMLElement;
			if (
				!comboButton?.contains(el) &&
				!comboButton?.parentElement?.contains(el) &&
				!selectButton?.contains(el) &&
				!selectButton?.parentElement?.contains(el)
			) {
				comboOpen = false;
				selectOpen = false;
			}
		}
		window.addEventListener('mousedown', onClick);
		return () => window.removeEventListener('mousedown', onClick);
	});
</script>

<div class="w-full {klass}" bind:this={rootRef}>
	{#if labelAbove}
		<label for={fieldId} class="mb-2 block text-sm font-medium text-ink">
			{label}
			{#if required}<span class="text-danger"> *</span>{:else if optional}<span class="font-normal text-ink-tertiary"> (optional)</span>{/if}
		</label>
	{/if}

	<div class="relative {hint && !error && !helper ? 'mb-6' : ''}">
		{#if hint && !error && !helper}
			<!-- Layout B: below the field, right-aligned to the container edge,
				outside the label. Touch reveal waits on toggletip (OVL-04
				promotion) — the trigger hides on coarse pointers (no-hover)
				so no dead affordance ships. Reveal is icon-bound only: the
				Tooltip group wraps button + card, so field hover/focus never
				shows it; screen readers get the hint via describedby. -->
			<span class="absolute right-0 top-full mt-1 no-hover:hidden">
				<Tooltip content={hint} direction="top" placement="right" tooltipId="{fieldId}-hint">
					<button
						type="button"
						aria-label="More information"
						class="-m-4 flex shrink-0 items-center justify-center p-4 text-ink-tertiary transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring)"
					>
						<Info class={floating ? 'size-3' : 'size-3.5'} aria-hidden="true" />
					</button>
				</Tooltip>
			</span>
		{/if}
		{#if isFloating}
			<label
				for={fieldId}
				class="pointer-events-none absolute {labelLeft} z-10 origin-[0] whitespace-nowrap px-1 text-sm leading-none transition-all duration-150 ease-standard {
					floating ? floatPos : formatHint ? `${floatPos} opacity-0` : 'top-1/2 -translate-y-1/2 scale-100'
				} {floating ? surface.float : ''} {colored ? 'text-accent' : surface.label}"
			>
				{label}
				{#if required}<span class="text-danger"> *</span>{:else if optional}<span class="text-ink-disabled"> (optional)</span>{/if}
			</label>
		{/if}

		{#if kind === 'textarea'}
			<textarea
				id={fieldId}
				bind:value
				rows={rows}
				placeholder={shownPlaceholder}
				{disabled}
				aria-invalid={error ? 'true' : undefined}
				aria-describedby={describedBy}
				onfocus={() => (focused = true)}
				onblur={() => { focused = false; onBlur?.(); }}
				class="{fieldClass} min-h-24 resize-y"
			></textarea>
		{:else if kind === 'select'}
			<div class="relative">
				<button
					type="button"
					bind:this={selectButton}
					id={fieldId}
					aria-haspopup="listbox"
					aria-expanded={selectOpen}
					aria-controls={selectOpen ? `${fieldId}-select` : undefined}
					{disabled}
					onclick={selectOpen ? closeSelect : openSelect}
					onkeydown={selectKeydown}
					onfocus={() => (focused = true)}
					onblur={() => (focused = false)}
					class="{fieldClass} flex items-center gap-2 text-left {value ? '' : 'text-ink-tertiary'}"
				>
					<span class="min-w-0 flex-1 truncate">{value ? selectedLabel : shownPlaceholder}</span>
					<ChevronDown aria-hidden="true" class="size-4 shrink-0 text-ink-tertiary transition-transform {selectOpen ? 'rotate-180' : ''}" />
				</button>
				{#if selectOpen}
					<div
						role="listbox"
						id="{fieldId}-select"
						tabindex="-1"
						bind:this={selectPanel}
						onkeydown={selectKeydown}
						class="absolute left-0 right-0 z-40 overflow-hidden rounded-[4px] border border-line-default bg-canvas shadow-md {selectUp ? 'bottom-full mb-1' : 'mt-1'} {selectPositioned ? '' : 'invisible'}"
					>
						<ul class="max-h-60 overflow-y-auto py-1">
							{#each options as opt, i (opt.value)}
								<li
									role="option"
									aria-selected={opt.value === value}
									aria-disabled={opt.disabled ? 'true' : undefined}
									onmouseenter={() => (selectActive = i)}
									onclick={() => { if (!opt.disabled) selectOption(opt.value); }}
									onkeydown={(e) => {
										if (e.key === 'Enter' || e.key === ' ') {
											e.preventDefault();
											if (!opt.disabled) selectOption(opt.value);
										}
									}}
									class="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm {opt.disabled ? 'cursor-not-allowed opacity-50' : ''} {i === selectActive ? 'bg-elevated' : ''} {opt.value === value ? 'font-medium text-accent-text' : 'text-ink'}"
								>
									<span class="min-w-0 flex-1 truncate">{opt.label}</span>
									{#if opt.value === value}
										<Check aria-hidden="true" class="size-3.5 shrink-0" />
									{/if}
								</li>
							{/each}
						</ul>
					</div>
				{/if}
			</div>
		{:else if kind === 'combobox'}
			<div class="relative">
				<button
					type="button"
					bind:this={comboButton}
					id={fieldId}
					aria-haspopup="listbox"
					aria-expanded={comboOpen}
					aria-controls={comboOpen ? `${fieldId}-listbox` : undefined}
					{disabled}
					onclick={openCombo}
					onkeydown={comboKeydown}
					onfocus={() => (focused = true)}
					onblur={() => (focused = false)}
					class="{fieldClass} flex items-center gap-2 text-left {value ? '' : 'text-ink-tertiary'}"
				>
					<span class="min-w-0 flex-1 truncate">{value ? selectedLabel : shownPlaceholder}</span>
					<ChevronDown aria-hidden="true" class="size-4 shrink-0 text-ink-tertiary transition-transform {comboOpen ? 'rotate-180' : ''}" />
				</button>
				{#if comboOpen}
					<div
						role="listbox"
						id="{fieldId}-listbox"
						tabindex="-1"
						onkeydown={comboKeydown}
						class="absolute left-0 right-0 z-40 mt-1 overflow-hidden rounded-[4px] border border-line-default bg-canvas shadow-md"
					>
						<input
							bind:this={comboFilter}
							bind:value={comboQuery}
							type="text"
							aria-label="Search options"
							placeholder="Search options…"
							class="w-full border-b border-line-subtle bg-canvas px-3 py-2 text-[16px] text-ink placeholder:text-ink-tertiary"
						/>
						<ul class="max-h-52 overflow-y-auto py-1">
							{#each filteredOptions as opt, i (opt.value)}
								<li
									role="option"
									aria-selected={opt.value === value}
									onmouseenter={() => (comboActive = i)}
									onclick={() => selectCombo(opt.value)}
									onkeydown={(e) => {
										if (e.key === 'Enter' || e.key === ' ') {
											e.preventDefault();
											selectCombo(opt.value);
										}
									}}
									class="cursor-pointer px-3 py-2 text-sm {i === comboActive ? 'bg-elevated' : ''} {opt.value === value ? 'font-medium text-accent-text' : 'text-ink'}"
								>
									{opt.label}
								</li>
							{:else}
								<li class="px-3 py-2 text-sm text-ink-tertiary">No options match "{comboQuery}"</li>
							{/each}
						</ul>
					</div>
				{/if}
			</div>
		{:else if kind === 'pin'}
			<div
				class="flex items-center gap-2 rounded-[4px] border bg-canvas px-4 {error ? 'border-danger' : 'border-line-default'} {disabled ? 'pointer-events-none opacity-50' : ''} {focused || showFocus ? 'border-accent' : ''} {padV}"
			>
				{#each pins as _, i (i)}
					<input
						bind:this={pinRefs[i]}
						bind:value={pins[i]}
						type="text"
						inputmode="numeric"
						autocomplete="one-time-code"
						maxlength="2"
						aria-label="PIN digit {i + 1}"
						oninput={() => pinInput(i)}
						onkeydown={(e) => pinKeydown(i, e)}
						onfocus={() => (focused = true)}
						onblur={() => { focused = false; onBlur?.(); }}
						class="h-10 w-10 rounded-[4px] border border-line-default bg-canvas text-center text-[16px] text-ink focus:border-accent"
					/>
				{/each}
			</div>
		{:else if kind === 'file'}
			<div class="relative">
				<input
					bind:this={fileRef}
					type="file"
					class="sr-only"
					onchange={onFileChange}
					disabled={disabled}
					aria-hidden="true"
					tabindex="-1"
				/>
				<button
					type="button"
					id={fieldId}
					{disabled}
					onclick={pickFile}
					ondragover={(e) => { e.preventDefault(); dragging = true; }}
					ondragleave={() => (dragging = false)}
					ondrop={(e) => { e.preventDefault(); dragging = false; const f = e.dataTransfer?.files?.[0]; if (f) fileName = f.name; }}
					class="{fieldClass} flex items-center gap-3 {dragging ? 'border-accent bg-accent-subtle' : ''}"
				>
					<Upload aria-hidden="true" class="size-4 shrink-0 text-ink-tertiary" />
					<span class="truncate text-sm {fileName ? 'text-ink' : 'text-ink-tertiary'}">
						{fileName || shownPlaceholder}
					</span>
				</button>
			</div>
		{:else}
			<div class="relative">
				{#if prefix}
					<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-medium text-ink-tertiary">{prefix}</span>
				{:else if kind === 'search'}
					<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-ink-tertiary"><Search class="size-4" /></span>
				{/if}
				<input
					id={fieldId}
					type={inputType}
					bind:value
					placeholder={shownPlaceholder}
					{disabled}
					aria-invalid={error ? 'true' : undefined}
					aria-describedby={describedBy}
					onfocus={() => (focused = true)}
					onblur={() => { focused = false; onBlur?.(); }}
					class={fieldClass}
				/>
				{#if kind === 'password'}
					<button
						type="button"
						aria-label={showPassword ? 'Hide password' : 'Show password'}
						onclick={() => (showPassword = !showPassword)}
						class="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-tertiary transition hover:text-ink"
					>
						{#if showPassword}<EyeOff class="size-4" />{:else}<Eye class="size-4" />{/if}
					</button>
				{:else if kind === 'search' && value}
					<button
						type="button"
						aria-label="Clear search"
						onclick={() => (value = '')}
						class="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-tertiary transition hover:text-ink"
					>
						<X class="size-4" />
					</button>
				{:else if suffix}
					<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-ink-tertiary">{suffix}</span>
				{/if}
			</div>
		{/if}
	</div>

	{#if error || helper}
		{#if hint}
			<div class="mt-1.5 flex items-center justify-between gap-2">
				{#if error}
					<p class="text-xs font-medium text-danger" id="{fieldId}-error">{error}</p>
				{:else}
					<p class="text-xs text-ink-tertiary" id="{fieldId}-helper">{helper}</p>
				{/if}
				<span class="shrink-0 no-hover:hidden">
					<Tooltip content={hint} direction="top" placement="right" tooltipId="{fieldId}-hint">
						<button
							type="button"
							aria-label="More information"
							class="-m-4 flex shrink-0 items-center justify-center p-4 text-ink-tertiary transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring)"
						>
							<Info class="size-3" aria-hidden="true" />
						</button>
					</Tooltip>
				</span>
			</div>
		{:else if error}
			<p class="mt-1.5 text-xs font-medium text-danger" id="{fieldId}-error">{error}</p>
		{:else}
			<p class="mt-1.5 text-xs text-ink-tertiary" id="{fieldId}-helper">{helper}</p>
		{/if}
	{/if}
</div>
