<script lang="ts">
	import { tick } from 'svelte';
	import { ChevronDown, Check } from '@lucide/svelte';
	import {
		fieldFloatingLabelClass,
		fieldLabelTint,
		fieldLegendClass,
		fieldLegendTextClass,
		fieldOverlayClass,
		fieldSurfaceClass
	} from '$lib/sida/foundation/fieldBase';

	interface Option {
		value: string;
		label: string;
		disabled?: boolean;
	}

	interface Props {
		/** The visible field label */
		label: string;
		/** The choices: { value, label, disabled? } */
		options: Option[];
		/** The picked value (two-way) */
		value?: string;
		/** Greyed-out hint text */
		placeholder?: string;
		/** Error message (empty means valid) */
		error?: string;
		/** Helper text shown below the field when there is no error */
		helper?: string;
		/** Disables the dropdown */
		disabled?: boolean;
		/** Marks the field as required with an asterisk */
		required?: boolean;
		/** Marks the field as optional when not required */
		optional?: boolean;
		/** Field size: small or medium */
		size?: 'sm' | 'md';
		/** Extra classes on the root element. */
		class?: string;
		/** fired with the newly selected value */
		onchange?: (value: string) => void;
		[key: string]: unknown;
	}

	let {
		label,
		options,
		value = $bindable(),
		placeholder = 'Select…',
		error = '',
		helper = '',
		disabled = false,
		required = false,
		optional = false,
		size = 'md',
		class: klass = '',
		onchange,
		...rest
	}: Props = $props();

	const fieldId = crypto.randomUUID();

	let focused = $state(false);
	let open = $state(false);
	let openUp = $state(false);
	let positioned = $state(false);
	let panelEl = $state<HTMLElement>();
	let active = $state(0);
	let triggerEl = $state<HTMLButtonElement>();
	let rootEl = $state<HTMLDivElement>();

	const selectedLabel = $derived(options.find((o) => o.value === value)?.label ?? '');
	const floating = $derived(focused || open || !!value);
	const heightClass = $derived(size === 'sm' ? 'h-12' : 'h-14');

	function openSelect() {
		if (disabled) return;
		open = true;
		openUp = false;
		positioned = false;
		active = Math.max(0, options.findIndex((o) => o.value === value));
		void placePanel();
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

	async function placePanel() {
		await tick();
		await new Promise((resolve) => requestAnimationFrame(resolve));
		if (!open || !triggerEl || !panelEl) return;
		const trigger = triggerEl.getBoundingClientRect();
		const panelH = panelEl.offsetHeight;
		const GAP = 4;
		const scroller = scrollAncestor(triggerEl);
		const viewTop = scroller ? Math.max(scroller.getBoundingClientRect().top, 0) : 0;
		const viewBottom = scroller
			? Math.min(scroller.getBoundingClientRect().bottom, window.innerHeight)
			: window.innerHeight;
		const below = viewBottom - trigger.bottom - GAP;
		const above = trigger.top - viewTop - GAP;
		// Below wins when it fits; otherwise the roomier side wins and the
		// list's own max-h scroll handles the rest. Never a silent gap.
		openUp = below < panelH && above >= below;
		positioned = true;
	}
	function closeSelect() {
		open = false;
		triggerEl?.focus();
	}
	function selectOption(v: string) {
		value = v;
		onchange?.(v);
		closeSelect();
	}
	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (!open) return openSelect();
			active = Math.min(active + 1, options.length - 1);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			active = Math.max(active - 1, 0);
		} else if (e.key === 'Enter') {
			e.preventDefault();
			if (!open) return openSelect();
			const opt = options[active];
			if (opt && !opt.disabled) selectOption(opt.value);
		} else if (e.key === ' ' && !open) {
			e.preventDefault();
			openSelect();
		} else if (e.key === 'Escape') {
			e.preventDefault();
			closeSelect();
		}
	}

	// close the listbox when clicking elsewhere
	$effect(() => {
		if (!open) return;
		function onClick(e: MouseEvent) {
			const el = e.target as HTMLElement;
			if (rootEl && !rootEl.contains(el)) closeSelect();
		}
		window.addEventListener('mousedown', onClick);
		return () => window.removeEventListener('mousedown', onClick);
	});
