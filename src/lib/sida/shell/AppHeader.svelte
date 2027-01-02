<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Menu } from '@lucide/svelte';
	import Avatar from '$lib/sida/components/Avatar.svelte';
	import { getAppShellContext } from './appShellContext';

	interface Props {
		/** Visible app title (used when no brand snippet is provided). */
		title?: string;
		/** Custom leading brand node; overrides title. */
		brand?: Snippet;
		/** Signed-in user summary. */
		user?: { name: string; avatar?: string | null };
		/** Trailing actions rendered before the user block. */
		actions?: Snippet;
		/** Mobile navigation toggle callback; defaults to the AppShell drawer. */
		onmenu?: () => void;
		/** Extra classes on the header element. */
		class?: string;
	}

	let { title = '', brand, user, actions, onmenu, class: klass = '' }: Props = $props();

	const shell = getAppShellContext();
	const showMenu = $derived(!!onmenu || !!shell?.hasNav);

	function handleMenu() {
		if (onmenu) onmenu();
		else shell?.openNav();
	}
</script>

<header
	class="flex h-14 shrink-0 items-center gap-2 border-b border-line-subtle bg-panel px-3 lg:h-16 lg:px-4 {klass}"
>
	{#if showMenu}
		<button
			type="button"
			aria-label="Open navigation"
			aria-expanded={shell ? shell.navOpen : undefined}
			onclick={handleMenu}
			class="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-state-hover hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) lg:hidden"
		>
			<Menu size={20} aria-hidden="true" />
		</button>
	{/if}

	<div class="flex min-w-0 items-center gap-2">
		{#if brand}
			{@render brand()}
		{:else if title}
			<span class="truncate text-[15px] font-semibold text-ink">{title}</span>
		{/if}
	</div>

	<div class="ml-auto flex min-w-0 items-center gap-2">
		{#if actions}
			{@render actions()}
		{/if}
		{#if user}
			<div class="flex min-w-0 items-center gap-2">
				<Avatar
					profile={{ name: user.name, avatar: user.avatar ?? null }}
					size="sm"
					class="bg-accent-subtle text-sm font-semibold text-accent-text"
				/>
				<span class="hidden max-w-40 truncate text-sm font-medium text-ink sm:inline">{user.name}</span>
			</div>
		{/if}
	</div>
</header>
