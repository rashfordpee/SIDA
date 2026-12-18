<script lang="ts">
	import { X } from '@lucide/svelte';

	interface Props {
		title?: string;
		class?: string;
	}

	let { title = 'Filters', class: klass = '' }: Props = $props();

	let open = $state(false);
	let panel = $state<HTMLDivElement>();
	let previouslyFocused: HTMLElement | null = null;

	function openSheet() {
		previouslyFocused = document.activeElement as HTMLElement | null;
		open = true;
	}
	function close() {
		open = false;
		previouslyFocused?.focus?.();
		previouslyFocused = null;
	}

	function onKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') return close();
		if (e.key !== 'Tab' || !panel) return;
		const focusables = Array.from(panel.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, select, textarea')).filter(
			(el) => !el.hasAttribute('disabled')
		);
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
		{ title: 'Lagos Industrial Suppliers', meta: '₦2,450,000 · today' },
		{ title: 'Adebayo Osho', meta: '₦184,500 · yesterday' },
		{ title: 'Lekki Design Studio', meta: '₦96,200 · Monday' },
		{ title: 'Abuja Food Mart', meta: '₦310,000 · Sunday' }
	];
</script>

<svelte:window onkeydown={onKeydown} />

<div class="relative flex h-full w-full flex-col overflow-hidden rounded-[4px] border border-line-subtle bg-canvas shadow-sm {klass}">
	<div class="flex items-center justify-between border-b border-line-subtle bg-panel px-4 py-2.5">
		<p class="text-sm font-semibold text-ink">Transactions</p>
		<span class="text-xs text-ink-tertiary">4 records</span>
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
			onclick={openSheet}
			class="inline-flex min-h-[50px] items-center rounded-[4px] border border-line-default bg-canvas px-4 text-sm font-medium text-ink transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			Open sheet
		</button>
	</div>

	<div
		class="absolute inset-0 z-40 flex justify-end @max-sm:items-end @max-sm:justify-center"
		inert={!open}
		aria-hidden={open ? undefined : 'true'}
	>
		<div
			class="absolute inset-0 bg-(--sida-surface-overlay) transition-opacity duration-200 {open ? 'opacity-100' : 'opacity-0'}"
			onclick={close}
			aria-hidden="true"
		></div>
		<div
			bind:this={panel}
			tabindex="-1"
			role="dialog"
			aria-modal="true"
			aria-label={title}
			class="relative flex h-full w-[min(24rem,100%)] flex-col bg-panel shadow-lg transition-transform duration-200 ease-standard @max-sm:h-[70%] @max-sm:w-full @max-sm:rounded-t-[12px] @max-sm:pb-[env(safe-area-inset-bottom)] {open
				? 'translate-x-0 @max-sm:translate-x-0 @max-sm:translate-y-0'
				: 'translate-x-full @max-sm:translate-x-0 @max-sm:translate-y-full'}"
		>
			<header class="flex items-center gap-3 border-b border-line-subtle px-4 py-3">
				<h2 class="flex-1 text-base font-semibold text-ink">{title}</h2>
				<button
					type="button"
					aria-label="Close sheet"
					onclick={close}
					class="flex size-11 items-center justify-center rounded-[4px] text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<X class="size-4" aria-hidden="true" />
				</button>
			</header>
			<div class="flex-1 space-y-3 overflow-y-auto px-4 py-4">
				<p class="text-sm text-ink-secondary">
					On a wide frame this is a right-side sheet. On a narrow frame it becomes a bottom sheet —
					the same content, repositioned for reach.
				</p>
				<label class="block text-sm font-medium text-ink">
					Search
					<input
						type="search"
						placeholder="Filter records…"
						class="mt-1.5 block min-h-11 w-full rounded-[4px] border border-line-default bg-canvas px-3 py-2 text-[16px] text-ink placeholder:text-ink-tertiary transition focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
					/>
				</label>
			</div>
			<footer class="border-t border-line-subtle px-4 py-3">
				<button
					type="button"
					onclick={close}
					class="inline-flex min-h-[50px] w-full items-center justify-center rounded-[4px] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					Apply
				</button>
			</footer>
		</div>
	</div>
</div>