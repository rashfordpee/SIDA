<script lang="ts">
	import { Star } from '@lucide/svelte';
	import { payBeneficiaries } from '$mock/payiqueMock';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	let selected = $state(payBeneficiaries[0].id);
	let listEl = $state<HTMLElement>();
	let itemEls: Array<HTMLElement | undefined> = [];

	function onKeydown(e: KeyboardEvent) {
		const idx = payBeneficiaries.findIndex((b) => b.id === selected);
		if (idx === -1) return;
		let next = idx;
		if (e.key === 'ArrowDown') next = idx + 1;
		else if (e.key === 'ArrowUp') next = idx - 1;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = payBeneficiaries.length - 1;
		else return;
		e.preventDefault();
		next = Math.max(0, Math.min(payBeneficiaries.length - 1, next));
		selected = payBeneficiaries[next].id;
		itemEls[next]?.focus();
	}

	function initials(name: string): string {
		const parts = name.split(/\s+/).filter(Boolean);
		return parts.length === 1 ? parts[0].slice(0, 2).toUpperCase() : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
	}
</script>

<div class="w-full overflow-hidden rounded-[4px] border border-line-subtle bg-canvas shadow-sm {klass}">
	<ul
		bind:this={listEl}
		role="listbox"
		aria-label="Saved beneficiaries"
		tabindex="-1"
		onkeydown={onKeydown}
		class="max-h-96 overflow-y-auto"
	>
		{#each payBeneficiaries as b, i (b.id)}
			{@const active = b.id === selected}
			<li role="option" aria-selected={active}>
				<button
					type="button"
					bind:this={itemEls[i]}
					onclick={() => (selected = b.id)}
					class="flex w-full items-center gap-3 px-4 py-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-(--sida-focus-ring) {active ? 'bg-accent-subtle' : 'hover:bg-elevated'}"
				>
					<span
						aria-hidden="true"
						class="flex size-9 shrink-0 items-center justify-center rounded-[4px] bg-elevated text-xs font-semibold text-ink-secondary {active ? 'bg-accent-border text-accent-text' : ''}"
					>
						{initials(b.name)}
					</span>
					<span class="min-w-0 flex-1">
						<span class="block truncate text-sm font-medium text-ink">{b.name}</span>
						<span class="block truncate text-xs text-ink-tertiary">{b.account} · {b.bank}</span>
					</span>
					<Star
						class="size-4 shrink-0 {b.favorite ? 'text-warning' : 'text-ink-disabled'}"
						fill={b.favorite ? 'currentColor' : 'none'}
						aria-hidden="true"
					/>
				</button>
			</li>
		{/each}
	</ul>
</div>