</script>

<div class="flex w-full flex-col gap-1.5 {klass}" bind:this={rootEl}>
	<div class="relative group">
		<label
			for={fieldId}
			class="pointer-events-none absolute left-4 z-10 max-w-[calc(100%-2rem)] origin-left truncate px-1 text-sm leading-none transition-[top,transform,color] duration-fast ease-standard {fieldFloatingLabelClass(floating)} {fieldLabelTint(focused)}"
		>
			{label}
			{#if required}<span class="text-danger"> *</span>{:else if optional}<span class="text-ink-disabled"> (optional)</span>{/if}
		</label>
		<!-- svelte-ignore a11y_role_supports_aria_props_implicit: custom listbox trigger;
		     aria-invalid is intentional so form validation can target this control -->
		<button
			{...rest}
			type="button"
			bind:this={triggerEl}
			id={fieldId}
			aria-haspopup="listbox"
			aria-expanded={open}
			aria-controls={open ? `${fieldId}-listbox` : undefined}
			aria-describedby={error ? `${fieldId}-error` : helper ? `${fieldId}-helper` : undefined}
			aria-invalid={error ? 'true' : undefined}
			{disabled}
			onclick={open ? closeSelect : openSelect}
			onkeydown={onKeydown}
			onfocus={() => (focused = true)}
			onblur={() => (focused = false)}
			class="{fieldSurfaceClass} relative z-0 flex items-center gap-2 text-left pl-4 pr-3 active:translate-y-px {heightClass} {value ? '' : 'text-ink-tertiary'}"
		>
			<span class="min-w-0 flex-1 truncate">{value ? selectedLabel : ''}</span>
			<ChevronDown aria-hidden="true" class="size-4 shrink-0 text-ink-tertiary transition-transform {open ? 'rotate-180' : ''}" />
		</button>
		<fieldset aria-hidden="true" class={fieldOverlayClass({ error, focused, disabled })}>
			<legend class={fieldLegendClass(floating)}>
				<span class={fieldLegendTextClass}>{label}{#if required}{' *'}{:else if optional}{' (optional)'}{/if}</span>
			</legend>
		</fieldset>
		{#if open}
			<div
				role="listbox"
				id="{fieldId}-listbox"
				tabindex="-1"
				bind:this={panelEl}
				onkeydown={onKeydown}
				class="absolute left-0 right-0 z-40 overflow-hidden rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas shadow-md {openUp ? 'bottom-full mb-1' : 'mt-1'} {positioned ? '' : 'invisible'}"
			>
				<ul class="max-h-60 overflow-y-auto py-1">
					{#each options as opt, i (opt.value)}
						<li
							role="option"
							aria-selected={opt.value === value}
							aria-disabled={opt.disabled ? 'true' : undefined}
							onmouseenter={() => (active = i)}
							onclick={() => {
								if (!opt.disabled) selectOption(opt.value);
							}}
							onkeydown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault();
									if (!opt.disabled) selectOption(opt.value);
								}
							}}
							class="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm active:bg-state-hover {opt.disabled ? 'cursor-not-allowed opacity-50' : ''} {i === active ? 'bg-elevated' : ''} {opt.value === value ? 'font-medium text-accent-text' : 'text-ink'}"
						>
							<span class="min-w-0 flex-1 truncate">{opt.label}</span>
							{#if opt.value === value}
								<Check aria-hidden="true" class="size-3.5 shrink-0" />
							{/if}
						</li>
					{:else}
						<li class="px-3 py-2 text-sm text-ink-tertiary">No options</li>
					{/each}
				</ul>
			</div>
		{/if}
	</div>
	{#if error}
		<p class="text-xs font-medium text-danger" id="{fieldId}-error">{error}</p>
	{:else if helper}
		<p class="text-xs text-ink-tertiary" id="{fieldId}-helper">{helper}</p>
	{/if}
</div>