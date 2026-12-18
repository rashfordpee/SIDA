<script lang="ts">
	import { Copy, Check } from '@lucide/svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';

	interface Props {
		code: string;
		/** prefix shown before the code (e.g. "$") */
		prefix?: string;
		label?: string;
		class?: string;
	}

	let { code, prefix = '', label = 'Copy snippet', class: klass = '' }: Props = $props();

	let copied = $state(false);

	async function copy() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			/* clipboard unavailable */
		}
	}
</script>

<div
	class="group flex items-center gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel py-3 pl-4 pr-2 {klass}"
>
	<code class="min-w-0 flex-1 font-mono text-[13px] text-ink">
		{#if prefix}<span class="select-none text-ink-tertiary">{prefix}</span>{/if}<span
			class="break-all whitespace-pre-wrap">{code}</span
		>
	</code>
	<Tooltip content={copied ? 'Copied!' : 'Copy'}>
		<button
			type="button"
			onclick={copy}
			aria-label={label}
			class="inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			{#if copied}
				<Check class="size-4 text-success" aria-hidden="true" />
			{:else}
				<Copy class="size-4" aria-hidden="true" />
			{/if}
		</button>
	</Tooltip>
</div>
