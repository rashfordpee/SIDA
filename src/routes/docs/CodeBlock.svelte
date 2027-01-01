<script lang="ts">
	import { Copy, Check } from '@lucide/svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import { highlightCode, TOKEN_CLASS } from './highlight';

	interface Props {
		code: string;
		/** prefix shown before the code (e.g. "$") */
		prefix?: string;
		label?: string;
		class?: string;
	}

	let { code, prefix = '', label = 'Copy snippet', class: klass = '' }: Props = $props();

	let copied = $state(false);
	const tokens = $derived(highlightCode(code));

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
	class="group flex items-start gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel py-3 pl-4 pr-2 {klass}"
>
	<code class="min-w-0 flex-1 py-1.5 font-mono text-[13px] text-ink">
		{#if prefix}<span class="select-none text-ink-tertiary">{prefix}</span>{/if}<span
			class="break-all whitespace-pre-wrap">{#each tokens as token, i (i)}<span
					class={TOKEN_CLASS[token.kind]}>{token.text}</span
				>{/each}</span
		>
	</code>
	<Tooltip content={copied ? 'Copied!' : 'Copy'}>
		<IconButton label={label} variant="ghost" size="small" onclick={copy}>
			{#if copied}
				<Check class="size-4 text-success" aria-hidden="true" />
			{:else}
				<Copy class="size-4" aria-hidden="true" />
			{/if}
		</IconButton>
	</Tooltip>
</div>
