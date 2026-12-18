<script lang="ts">
	import MarkdownIt from 'markdown-it';
	import { Bold, Italic, Link, List, ListOrdered } from '@lucide/svelte';
	import TextArea from '$lib/sida/components/TextArea.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';

	interface Props {
		label: string;
		value?: string;
		rows?: number;
		placeholder?: string;
		hint?: string;
		optional?: boolean;
	}

	let {
		label,
		value = $bindable(''),
		rows = 3,
		placeholder = '',
		hint = '',
		optional = false
	}: Props = $props();

	let el = $state<HTMLTextAreaElement>();

	// Same safe config as the InfoNET body parser: no raw HTML, links
	// linkified, images disabled by default (no image rule enabled here).
	const md = new MarkdownIt({ html: false, linkify: true });
	const rendered = $derived(value.trim() ? md.render(value) : '');

	function replaceSelection(map: (sel: string) => { text: string; caret: number }) {
		const ta = el;
		if (!ta) return;
		const s = ta.selectionStart ?? 0;
		const e = ta.selectionEnd ?? 0;
		const sel = value.slice(s, e) || 'text';
		const { text, caret } = map(sel);
		value = value.slice(0, s) + text + value.slice(e);
		requestAnimationFrame(() => {
			ta.focus();
			ta.setSelectionRange(s + caret, s + caret);
		});
	}

	function prefixLines(prefix: string | ((n: number) => string)) {
		const ta = el;
		if (!ta) return;
		const s = ta.selectionStart ?? 0;
		const e = ta.selectionEnd ?? value.length;
		const before = value.slice(0, s);
		const selected = (value.slice(s, e) || 'item').split('\n');
		const after = value.slice(e);
		const marked = selected.map((line, i) =>
			typeof prefix === 'function' ? `${prefix(i)}${line}` : `${prefix}${line}`
		);
		value = before + marked.join('\n') + after;
		requestAnimationFrame(() => ta.focus());
	}
</script>

<div class="flex flex-col gap-2">
	<div class="flex items-center gap-1" role="toolbar" aria-label="{label} formatting">
		<IconButton label="Bullet list" onclick={() => prefixLines('- ')}>
			<List class="size-4" aria-hidden="true" />
		</IconButton>
		<IconButton label="Numbered list" onclick={() => prefixLines((n) => `${n + 1}. `)}>
			<ListOrdered class="size-4" aria-hidden="true" />
		</IconButton>
		<IconButton label="Bold" onclick={() => replaceSelection((sel) => ({ text: `**${sel}**`, caret: sel.length + 4 }))}>
			<Bold class="size-4" aria-hidden="true" />
		</IconButton>
		<IconButton label="Italic" onclick={() => replaceSelection((sel) => ({ text: `*${sel}*`, caret: sel.length + 2 }))}>
			<Italic class="size-4" aria-hidden="true" />
		</IconButton>
		<IconButton label="Link" onclick={() => replaceSelection((sel) => ({ text: `[${sel}](https://…)`, caret: sel.length + 3 }))}>
			<Link class="size-4" aria-hidden="true" />
		</IconButton>
	</div>
	<div class="grid gap-3 lg:grid-cols-2">
		<TextArea
			{label}
			bind:value
			{rows}
			{placeholder}
			{hint}
			{optional}
			bind:element={el}
		/>
		{#if rendered}
			<div
				class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-3 text-sm leading-relaxed text-ink [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:font-medium [&_a]:text-accent-text [&_a]:underline"
			>
				{@html rendered}
			</div>
		{/if}
	</div>
</div>
