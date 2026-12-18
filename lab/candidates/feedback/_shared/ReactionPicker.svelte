<script lang="ts">
	import { ThumbsUp } from '@lucide/svelte';
	import { reactions, type Reaction } from './reactions';

	interface Props {
		/** selected reaction id, or 'none' for the resting "Like" state */
		selected?: string;
		/** show the text label next to the icon */
		label?: boolean;
		size?: 'sm' | 'md' | 'lg';
		/** 'plain' = quiet text action; 'solid' = filled primary trigger */
		variant?: 'plain' | 'solid';
		class?: string;
	}

	let {
		selected = $bindable('none'),
		label = true,
		size = 'md',
		variant = 'plain',
		class: klass = ''
	}: Props = $props();

	let open = $state(false);
	let trigger = $state<HTMLButtonElement>();
	let iconEl = $state<HTMLElement>();
	let bouncing = $state(false);
	let particles = $state<
		{ id: string; icon: any; color: string; x: number; y: number; delay: string; dur: string; dx: string }[]
	>([]);

	let reactionCounts = $state<Record<string, number>>({
		like: 24,
		love: 8,
		celebrate: 12,
		support: 5,
		insightful: 3,
		funny: 2
	});
	const totalCount = $derived(Object.values(reactionCounts).reduce((a, b) => a + b, 0));

	let batch = 0;

	const current = $derived(reactions.find((r) => r.id === selected) ?? null);
	const TriggerIcon = $derived(current?.icon ?? ThumbsUp);
	const triggerLabel = $derived(current?.label ?? 'Like');
	const triggerColor = $derived(current?.color ?? null);

	const sizeClass = $derived(
		{
			sm: 'min-h-9 gap-1.5 px-2.5 text-xs',
			md: 'min-h-11 gap-2 px-3 text-sm',
			lg: 'min-h-12 gap-2 px-4 text-sm'
		}[size]
	);
	const iconSize = $derived(size === 'sm' ? 15 : 18);

	const variantClass = $derived(
		variant === 'solid'
			? selected === 'none'
				? 'bg-accent text-accent-contrast shadow-sm hover:bg-accent-hover'
				: 'bg-accent-subtle shadow-sm hover:bg-accent-subtle'
			: selected === 'none'
				? 'text-ink-secondary hover:bg-elevated hover:text-ink'
				: 'hover:bg-elevated'
	);

	const summaryLabel = $derived.by(() => {
		if (selected === 'none') return `${triggerLabel} ${totalCount}`;
		const selectedReaction = reactions.find((r) => r.id === selected);
		if (!selectedReaction) return `${triggerLabel} ${totalCount}`;
		const others = Object.entries(reactionCounts)
			.filter(([id, c]) => id !== selected && c > 0)
			.sort((a, b) => b[1] - a[1]);
		const total = totalCount;
		if (total === 1) return labelOf(selected);
		if (others.length === 0) return labelOf(selected);
		if (others.length === 1) return `${labelOf(selected)} and ${labelOf(others[0][0])}`;
		const topTwo = others.slice(0, 2);
		const rest = total - 1 - topTwo.reduce((s, [, c]) => s + c, 0);
		const parts = [labelOf(selected), ...topTwo.map(([id]) => labelOf(id))];
		return `${parts.join(', ')} and ${rest} other${rest === 1 ? '' : 's'}`;
	});

	function labelOf(id: string): string {
		const r = reactions.find((rx) => rx.id === id);
		if (!r) return id;
		if (id === 'like') return 'Liked';
		if (id === 'love') return 'Loved';
		if (id === 'celebrate') return 'Celebrated';
		if (id === 'support') return 'Supported';
		return r.label;
	}

	function toggle() {
		if (selected !== 'none') {
			reactionCounts[selected] = Math.max(0, reactionCounts[selected] - 1);
			selected = 'none';
			return;
		}
		open = !open;
	}
	function close() {
		open = false;
		trigger?.focus();
	}
	function pick(id: string) {
		const prev = selected;
		if (selected === id) {
			selected = 'none';
			reactionCounts[id] = Math.max(0, reactionCounts[id] - 1);
		} else {
			if (selected !== 'none') reactionCounts[selected] = Math.max(0, reactionCounts[selected] - 1);
			selected = id;
			reactionCounts[id] = reactionCounts[id] + 1;
		}
		close();

		if (selected !== 'none' && iconEl) {
			const myBatch = ++batch;
			bouncing = true;

			const rect = iconEl.getBoundingClientRect();
			const parentRect = iconEl.closest('.relative')?.getBoundingClientRect() ?? rect;
			const sx = rect.left - parentRect.left + rect.width / 2;
			const sy = rect.top - parentRect.top + rect.height / 2;
			const reaction = reactions.find((r) => r.id === selected);
			const color = reaction?.color ?? 'var(--sida-product-accent)';
			const count = 2 + Math.floor(Math.random() * 3);

			particles = Array.from({ length: count }, (_, i) => ({
				id: crypto.randomUUID(),
				icon: TriggerIcon,
				color,
				x: sx,
				y: sy,
				delay: `${i * 60}ms`,
				dur: `${600 + Math.random() * 200}ms`,
				dx: `${(Math.random() - 0.5) * 24}px`
			}));

			setTimeout(() => {
				if (batch === myBatch) {
					particles = [];
					bouncing = false;
				}
			}, 800);
		}
	}
