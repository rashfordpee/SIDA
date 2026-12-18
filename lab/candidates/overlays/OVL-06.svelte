<script lang="ts">
	import { X, Check, ArrowLeft, CreditCard } from '@lucide/svelte';

	interface Props {
		title?: string;
		class?: string;
	}

	let { title = 'Report this transaction', class: klass = '' }: Props = $props();

	let open = $state(false);
	let reason = $state('');
	let submitted = $state(false);
	let previouslyFocused: HTMLElement | null = null;

	const reasons = [
		{ value: 'duplicate', label: 'Duplicate transaction' },
		{ value: 'fraud', label: 'Unauthorised / fraudulent' },
		{ value: 'wrong-amount', label: 'Wrong amount' },
		{ value: 'missing', label: 'Received nothing' }
	];

	function openSheet() {
		previouslyFocused = document.activeElement as HTMLElement | null;
		open = true;
	}

	function close() {
		open = false;
		previouslyFocused?.focus?.();
		previouslyFocused = null;
	}

	function submit() {
		if (!reason) return;
		submitted = true;
		close();
	}

	function onKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') return close();
		if (e.key !== 'Tab') return;
		const focusables = Array.from(
			document.querySelectorAll<HTMLElement>('[data-ovl6-sheet] button:not([disabled]), [data-ovl6-sheet] input')
		);
		if (!focusables.length) return;
		const first = focusables[0];
		const last = focusables[focusables.length - 1];
		const active = document.activeElement;
		if (e.shiftKey && active === first) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && active === last) {
			e.preventDefault();
			first.focus();
		}
	}
</script>

<svelte:window onkeydown={onKeydown} />

<div class="relative flex h-full w-full flex-col overflow-hidden rounded-[4px] border border-line-subtle bg-canvas shadow-sm {klass}">
	<div class="flex items-center gap-2 border-b border-line-subtle bg-panel px-4 py-2.5">
		<ArrowLeft class="size-4 text-ink-tertiary" aria-hidden="true" />
		<p class="text-sm font-semibold text-ink">Transaction details</p>
	</div>

	<div class="flex-1 overflow-y-auto p-4">
		<div class="flex flex-col items-center gap-1 pb-4 pt-6 text-center">
			<span class="flex size-11 items-center justify-center rounded-full bg-accent-subtle text-accent-text">
				<CreditCard class="size-5" aria-hidden="true" />
			</span>
			<p class="mt-2 text-xl font-semibold tabular-nums text-ink">₦2,450,000</p>
			<p class="text-sm text-ink-tertiary">Lagos Industrial Suppliers · today</p>
		</div>
		<div class="space-y-2.5">
			<div class="flex items-center justify-between rounded-[4px] bg-panel px-3 py-2.5">
				<span class="text-sm text-ink-tertiary">Reference</span>
				<span class="text-sm tabular-nums text-ink">PAY-8F3K-2291</span>
			</div>
			<div class="flex items-center justify-between rounded-[4px] bg-panel px-3 py-2.5">
				<span class="text-sm text-ink-tertiary">Status</span>
				<span class="rounded-[4px] bg-success-subtle px-2 py-0.5 text-xs font-medium text-success">Completed</span>
			</div>
		</div>
	</div>

	<div class="border-t border-line-subtle bg-panel px-4 py-3">
		<button
			type="button"
			onclick={openSheet}
			class="inline-flex min-h-[50px] w-full items-center justify-center rounded-[var(--sida-radius-xs)] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			Report issue
		</button>
		{#if submitted}
			<p class="mt-2 inline-flex items-center gap-1.5 rounded-[var(--sida-radius-xs)] bg-success-subtle px-2.5 py-1 text-xs font-medium text-success">
				<Check class="size-3.5" aria-hidden="true" />
				Report submitted — we’ll investigate.
			</p>
		{/if}
	</div>

	<div class="absolute inset-0 z-40 flex items-end overflow-hidden" inert={!open} aria-hidden={open ? undefined : 'true'}>
		<div
			class="absolute inset-0 bg-(--sida-surface-overlay) transition-opacity duration-200 {open ? 'opacity-100' : 'opacity-0'}"
			onclick={close}
			aria-hidden="true"
		></div>
		<div
			data-ovl6-sheet
			tabindex="-1"
			role="dialog"
			aria-modal="true"
			aria-label={title}
			class="relative flex max-h-[85%] w-full flex-col rounded-t-[16px] bg-panel shadow-lg transition-transform duration-200 ease-standard pb-[env(safe-area-inset-bottom)] {open
				? 'translate-y-0'
				: 'translate-y-full'}"
		>
			<div class="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-line-strong" aria-hidden="true"></div>

			<header class="flex items-center gap-3 px-4 pb-2 pt-3">
				<h2 class="flex-1 text-base font-semibold text-ink">{title}</h2>
				<button
					type="button"
					aria-label="Close bottom sheet"
					onclick={close}
					class="flex size-11 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<X class="size-4" aria-hidden="true" />
				</button>
			</header>

			<div class="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3">
				<p class="text-sm text-ink-secondary">Choose the reason so we can route it to the right team.</p>
				<div class="flex flex-col gap-1.5">
					{#each reasons as opt (opt.value)}
						<label
							class="flex cursor-pointer items-center gap-3 rounded-[var(--sida-radius-xs)] border px-3 py-2.5 transition {reason === opt.value ? 'border-accent bg-accent-subtle' : 'border-line-default bg-canvas hover:border-line-strong'}"
						>
							<input
								type="radio"
								name="ovl6-reason"
								value={opt.value}
								checked={reason === opt.value}
								onchange={() => (reason = opt.value)}
								class="peer sr-only"
							/>
							<span
								aria-hidden="true"
								class="flex size-4.5 shrink-0 items-center justify-center rounded-full border transition peer-checked:border-accent peer-checked:bg-accent"
							>
								<span class="size-2 rounded-full bg-accent-contrast opacity-0 transition peer-checked:opacity-100"></span>
							</span>
							<span class="text-sm text-ink">{opt.label}</span>
						</label>
					{/each}
				</div>
			</div>

			<footer class="border-t border-line-subtle px-4 py-3">
				<button
					type="button"
					disabled={!reason}
					onclick={submit}
					class="inline-flex min-h-[50px] w-full items-center justify-center rounded-[var(--sida-radius-xs)] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					Submit report
				</button>
			</footer>
		</div>
	</div>
</div>