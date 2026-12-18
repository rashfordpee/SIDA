<script lang="ts">
	import { Ellipsis, EllipsisVertical, User, FileText, Trash2, Settings } from '@lucide/svelte';

	interface MenuItem {
		id: string;
		label?: string;
		icon?: any;
		danger?: boolean;
		disabled?: boolean;
		separator?: boolean;
	}

	const items: MenuItem[] = [
		{ id: 'view', label: 'View details', icon: User },
		{ id: 'export', label: 'Export as PDF', icon: FileText },
		{ id: 'sep', separator: true },
		{ id: 'settings', label: 'Settings', icon: Settings },
		{ id: 'delete', label: 'Delete record', icon: Trash2, danger: true }
	];

	let open = $state(false);
	let trigger = $state<HTMLButtonElement>();
	let menuEl = $state<HTMLDivElement>();

	// Orientation trial (horizontal vs vertical icon-only triggers): each demo
	// owns its open state; both share the same items and keyboard handling.
	let openH = $state(false);
	let openV = $state(false);
	let triggerH = $state<HTMLButtonElement>();
	let triggerV = $state<HTMLButtonElement>();
	let menuElH = $state<HTMLDivElement>();
	let menuElV = $state<HTMLDivElement>();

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

	type TrialSide = 'h' | 'v';

	function openTrial(which: TrialSide) {
		if (which === 'h') openH = true;
		else openV = true;
		requestAnimationFrame(() => {
			const scope = which === 'h' ? menuElH : menuElV;
			scope?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
		});
	}
	function closeTrial(which: TrialSide, refocus = true) {
		if (which === 'h') {
			openH = false;
			if (refocus) triggerH?.focus();
		} else {
			openV = false;
			if (refocus) triggerV?.focus();
		}
	}

	function onTrialTriggerKeydown(which: TrialSide, e: KeyboardEvent) {
		if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			openTrial(which);
		} else if (e.key === 'Escape') {
			closeTrial(which);
		}
	}

	function onTrialMenuKeydown(which: TrialSide, e: KeyboardEvent) {
		const scope = which === 'h' ? menuElH : menuElV;
		const menuitems = Array.from(scope?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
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
			closeTrial(which);
		} else if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			(e.target as HTMLElement)?.click();
		}
	}

	$effect(() => {
		if (!openH && !openV) return;
		function onClick(e: MouseEvent) {
			const t = e.target as Node;
			if (openH && !menuElH?.contains(t) && !triggerH?.contains(t)) openH = false;
			if (openV && !menuElV?.contains(t) && !triggerV?.contains(t)) openV = false;
		}
		window.addEventListener('mousedown', onClick);
		return () => window.removeEventListener('mousedown', onClick);
	});
</script>

<div class="relative inline-block w-full max-w-fit">
	<button
		type="button"
		bind:this={trigger}
		aria-haspopup="menu"
		aria-expanded={open}
		onclick={() => (open ? closeMenu() : openMenu())}
		onkeydown={onTriggerKeydown}
		class="inline-flex min-h-[50px] items-center gap-2 rounded-[4px] border border-line-default bg-canvas px-3 text-sm font-medium text-ink transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
	>
		<Ellipsis class="size-4" aria-hidden="true" />
		Actions
	</button>

	{#if open}
		<div
			bind:this={menuEl}
			role="menu"
			tabindex="-1"
			aria-label="Record actions"
			class="absolute right-0 top-full z-40 mt-1 w-56 overflow-hidden rounded-[4px] border border-line-subtle bg-canvas py-1 shadow-md"
			onkeydown={onMenuKeydown}
		>
			{#each items as item, i (item.id)}
				{#if item.separator}
					<div role="separator" class="my-1 border-t border-line-subtle"></div>
				{:else}
					<button
						type="button"
						role="menuitem"
						tabindex="-1"
						disabled={item.disabled}
						onclick={closeMenu}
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

	<!-- Orientation trial RESOLVED: reviewers approved the vertical trigger
	     for row actions. Horizontal remains the default labelled/menu trigger;
	     vertical is the row-actions trigger (see production Table rowActions). -->
<div class="mt-8 flex items-start gap-8">
	<div class="flex flex-col items-center gap-2">
		<div class="relative inline-block">
			<button
				type="button"
				bind:this={triggerH}
				aria-haspopup="menu"
				aria-expanded={openH}
				aria-label="Record actions (horizontal trigger trial)"
				onclick={() => (openH ? closeTrial('h') : openTrial('h'))}
				onkeydown={(e) => onTrialTriggerKeydown('h', e)}
				class="flex size-11 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<Ellipsis class="size-5" aria-hidden="true" />
			</button>
			{#if openH}
				<div
					bind:this={menuElH}
					role="menu"
					tabindex="-1"
					aria-label="Record actions"
					class="absolute right-0 top-full z-40 mt-1 w-56 overflow-hidden rounded-[4px] border border-line-subtle bg-canvas py-1 shadow-md"
					onkeydown={(e) => onTrialMenuKeydown('h', e)}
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
								onclick={() => closeTrial('h')}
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
		<p class="text-xs text-ink-tertiary">Horizontal (current)</p>
	</div>

	<div class="flex flex-col items-center gap-2">
		<div class="relative inline-block">
			<button
				type="button"
				bind:this={triggerV}
				aria-haspopup="menu"
				aria-expanded={openV}
				aria-label="Record actions (vertical trigger trial)"
				onclick={() => (openV ? closeTrial('v') : openTrial('v'))}
				onkeydown={(e) => onTrialTriggerKeydown('v', e)}
				class="flex size-11 items-center justify-center rounded-full text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<EllipsisVertical class="size-5" aria-hidden="true" />
			</button>
			{#if openV}
				<div
					bind:this={menuElV}
					role="menu"
					tabindex="-1"
					aria-label="Record actions"
					class="absolute right-0 top-full z-40 mt-1 w-56 overflow-hidden rounded-[4px] border border-line-subtle bg-canvas py-1 shadow-md"
					onkeydown={(e) => onTrialMenuKeydown('v', e)}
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
								onclick={() => closeTrial('v')}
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
		<p class="text-xs text-ink-tertiary">Vertical (trial)</p>
	</div>
</div>