<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ChevronRight } from '@lucide/svelte';
	import Pill from './Pill.svelte';

	interface Props {
		/** The row label */
		label: string;
		/** Renders as an anchor for leaf rows when provided; expandable rows stay buttons */
		href?: string;
		/** Icon before the label */
		icon?: Snippet;
		/** Whether it looks like the current page */
		active?: boolean;
		/** Disables the row */
		disabled?: boolean;
		/** Count or label chip on the row */
		badge?: string;
		/** Icon-only mode for narrow rails */
		collapsed?: boolean;
		/** Child navigation rows, usually NavItems. Present makes this row an expandable group; prefer a single nested level. */
		children?: Snippet;
		/** Whether the child list is expanded (two-way). Ignored when collapsed or when children is absent. */
		expanded?: boolean;
		/** Runs when tapped */
		onclick?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label,
		href,
		icon,
		active = false,
		disabled = false,
		badge = '',
		collapsed = false,
		children,
		expanded = $bindable(false),
		onclick,
		class: klass = ''
	}: Props = $props();

	const childListId = `sida-navitem-${crypto.randomUUID()}`;
	const expandable = $derived(!!children && !collapsed);
	const leafLink = $derived(!!href && !children);

	// Child-list guide rail and sliding highlight (direct child rows only).
	let childrenEl = $state<HTMLDivElement>();
	let indicator = $state({ top: 0, height: 0, visible: false });
	let transitionsEnabled = $state(false);
	let targetButton: HTMLElement | null = null;
	let userTracked = false;
	let currentTop = 0;
	let currentHeight = 0;
	let raf = 0;

	function handleClick(event: MouseEvent) {
		if (expandable) expanded = !expanded;
		if (leafLink && disabled) {
			event.preventDefault();
			return;
		}
		onclick?.();
	}

	function directChildButton(target: EventTarget | null): HTMLElement | null {
		if (!childrenEl || !(target instanceof Element)) return null;
		const button = target.closest('button, a');
		if (!button) return null;
		// Only rows belonging directly to this list; deeper nested lists reject.
		if (button.closest('[data-sida-nav-children]') !== childrenEl) return null;
		return button as HTMLElement;
	}

	function findActiveChild(): HTMLElement | null {
		if (!childrenEl) return null;
		const buttons = childrenEl.querySelectorAll<HTMLElement>(
			'button[aria-current="page"], a[aria-current="page"]'
		);
		for (const button of buttons) {
			if (button.closest('[data-sida-nav-children]') === childrenEl) return button;
		}
		return null;
	}

	function applyPosition(button: HTMLElement) {
		if (!childrenEl) return;
		const containerRect = childrenEl.getBoundingClientRect();
		const buttonRect = button.getBoundingClientRect();
		currentTop = buttonRect.top - containerRect.top + childrenEl.scrollTop;
		currentHeight = buttonRect.height;
		indicator = { top: currentTop, height: currentHeight, visible: true };
		targetButton = button;
	}

	function hideIndicator() {
		indicator = { top: currentTop, height: currentHeight, visible: false };
		targetButton = null;
	}

	function resetToActive() {
		const active = findActiveChild();
		if (active) applyPosition(active);
		else hideIndicator();
	}

	function setUserTarget(button: HTMLElement) {
		userTracked = true;
		applyPosition(button);
	}

	function resetTracking() {
		userTracked = false;
		resetToActive();
	}

	function reposition() {
		if (!expanded || collapsed || !children || !childrenEl) return;
		if (
			userTracked &&
			targetButton &&
			targetButton.isConnected &&
			targetButton.closest('[data-sida-nav-children]') === childrenEl
		) {
			applyPosition(targetButton);
		} else {
			userTracked = false;
			resetToActive();
		}
	}

	function handlePointerOver(event: PointerEvent) {
		if (!expanded || collapsed) return;
		const button = directChildButton(event.target);
		if (button) setUserTarget(button);
	}

	function handlePointerDown(event: PointerEvent) {
		if (!expanded || collapsed) return;
		const button = directChildButton(event.target);
		if (button) setUserTarget(button);
	}

	function handlePointerLeave() {
		if (!expanded || collapsed) return;
		resetTracking();
	}

	function handleFocusIn(event: FocusEvent) {
		if (!expanded || collapsed) return;
		const button = directChildButton(event.target);
		if (button) setUserTarget(button);
	}

	function handleFocusOut(event: FocusEvent) {
		if (!expanded || collapsed) return;
		const next = event.relatedTarget;
		if (next instanceof Node && childrenEl?.contains(next)) return;
		resetTracking();
	}

	// On open: place instantly at the active child (or hide) before enabling
	// transitions, so first paint never slides from the wrong row.
	$effect(() => {
		const open = expanded && !collapsed && !!children;
		if (!open || !childrenEl) {
			cancelAnimationFrame(raf);
			transitionsEnabled = false;
			userTracked = false;
			targetButton = null;
			currentTop = 0;
			currentHeight = 0;
			indicator = { top: 0, height: 0, visible: false };
			return;
		}
		cancelAnimationFrame(raf);
		transitionsEnabled = false;
		userTracked = false;
		targetButton = null;
		resetToActive();
		raf = requestAnimationFrame(() => {
			transitionsEnabled = true;
		});
		return () => cancelAnimationFrame(raf);
	});

	// Recompute on container resize, window resize, scroll, or child/active changes.
	$effect(() => {
		if (!expanded || collapsed || !children || !childrenEl) return;
		const el = childrenEl;
		const onResize = () => reposition();
		const onScroll = () => reposition();
		const ro = new ResizeObserver(reposition);
		const mo = new MutationObserver(() => reposition());
		ro.observe(el);
		mo.observe(el, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ['aria-current']
		});
		window.addEventListener('resize', onResize);
		el.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			ro.disconnect();
			mo.disconnect();
			window.removeEventListener('resize', onResize);
			el.removeEventListener('scroll', onScroll);
		};
	});
