<script lang="ts">
	import { X, Check } from '@lucide/svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		title?: string;
		description?: string;
		confirmLabel?: string;
		class?: string;
		children?: Snippet;
	}

	let {
		title = 'Confirm this action',
		description = 'This action affects a record in this workspace. Review the details before continuing — the change is applied immediately and can be adjusted later.',
		confirmLabel = 'Confirm',
		class: klass = '',
		children
	}: Props = $props();

	let open = $state(false);
	let confirmed = $state(false);
	let panel = $state<HTMLDivElement>();
	let previouslyFocused: HTMLElement | null = null;

	function openDialog() {
		previouslyFocused = document.activeElement as HTMLElement | null;
		open = true;
	}

	function close() {
		open = false;
		previouslyFocused?.focus?.();
		previouslyFocused = null;
	}

	function confirmAction() {
		confirmed = true;
		close();
	}

	function onKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') {
			close();
			return;
		}
		if (e.key !== 'Tab' || !panel) return;
		const focusables = Array.from(
			panel.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, select, textarea')
		).filter((el) => !el.hasAttribute('disabled'));
		if (!focusables.length) return;
		const first = focusables[0];
		const last = focusables[focusables.length - 1];
		const active = document.activeElement;
		if (e.shiftKey && (active === first || !panel.contains(active))) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && active === last) {
			e.preventDefault();
			first.focus();
		}
	}

	$effect(() => {
		if (!open) return;
		const first = panel?.querySelector<HTMLElement>('button:not([disabled]), [href], input, select, textarea');
		(first ?? panel)?.focus();
	});

	const rows = [
		{ title: 'Paying Lagos Industrial Suppliers', meta: '₦2,450,000 · today' },
		{ title: 'Settlement to Adebayo Osho', meta: '₦184,500 · yesterday' },
		{ title: 'Wallet top-up for team accounts', meta: '₦900,000 · 2 days ago' }
	];
</script>

<svelte:window onkeydown={onKeydown} />

<div class="relative flex h-full w-full flex-col overflow-hidden rounded-[4px] border border-line-subtle bg-canvas shadow-sm {klass}">
	<div class="flex items-center justify-between border-b border-line-subtle bg-panel px-4 py-2.5">
		<p class="text-sm font-semibold text-ink">Workspace activity</p>
		<span class="text-xs text-ink-tertiary">3 records</span>
	</div>

	<div class="flex-1 space-y-1.5 overflow-y-auto p-3">
		{#each rows as row (row.title)}
			<div class="flex items-center justify-between gap-3 rounded-[4px] px-3 py-2.5 hover:bg-elevated">
				<span class="min-w-0 truncate text-sm text-ink">{row.title}</span>
				<span class="shrink-0 text-xs tabular-nums text-ink-tertiary">{row.meta}</span>
			</div>
		{/each}
	</div>

	<div class="flex items-center justify-end gap-2 border-t border-line-subtle bg-panel px-4 py-3">
		<button
			type="button"
			onclick={openDialog}
			class="inline-flex min-h-[50px] items-center rounded-[var(--sida-radius-xs)] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			Open dialog
		</button>
		{#if confirmed}
			<p class="inline-flex items-center gap-1.5 rounded-[var(--sida-radius-xs)] bg-success-subtle px-2.5 py-1 text-xs font-medium text-success">
				<Check class="size-3.5" aria-hidden="true" />
				Confirmed — action applied to the workspace.
			</p>
		{/if}
	</div>

	{#if open}
		<div class="absolute inset-0 z-40 flex items-end justify-center p-4 @sm:items-center @sm:p-6">
			<div
				class="absolute inset-0 bg-(--sida-surface-overlay) transition-opacity duration-200"
				onclick={close}
				aria-hidden="true"
			></div>
			<div
				bind:this={panel}
				tabindex="-1"
				role="dialog"
				aria-modal="true"
				aria-labelledby="ovl1-title"
				aria-describedby="ovl1-desc"
				class="relative flex max-h-full w-full max-w-md flex-col rounded-[var(--sida-radius-sm)] bg-panel shadow-lg transition-all duration-200 ease-standard"
			>
				<header class="flex items-start gap-3 border-b border-line-subtle px-5 py-4">
					<div class="min-w-0 flex-1">
						<h2 id="ovl1-title" class="text-base font-semibold text-ink">{title}</h2>
						{#if description}
							<p id="ovl1-desc" class="mt-1 text-sm leading-relaxed text-ink-secondary">{description}</p>
						{/if}
					</div>
					<button
						type="button"
						aria-label="Close dialog"
						onclick={close}
						class="flex size-11 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						<X class="size-4" aria-hidden="true" />
					</button>
				</header>

				<div class="min-h-0 flex-1 overflow-y-auto px-5 py-4">
					{#if children}
						{@render children()}
					{:else}
						<p class="text-sm leading-relaxed text-ink-secondary">
							This action affects a record in this workspace. Review the details before continuing —
							the change will be applied immediately and can be adjusted later.
						</p>
					{/if}
				</div>

				<footer class="flex flex-col-reverse gap-2 border-t border-line-subtle px-5 py-4 @sm:flex-row @sm:justify-end">
					<button
						type="button"
						onclick={close}
						class="inline-flex min-h-[50px] items-center rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas px-4 text-sm font-medium text-ink transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
					>
						Cancel
					</button>
					<button
						type="button"
						onclick={confirmAction}
						class="inline-flex min-h-[50px] items-center rounded-[var(--sida-radius-xs)] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
					>
						{confirmLabel}
					</button>
				</footer>
			</div>
		</div>
	{/if}
</div>