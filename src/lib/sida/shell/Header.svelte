<script lang="ts">
	import { Menu, Sun, Moon } from 'lucide-svelte';
	import { activeProduct } from './appstate';
	import { sidaSettings } from '$lib/sida/foundation/stores';
	import ProductSwitcher from './ProductSwitcher.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';

	interface Props {
		onmenu: () => void;
		class?: string;
	}

	let { onmenu, class: klass = '' }: Props = $props();

	const product = $derived($activeProduct);
	const Brand = $derived(product.logo);
	const theme = $derived($sidaSettings.theme);
</script>

<header class="flex h-14 shrink-0 items-center gap-2 border-b border-line-subtle bg-panel pl-[max(12px,env(safe-area-inset-left))] pr-[max(12px,env(safe-area-inset-right))] lg:h-16 {klass}">
	<button
		type="button"
		aria-label="Open product menu"
		onclick={onmenu}
		class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) lg:hidden"
	>
		<Menu size={20} />
	</button>

	<!-- Static product identity: name always, logo tile on md+, brand on lg+.
	     The product switcher is a separate control in the right cluster. -->
	<div class="flex min-w-0 items-center gap-2">
		<span class="hidden size-8 shrink-0 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent-subtle text-accent-text md:flex">
			<Brand size={18} aria-hidden="true" />
		</span>
		<span class="flex min-w-0 flex-col leading-tight">
			<span class="truncate text-[15px] font-semibold text-ink">{product.name}</span>
			<span class="hidden truncate text-xs text-ink-tertiary lg:block">{product.brand}</span>
		</span>
	</div>

	<div class="ml-auto flex min-w-0 items-center gap-1">
		<ProductSwitcher />

		<Tooltip content="Switch theme" placement="right" direction="bottom">
			<button
				type="button"
				aria-label="Switch between light and dark theme"
				onclick={() => sidaSettings.update((s) => ({ ...s, theme: theme === 'light' ? 'dark' : 'light' }))}
				class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{#if theme === 'light'}<Moon size={20} />{:else}<Sun size={20} />{/if}
			</button>
		</Tooltip>

		<button
			type="button"
			aria-label="Account menu — {product.name} member"
			class="hidden size-11 shrink-0 items-center justify-center rounded-full transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) lg:flex"
		>
			<span class="flex size-8 items-center justify-center rounded-full bg-accent-subtle text-sm font-semibold text-accent-text">{product.monogram}</span>
		</button>
	</div>
</header>