</script>

<div class="relative {klass}">
	<button
		type="button"
		bind:this={trigger}
		aria-haspopup="menu"
		aria-expanded={open}
		aria-label={label ? undefined : summaryLabel}
		onclick={toggle}
		onkeydown={(e) => {
			if (e.key === 'Escape') close();
		}}
		class="inline-flex items-center justify-center rounded-[var(--sida-radius-xs)] font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {sizeClass} {variantClass}"
		style:color={triggerColor ?? undefined}
	>
		<span bind:this={iconEl} class="shrink-0 {bouncing ? 'animate-reaction-bounce' : ''}">
			<TriggerIcon size={iconSize} aria-hidden="true" fill="none" />
		</span>
		{#if label}<span>{summaryLabel}</span>{:else}<span class="sr-only">{summaryLabel}</span>{/if}
	</button>

	{#each particles as p (p.id)}
		<span
			aria-hidden="true"
			class="reaction-particle pointer-events-none absolute z-60"
			style="left:{p.x}px;top:{p.y}px;--px:{p.dx};--delay:{p.delay};--dur:{p.dur};color:{p.color}"
		>
			<p.icon size={14} fill="currentColor" stroke="none" />
		</span>
	{/each}

	{#if open}
		<div class="fixed inset-0 z-40" onclick={close} aria-hidden="true"></div>
		<div
			role="menu"
			aria-label="React"
			class="absolute bottom-full left-0 z-50 mb-2 flex items-center gap-0.5 rounded-[var(--sida-radius-sm)] border border-line-default bg-panel p-1 shadow-md"
		>
			{#each reactions as r (r.id)}
				{@const isActive = selected === r.id}
				<button
					type="button"
					role="menuitemradio"
					aria-checked={isActive}
					aria-label={r.label}
					title={r.label}
					onclick={() => pick(r.id)}
					class="flex size-9 items-center justify-center rounded-[var(--sida-radius-xs)] transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					style:color={isActive ? r.color : undefined}
				>
					<r.icon size={18} aria-hidden="true" fill="none" />
				</button>
			{/each}
		</div>
	{/if}
</div>

<style>
	@keyframes reaction-bounce-pop {
		0% {
			transform: scale(1);
		}
		40% {
			transform: scale(1.3);
		}
		70% {
			transform: scale(0.95);
		}
		100% {
			transform: scale(1);
		}
	}

	.animate-reaction-bounce {
		animation: reaction-bounce-pop 300ms var(--sida-ease-emphasized) both;
	}

	@keyframes reaction-particle-rise {
		0% {
			opacity: 1;
			transform: translate(0, 0) scale(1);
		}
		100% {
			opacity: 0;
			transform: translate(var(--px), -32px) scale(0.6);
		}
	}

	:global(.reaction-particle) {
		animation: reaction-particle-rise var(--dur, 700ms) var(--sida-ease-decelerate) var(--delay, 0ms) both;
	}
</style>
