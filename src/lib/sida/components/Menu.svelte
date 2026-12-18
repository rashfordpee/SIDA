<script lang="ts">
	import { Ellipsis } from 'lucide-svelte';
	import type { IconComponent } from '../config/types';

	export interface MenuItem {
		id: string;
		label?: string;
		icon?: IconComponent;
		danger?: boolean;
		disabled?: boolean;
		separator?: boolean;
	}

	interface Props {
		/** The actions: { id, label?, icon?, danger?, disabled?, separator? } */
		items: MenuItem[];
		/** visible label for the trigger button (empty = icon-only overflow trigger) */
		triggerLabel?: string;
		/** The trigger icon */
		triggerIcon?: IconComponent;
		/** 'default' = bordered button; 'icon' = round icon-only button (composer/chat triggers) */
		triggerVariant?: 'default' | 'icon';
		/** panel direction: 'down' below the trigger, 'up' above it (e.g. composer at screen bottom) */
		direction?: 'down' | 'up';
		/** panel alignment: 'left' | 'right', or 'responsive' (right on desktop, left below lg) */
		align?: 'left' | 'right' | 'responsive';
		/** accessible name for the menu itself */
		menuLabel?: string;
		/** fired with the selected item's id */
		onSelect?: (id: string) => void;
		/** Extra classes on the wrapper */
		class?: string;
	}

	let {
		items,
		triggerLabel = '',
		triggerIcon: TriggerIcon = Ellipsis,
		triggerVariant = 'default',
		direction = 'down',
		align = 'right',
		menuLabel = 'Actions',
		onSelect,
		class: klass = ''
	}: Props = $props();

	const triggerClass = $derived(
		triggerVariant === 'icon'
			? 'flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)'
			: 'inline-flex min-h-[44px] items-center gap-2 rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas px-3 text-sm font-medium text-ink transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)'
	);

	const panelClass = $derived(
		[
			direction === 'up' ? 'bottom-full mb-2' : 'top-full mt-1',
			align === 'left'
				? 'left-0'
				: align === 'responsive'
					? 'right-0 max-lg:left-0 max-lg:right-auto'
					: 'right-0'
		].join(' ')
	);

	let open = $state(false);
	let trigger = $state<HTMLButtonElement>();
	let menuEl = $state<HTMLDivElement>();

	function openMenu() {
		open = true;
		requestAnimationFrame(() => {
			const first = menuEl?.querySelector<HTMLElement>('[role="menuitem"]');
			first?.focus();
		});
	}
	function closeMenu() {
		open = false;
		trigger?.focus();
	}
	function choose(id: string) {
		onSelect?.(id);
		closeMenu();
	}

	function onTriggerKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			openMenu();
		} else if (e.key === 'Escape') {
			closeMenu();
		}
	}

	function onMenuKeydown(e: KeyboardEvent) {
		const menuitems = Array.from(menuEl?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
		if (!menuitems.length) return;
		const idx = menuitems.indexOf(document.activeElement as HTMLElement);
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			menuitems[Math.min(idx + 1, menuitems.length - 1)]?.focus();
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			menuitems[Math.max(idx - 1, 0)]?.focus();
		} else if (e.key === 'Home') {
			e.preventDefault();
			menuitems[0]?.focus();
		} else if (e.key === 'End') {
			e.preventDefault();
			menuitems[menuitems.length - 1]?.focus();
		} else if (e.key === 'Escape' || e.key === 'Tab') {
			closeMenu();
		} else if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			(e.target as HTMLElement)?.click();
		}
	}

	$effect(() => {
		if (!open) return;
		function onClick(e: MouseEvent) {
			if (!menuEl?.contains(e.target as Node) && !trigger?.contains(e.target as Node)) open = false;
		}
		window.addEventListener('mousedown', onClick);
		return () => window.removeEventListener('mousedown', onClick);
	});
</script>

<div class="relative inline-block max-w-fit {klass}">
	<button
		type="button"
		bind:this={trigger}
		aria-haspopup="menu"
		aria-expanded={open}
		aria-label={triggerLabel || menuLabel}
		onclick={() => (open ? closeMenu() : openMenu())}
		onkeydown={onTriggerKeydown}
		class="{triggerClass}"
	>
		<TriggerIcon class={triggerVariant === 'icon' ? 'size-5' : 'size-4'} aria-hidden="true" />
		{#if triggerLabel && triggerVariant === 'default'}{triggerLabel}{/if}
	</button>

	{#if open}
		<div
			bind:this={menuEl}
			role="menu"
			tabindex="-1"
			aria-label={menuLabel}
			class="absolute z-40 w-56 overflow-hidden rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas py-1 shadow-md {panelClass}"
			onkeydown={onMenuKeydown}
		>
			{#each items as item (item.id)}
				{#if item.separator}
					<div role="separator" class="my-1 border-t border-line-subtle"></div>
				{:else}
					<button
						type="button"
						role="menuitem"
						tabindex="-1"
						disabled={item.disabled}
						onclick={() => choose(item.id)}
						class="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring) disabled:pointer-events-none disabled:opacity-40 {item.danger ? 'text-danger hover:bg-danger-subtle' : 'text-ink hover:bg-elevated'}"
					>
						{#if item.icon}<item.icon class="size-4 shrink-0" aria-hidden="true" />{/if}
						{item.label}
					</button>
				{/if}
			{/each}
		</div>
	{/if}
</div>
