<script lang="ts">
	import { Sun, Moon, RotateCcw } from 'lucide-svelte';
	import { sidaSettings } from '$lib/sida/foundation/stores';
	import { products } from '$lib/sida/config';
	import { switchProduct } from './appstate';

	const toneOptions = [
		{ id: 'research', label: 'Research-led' },
		{ id: 'expressive', label: 'YOUreka expressive' }
	] as const;

	const productList: Array<['payique' | 'cliniqx', import('$lib/sida/config/types').ProductConfig]> = [
		['payique', products.payique],
		['cliniqx', products.cliniqx]
	];
</script>

<div class="flex flex-col gap-3 border-t border-line-subtle bg-panel p-3 shadow-md sm:rounded-[var(--sida-radius-sm)] sm:border">
	<div class="flex items-center justify-between">
		<p class="text-xs font-bold uppercase tracking-wide text-ink-tertiary">Presentation</p>
		<button
			type="button"
			onclick={() =>
				sidaSettings.set({
					product: 'payique',
					theme: 'light',
					tone: 'research',
					navExpanded: true,
					infoNetExpanded: true
				})
			}
			class="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">
			<RotateCcw size={12} /> Reset
		</button>
	</div>

	<div class="flex flex-col gap-2">
		<span class="text-xs font-medium text-ink-tertiary">Product</span>
		<div class="grid grid-cols-2 gap-2">
			{#each productList as [pid, p] (pid)}
				<button
					type="button"
					onclick={() => switchProduct(pid)}
					aria-pressed={$sidaSettings.product === pid}
					class="rounded-[var(--sida-radius-sm)] border px-2 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {chip($sidaSettings.product === pid)}"
				>
					{p.name}
				</button>
			{/each}
		</div>
	</div>

	<div class="flex flex-col gap-2">
		<span class="text-xs font-medium text-ink-tertiary">Theme</span>
		<div class="grid grid-cols-2 gap-2">
			<button
				type="button"
				onclick={() => sidaSettings.update((s) => ({ ...s, theme: 'light' }))}
				aria-pressed={$sidaSettings.theme === 'light'}
				class="inline-flex items-center justify-center gap-2 rounded-[var(--sida-radius-sm)] border px-2 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {chip($sidaSettings.theme === 'light')}">
				<Sun size={13} /> Light
			</button>
			<button
				type="button"
				onclick={() => sidaSettings.update((s) => ({ ...s, theme: 'dark' }))}
				aria-pressed={$sidaSettings.theme === 'dark'}
				class="inline-flex items-center justify-center gap-2 rounded-[var(--sida-radius-sm)] border px-2 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {chip($sidaSettings.theme === 'dark')}">
				<Moon size={13} /> Dark
			</button>
		</div>
	</div>

	<div class="flex flex-col gap-2">
		<span class="text-xs font-medium text-ink-tertiary">Visual tone</span>
		<div class="flex flex-col gap-2">
			{#each toneOptions as tone (tone.id)}
				<button
					type="button"
					onclick={() => sidaSettings.update((s) => ({ ...s, tone: tone.id }))}
					aria-pressed={$sidaSettings.tone === tone.id}
					class="rounded-[var(--sida-radius-sm)] border px-2 py-2 text-left text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {chip($sidaSettings.tone === tone.id)}">
					{tone.label}
				</button>
			{/each}
		</div>
	</div>

	<div class="flex flex-col gap-2">
		<span class="text-xs font-medium text-ink-tertiary">Navigation</span>
		<div class="grid grid-cols-2 gap-2">
			<button type="button" onclick={() => sidaSettings.update((s) => ({ ...s, navExpanded: true }))}
				aria-pressed={$sidaSettings.navExpanded}
				class="rounded-[var(--sida-radius-sm)] border px-2 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {chip($sidaSettings.navExpanded)}">Expanded</button>
			<button type="button" onclick={() => sidaSettings.update((s) => ({ ...s, navExpanded: false }))}
				aria-pressed={!$sidaSettings.navExpanded}
				class="rounded-[var(--sida-radius-sm)] border px-2 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {chip(!$sidaSettings.navExpanded)}">Collapsed</button>
		</div>
	</div>
</div>

<script module lang="ts">
	function chip(active: boolean): string {
		return active
			? 'border-accent bg-accent-subtle text-accent-text'
			: 'border-line-subtle text-ink-secondary hover:bg-elevated hover:text-ink';
	}
</script>