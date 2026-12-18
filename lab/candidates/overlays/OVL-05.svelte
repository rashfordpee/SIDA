<script lang="ts">
	import { X, TriangleAlert, Trash2 } from '@lucide/svelte';

	interface Props {
		title?: string;
		class?: string;
	}

	let { title = 'Delete transaction record', class: klass = '' }: Props = $props();

	let open = $state(false);
	let deleted = $state(false);
	let confirmation = $state('');
	let panel = $state<HTMLDivElement>();
	let confirmInput = $state<HTMLInputElement>();
	let previouslyFocused: HTMLElement | null = null;

	const match = $derived(confirmation.trim() === 'DELETE');

	function openDialog() {
		previouslyFocused = document.activeElement as HTMLElement | null;
		open = true;
	}

	function close() {
		open = false;
		confirmation = '';
		previouslyFocused?.focus?.();
		previouslyFocused = null;
	}

	function confirmDelete() {
		if (!match) return;
		deleted = true;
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
		confirmInput?.focus();
	});

	const rows = [
		{ title: 'Lagos Industrial Suppliers', meta: '₦2,450,000 · today' },
		{ title: 'Adebayo Osho', meta: '₦184,500 · yesterday' },
		{ title: 'Lekki Design Studio', meta: '₦96,200 · Monday' }
	];
</script>

<svelte:window onkeydown={onKeydown} />

<div class="relative flex h-full w-full flex-col overflow-hidden rounded-[4px] border border-line-subtle bg-canvas shadow-sm {klass}">
	<div class="flex items-center justify-between border-b border-line-subtle bg-panel px-4 py-2.5">
		<p class="text-sm font-semibold text-ink">Recent transactions</p>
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
			class="inline-flex min-h-[50px] items-center gap-2 rounded-[var(--sida-radius-xs)] bg-danger px-4 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			<Trash2 class="size-4" aria-hidden="true" />
			Delete record
		</button>
		{#if deleted}
			<p class="rounded-[var(--sida-radius-xs)] bg-danger-subtle px-2.5 py-1 text-xs font-medium text-danger">
				Record deleted from this workspace.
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
				role="alertdialog"
				aria-modal="true"
				aria-labelledby="ovl5-title"
				aria-describedby="ovl5-desc"
				class="relative flex max-h-full w-full max-w-md flex-col rounded-[var(--sida-radius-sm)] bg-panel shadow-lg transition-all duration-200 ease-standard"
			>
				<header class="flex items-start gap-3 border-b border-line-subtle px-5 py-4">
					<div class="min-w-0 flex-1">
						<h2 id="ovl5-title" class="text-base font-semibold text-ink">{title}</h2>
						<p id="ovl5-desc" class="mt-1 text-sm leading-relaxed text-ink-secondary">
							This permanently removes the record and its audit trail from this workspace.
						</p>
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

				<div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-4">
					<div
						class="flex items-start gap-2.5 rounded-[var(--sida-radius-xs)] border border-danger/30 bg-danger-subtle px-3 py-2.5 text-sm text-danger"
					>
						<TriangleAlert class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
						<p class="leading-relaxed">
							This action cannot be undone. Any dispute, receipt or payment linked to the record will be
							lost.
						</p>
					</div>

					<label class="block text-sm font-medium text-ink">
						Type <span class="font-mono text-danger">DELETE</span> to confirm
						<input
							bind:this={confirmInput}
							bind:value={confirmation}
							type="text"
							autocomplete="off"
							placeholder="DELETE"
							aria-describedby="ovl5-hint"
							class="mt-1.5 block min-h-11 w-full rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas px-3 py-2 text-[16px] text-ink placeholder:text-ink-tertiary transition focus:border-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
						/>
					</label>
					<p id="ovl5-hint" class="text-xs text-ink-tertiary">
						The destructive button stays disabled until the word is typed exactly.
					</p>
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
						disabled={!match}
						onclick={confirmDelete}
						class="inline-flex min-h-[50px] items-center rounded-[var(--sida-radius-xs)] bg-danger px-4 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
					>
						Delete permanently
					</button>
				</footer>
			</div>
		</div>
	{/if}
</div>