</script>

{#snippet navRow(extraClass: string, isRoot: boolean)}
	{#if leafLink}
		<a
			{href}
			onclick={handleClick}
			aria-label={collapsed ? label : undefined}
			aria-current={active ? 'page' : undefined}
			aria-disabled={disabled ? 'true' : undefined}
			tabindex={disabled ? -1 : undefined}
			data-sida-nav-item={isRoot ? '' : undefined}
			class="group relative flex h-11 w-full items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 text-sm no-underline transition active:bg-state-hover {
				disabled ? 'pointer-events-none opacity-40' :
				active ? 'bg-accent-subtle text-accent-text font-semibold' :
				'text-ink-secondary hover:bg-state-hover hover:text-ink'
			} {collapsed ? 'justify-center px-0' : ''} {extraClass}"
		>
			{#if icon}
				<span aria-hidden="true" class="inline-flex shrink-0 items-center {active ? 'text-accent-text' : 'text-ink-secondary'}">
					{@render icon()}
				</span>
			{/if}
			{#if !collapsed}
				<span class="truncate">{label}</span>
				{#if badge}
					<Pill tone="accent" size="md" weight="semibold" class="ml-auto">{badge}</Pill>
				{/if}
			{/if}
		</a>
	{:else}
		<button
			type="button"
			onclick={handleClick}
			disabled={disabled}
			aria-label={collapsed ? label : undefined}
			aria-expanded={expandable ? expanded : undefined}
			aria-controls={expandable ? childListId : undefined}
			aria-current={active ? 'page' : undefined}
			data-sida-nav-item={isRoot ? '' : undefined}
			class="group relative flex h-11 w-full items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 text-sm transition active:bg-state-hover {
				disabled ? 'pointer-events-none opacity-40' :
				active ? 'bg-accent-subtle text-accent-text font-semibold' :
				'text-ink-secondary hover:bg-state-hover hover:text-ink'
			} {collapsed ? 'justify-center px-0' : ''} {extraClass}"
		>
			{#if icon}
				<span aria-hidden="true" class="inline-flex shrink-0 items-center {active ? 'text-accent-text' : 'text-ink-secondary'}">
					{@render icon()}
				</span>
			{/if}
			{#if !collapsed}
				<span class="truncate">{label}</span>
				{#if expandable}
					<span class="ml-auto flex shrink-0 items-center gap-2">
						{#if badge}
							<Pill tone="accent" size="md" weight="semibold">{badge}</Pill>
						{/if}
						<ChevronRight
							class="size-4 shrink-0 text-ink-tertiary motion-safe:transition-transform motion-safe:duration-fast motion-safe:ease-standard motion-reduce:transition-none {expanded ? 'rotate-90' : ''}"
							aria-hidden="true"
						/>
					</span>
				{:else if badge}
					<Pill tone="accent" size="md" weight="semibold" class="ml-auto">{badge}</Pill>
				{/if}
			{/if}
		</button>
	{/if}
{/snippet}

{#if children && !collapsed}
	<div class="flex w-full flex-col {klass}" data-sida-nav-item>
		{@render navRow('', false)}
		<div
			bind:this={childrenEl}
			id={childListId}
			data-sida-nav-children
			role="group"
			class="{expanded ? 'flex' : 'hidden'} relative mt-1 flex-col gap-1 pl-4"
			onpointerover={expanded ? handlePointerOver : undefined}
			onpointerdown={expanded ? handlePointerDown : undefined}
			onpointerleave={expanded ? handlePointerLeave : undefined}
			onfocusin={expanded ? handleFocusIn : undefined}
			onfocusout={expanded ? handleFocusOut : undefined}
		>
			{#if expanded}
				<span
					aria-hidden="true"
					data-sida-nav-rail
					class="pointer-events-none absolute inset-y-0 left-1.5 z-0 w-px bg-line-subtle/70"
				></span>
				<span
					aria-hidden="true"
					data-sida-nav-indicator
					class="pointer-events-none absolute left-1.5 top-0 z-[1] w-[2px] rounded-full bg-accent/50 {indicator.visible
						? 'opacity-100'
						: 'opacity-0'} {transitionsEnabled
						? 'transition-[transform,height,opacity] duration-fast ease-standard motion-reduce:transition-none'
						: ''}"
					style="transform: translateY({indicator.top}px); height: {indicator.height}px;"
				></span>
			{/if}
			{@render children()}
		</div>
	</div>
{:else}
	{@render navRow(klass, true)}
{/if}
