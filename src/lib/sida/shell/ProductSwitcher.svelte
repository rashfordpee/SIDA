<script lang="ts">
	import { Check, LayoutGrid } from '@lucide/svelte';
	import { activeProduct, switchProduct } from './appstate';
	import { products, productsVersion } from '$lib/sida/config';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import type { ProductConfig } from '$lib/sida/config/types';

	interface Props {
		/**
		 * Switcher visibility. `auto` (default) hides the switcher when one or
		 * fewer *internal* products are registered — a landing-only or
		 * externally-hosted product needs no switching machinery. `always` /
		 * `never` override the derivation. This replaces a manual
		 * usesTransactionalShell-style boolean with a self-maintaining rule.
		 */
		mode?: 'auto' | 'always' | 'never';
		class?: string;
	}

	let { mode = 'auto', class: klass = '' }: Props = $props();

	// Reactive product list: `products` is a plain mutated record, so the
	// version counter subscription is what re-renders on (re-)registration.
	const productList: ProductConfig[] = $derived.by(() => {
		$productsVersion;
		return Object.values(products);
	});
	const internalCount = $derived(productList.filter((p) => !p.externalUrl).length);
	const hidden = $derived(mode === 'never' || (mode === 'auto' && internalCount <= 1));

	const product = $derived($activeProduct);

	let open = $state(false);
	let triggerEl = $state<HTMLElement>();
	let menuEl = $state<HTMLElement>();

	function toggle() {
		if (open) {
			close();
		} else {
			open = true;
		}
	}

	function close() {
		open = false;
		triggerEl?.focus();
	}

	function select(p: ProductConfig) {
		// External products live on their own domain: full navigation, never
		// internal state switching.
		if (p.externalUrl) {
			window.location.href = p.externalUrl;
			return;
		}
		if (p.id !== product.id) switchProduct(p.id);
		close();
	}

	function isCurrent(pid: string) {
		return product.id === pid;
	}

	const ITEM_SELECTOR = '[role="menuitemradio"],[role="menuitem"]';

	// Move focus within the options (roving menuitemradio behaviour).
	function onMenuKeydown(e: KeyboardEvent) {
		const items = Array.from(menuEl?.querySelectorAll<HTMLButtonElement | HTMLAnchorElement>(ITEM_SELECTOR) ?? []);
		if (items.length === 0) return;
		const current = items.indexOf(document.activeElement as HTMLButtonElement);
		let next = -1;
		if (e.key === 'ArrowDown') next = current === -1 ? 0 : (current + 1) % items.length;
		else if (e.key === 'ArrowUp')
			next = current === -1 ? items.length - 1 : (current - 1 + items.length) % items.length;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = items.length - 1;
		if (next !== -1) {
			e.preventDefault();
			items[next].focus();
		}
	}

	// Escape closes from anywhere while the menu is open.
	function onWindowKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && open) {
			e.preventDefault();
			close();
		}
	}

	// Focus the current product's option as the menu opens so the keyboard can
	// navigate immediately without a tab-stop reset.
	$effect(() => {
		if (open) {
			window.addEventListener('keydown', onWindowKeydown);
			requestAnimationFrame(() => {
				const current = menuEl?.querySelector<HTMLElement>(
					'[role="menuitemradio"][aria-checked="true"]'
				);
				(current ?? menuEl?.querySelector<HTMLElement>(ITEM_SELECTOR))?.focus();
			});
			return () => window.removeEventListener('keydown', onWindowKeydown);
		}
	});
</script>

<!-- Product switcher trigger in the context bar's control cluster: a compact
     grid icon that opens the product menu. Hidden when there is nothing to
     switch between (see `mode`). Internal products switch SPA state;
     external products are hyperlinks to their deployed URL. -->
{#if !hidden}
	<div class="relative flex items-center {klass}">
		<Tooltip content="Switch product" placement="right" direction="bottom" show={!open}>
			<button
				type="button"
				bind:this={triggerEl}
				onclick={toggle}
				aria-haspopup="menu"
				aria-expanded={open}
				aria-controls="sida-product-menu"
				aria-label="Switch product"
				class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<LayoutGrid size={20} aria-hidden="true" />
			</button>
		</Tooltip>

		{#if open}
			<!-- transparent backing layer: closes on any outside click -->
			<div class="fixed inset-0 z-40" onclick={close} aria-hidden="true"></div>

			<div
				bind:this={menuEl}
				role="menu"
				id="sida-product-menu"
				aria-label="Switch product"
				tabindex="-1"
				onkeydown={onMenuKeydown}
				class="absolute top-full right-0 z-50 mt-2 w-max min-w-64 max-w-[calc(100vw-2rem)] rounded-[var(--sida-radius-sm)] border border-line-default bg-panel p-1 shadow-md"
			>
				<p class="px-3 pb-1 pt-1.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Switch product</p>
				{#each productList as p (p.id)}
					{@const current = isCurrent(p.id)}
					{@const scope = `sida-product-${p.id}`}
					{#snippet ItemLogo()}
						<p.logo size={19} aria-hidden="true" />
					{/snippet}
					{#snippet ItemBody()}
						<span class="flex size-9 shrink-0 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent-subtle text-accent-text">
							{@render ItemLogo()}
						</span>
						<span class="flex min-w-0 flex-col">
							<span class="text-sm font-semibold text-ink">{p.name}</span>
							<span class="truncate text-xs text-ink-tertiary">{p.tagline}</span>
						</span>
						{#if current}
							<Check size={16} class="ml-auto shrink-0 text-accent-text" aria-hidden="true" />
						{/if}
					{/snippet}
					{#if p.externalUrl}
						<a
							href={p.externalUrl}
							role="menuitem"
							class="flex w-full min-w-0 items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 py-2 text-left transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {scope} text-ink hover:bg-state-hover"
						>
							{@render ItemBody()}
						</a>
					{:else}
						<button
							type="button"
							role="menuitemradio"
							aria-checked={current}
							onclick={() => select(p)}
							class="flex w-full min-w-0 items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 py-2 text-left transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {scope} {current ? 'text-accent-text' : 'text-ink hover:bg-state-hover'}"
						>
							{@render ItemBody()}
						</button>
					{/if}
				{/each}
			</div>
		{/if}
	</div>
{/if}
