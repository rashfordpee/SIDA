<script lang="ts">
	import { Menu, Sun, Moon } from '@lucide/svelte';
	import { activeProduct, appState, goToView } from './appstate';
	import { sidaSettings, sidaMember } from '$lib/sida/foundation/stores';
	import ProductSwitcher from './ProductSwitcher.svelte';
	import ChatMenu from './ChatMenu.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import Avatar from '$lib/sida/components/Avatar.svelte';
	import { activeChat } from './chats';

	interface Props {
		onmenu: () => void;
		class?: string;
		/** ProductSwitcher visibility — see its `mode` prop. */
		switcher?: 'auto' | 'always' | 'never';
	}

	let { onmenu, class: klass = '', switcher = 'auto' }: Props = $props();

	const product = $derived($activeProduct);
	const Brand = $derived(product.logo);
	const theme = $derived($sidaSettings.theme);

	const chatTitle = $derived.by(() => {
		const chat = $activeChat;
		if (!chat) return null;
		if ($appState.view !== 'home') return null;
		return chat.title.length > 12 ? chat.title.slice(0, 12) + '\u2026' : chat.title;
	});
</script>

<header class="flex h-14 shrink-0 items-center gap-2 border-b border-line-subtle bg-panel pl-[max(12px,env(safe-area-inset-left))] pr-[max(12px,env(safe-area-inset-right))] lg:h-16 {klass}">
	<button
		type="button"
		aria-label="Open product menu"
		onclick={onmenu}
		class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) lg:hidden"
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
			{#if chatTitle}
				<span class="flex items-center gap-1 lg:hidden">
					<span title={chatTitle} class="truncate text-[15px] font-semibold text-ink">{chatTitle}</span>
					<ChatMenu />
				</span>
			{/if}
			<span class="truncate text-[15px] font-semibold text-ink {chatTitle ? 'hidden lg:block' : ''}">{product.name}</span>
			<span class="hidden truncate text-xs text-ink-tertiary lg:block">{product.brand}</span>
		</span>
	</div>

	<div class="ml-auto flex min-w-0 items-center gap-1">
		<ProductSwitcher mode={switcher} />

		<Tooltip content="Switch theme" placement="right" direction="bottom">
			<button
				type="button"
				aria-label="Switch between light and dark theme"
				onclick={() => sidaSettings.update((s) => ({ ...s, theme: theme === 'light' ? 'dark' : 'light' }))}
				class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-state-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{#if theme === 'light'}<Moon size={20} />{:else}<Sun size={20} />{/if}
			</button>
		</Tooltip>

		<button
			type="button"
			aria-label="Open your profile"
			onclick={() => goToView('profile')}
			class="hidden size-11 shrink-0 items-center justify-center rounded-full transition hover:bg-state-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) lg:flex"
		>
			<Avatar profile={$sidaMember} size="sm" class="bg-accent-subtle text-sm font-semibold text-accent-text" />
		</button>
	</div>
</header>