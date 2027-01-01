<script lang="ts">
	import { onDestroy, tick } from 'svelte';
	import { Ellipsis } from '@lucide/svelte';
	import type { IconComponent } from '../config/types';
	import { resolveMenuHorizontal, resolveMenuPlacement } from '$lib/sida/foundation/menuPlacement';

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
		/** Panel direction: 'down' below the trigger, 'up' above it; omit to auto-flip from available viewport space */
		direction?: 'down' | 'up';
		/** Maximum panel height in pixels before it scrolls internally (default 320) */
		maxHeight?: number;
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
		direction,
		maxHeight = 320,
		align = 'right',
		menuLabel = 'Actions',
		onSelect,
		class: klass = ''
	}: Props = $props();

	const triggerClass = $derived(
		triggerVariant === 'icon'
			? 'flex size-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)'
			: 'inline-flex min-h-[44px] items-center gap-2 rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas px-3 text-sm font-medium text-ink transition hover:bg-elevated active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)'
	);

	const menuId = `sida-menu-${crypto.randomUUID()}`;
	const PORTAL_GAP = 4;
	const MENU_WIDTH = 224;

	let open = $state(false);
	let positioned = $state(false);
	let openUp = $state(false);
	let panelHeightCap = $state(320);
	let panelTop = $state(0);
	let panelLeft = $state(0);
	let panelWidth = $state(MENU_WIDTH);
	let trigger = $state<HTMLButtonElement>();
	let menuEl = $state<HTMLDivElement>();

	function portal(node: HTMLElement) {
		if (typeof document === 'undefined') return;
		document.body.appendChild(node);
		return {
			destroy() {
				node.remove();
			}
		};
	}

	// If the component unmounts while open, focus would otherwise be lost
	// with the removed portal node. Return it to the trigger when possible.
	onDestroy(() => {
		if (open) trigger?.focus();
	});

	function placeMenu() {
		if (!open || !trigger || !menuEl) return;
		const rect = trigger.getBoundingClientRect();
		const vv = window.visualViewport;
		const viewportHeight = vv?.height ?? window.innerHeight;
		const viewportWidth = vv?.width ?? window.innerWidth;
		const placement = resolveMenuPlacement({
			direction,
			triggerTop: rect.top,
			triggerBottom: rect.bottom,
			viewportHeight,
			panelHeight: menuEl.scrollHeight,
			maxHeight,
			gap: PORTAL_GAP
		});
		openUp = placement.openUp;
		panelHeightCap = placement.maxHeight;
		panelTop = placement.openUp ? rect.top - PORTAL_GAP : rect.bottom + PORTAL_GAP;
		const alignLeft = align === 'left' || (align === 'responsive' && window.innerWidth < 1024);
		const horizontal = resolveMenuHorizontal({
			align: alignLeft ? 'left' : 'right',
			triggerLeft: rect.left,
			triggerRight: rect.right,
			viewportWidth,
			panelWidth: MENU_WIDTH
		});
		panelLeft = horizontal.left;
		panelWidth = horizontal.width;
		positioned = true;
	}

	function openMenu() {
		open = true;
		positioned = false;
		tick().then(() => {
			requestAnimationFrame(() => {
				placeMenu();
				// placeMenu flips `positioned` true; wait for that class update
				// so the panel is no longer `invisible` before focusing an item.
				tick().then(() => {
					const first = menuEl?.querySelector<HTMLElement>('[role="menuitem"]:not([disabled])');
					first?.focus();
				});
			});
		});
	}
	function closeMenu() {
		open = false;
		positioned = false;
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
		const menuitems = Array.from(
			menuEl?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])') ?? []
		);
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
			if (!menuEl?.contains(e.target as Node) && !trigger?.contains(e.target as Node)) {
				open = false;
				positioned = false;
			}
		}
		function onViewportChange() {
			placeMenu();
		}
		const vv = window.visualViewport;
		window.addEventListener('mousedown', onClick);
		window.addEventListener('resize', onViewportChange);
		window.addEventListener('scroll', onViewportChange, true);
		vv?.addEventListener('resize', onViewportChange);
		vv?.addEventListener('scroll', onViewportChange);
		return () => {
			window.removeEventListener('mousedown', onClick);
			window.removeEventListener('resize', onViewportChange);
			window.removeEventListener('scroll', onViewportChange, true);
			vv?.removeEventListener('resize', onViewportChange);
			vv?.removeEventListener('scroll', onViewportChange);
		};
	});
</script>

<div class="relative inline-block max-w-fit {klass}">
	<button
		type="button"
		bind:this={trigger}
		aria-haspopup="menu"
		aria-expanded={open}
		aria-controls={menuId}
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
			use:portal
			id={menuId}
			role="menu"
			tabindex="-1"
			aria-label={menuLabel}
			class="fixed z-50 w-56 overflow-y-auto overflow-x-hidden rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas py-1 shadow-md {openUp ? '-translate-y-full' : ''} {positioned ? '' : 'invisible'}"
			style:top="{panelTop}px"
			style:left="{panelLeft}px"
			style:width="{panelWidth}px"
			style:max-height="{panelHeightCap}px"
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
						class="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition active:bg-state-hover focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring) disabled:pointer-events-none disabled:opacity-40 {item.danger ? 'text-danger hover:bg-danger-subtle' : 'text-ink hover:bg-elevated'}"
					>
						{#if item.icon}<item.icon class="size-4 shrink-0" aria-hidden="true" />{/if}
						{item.label}
					</button>
				{/if}
			{/each}
		</div>
	{/if}
</div>
