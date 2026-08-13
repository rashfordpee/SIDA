<script lang="ts">
	import { Check, LayoutGrid } from 'lucide-svelte';
	import { activeProduct, switchProduct } from './appstate';
	import { products } from '$lib/sida/config';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import type { ProductConfig, ProductId } from '$lib/sida/config/types';

	// Order matters: PayIQue then ClinIQx, mirroring the presentation controls.
	const productList: ProductConfig[] = [products.payique, products.cliniqx];

	// Each product carries its own accent scope so the menu shows true brand
	// colors (PayIQue green, ClinIQx cyan) regardless of the active product.
	const productClass: Record<ProductId, string> = {
		payique: 'product-payique',
		cliniqx: 'product-cliniqx'
	};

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

	function select(pid: ProductId) {
		if (pid !== product.id) switchProduct(pid);
		close();
	}

	function isCurrent(pid: ProductId) {
		return product.id === pid;
	}

	// Move focus within the two options (roving menuitemradio behaviour).
	function onMenuKeydown(e: KeyboardEvent) {
		const items = Array.from(
			menuEl?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? []
		);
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
				const current = menuEl?.querySelector<HTMLButtonElement>(
					'[role="menuitemradio"][aria-checked="true"]'
				);
				(current ?? menuEl?.querySelector<HTMLButtonElement>('[role="menuitemradio"]'))?.focus();
			});
			return () => window.removeEventListener('keydown', onWindowKeydown);
		}
	});
</script>

<!-- Product switcher trigger in the context bar's control cluster: a compact
     grid icon that opens the product menu. -->
<div class="relative flex items-center">
	<Tooltip content="Switch product" placement="right" direction="bottom" show={!open}>
		<button
			type="button"
			bind:this={triggerEl}
			onclick={toggle}
			aria-haspopup="menu"
			aria-expanded={open}
			aria-controls="sida-product-menu"
			aria-label="Switch product"
			class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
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
				{@const scope = productClass[p.id]}
				{#snippet ItemLogo()}
					<p.logo size={19} aria-hidden="true" />
				{/snippet}
				<button
					type="button"
					role="menuitemradio"
					aria-checked={current}
					onclick={() => select(p.id)}
					class="flex w-full min-w-0 items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 py-2 text-left transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {scope} {current ? 'text-accent-text' : 'text-ink hover:bg-elevated'}"
				>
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
				</button>
			{/each}
		</div>
	{/if}
</div>