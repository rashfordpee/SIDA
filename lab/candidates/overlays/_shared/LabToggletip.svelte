<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title?: string;
		body: string;
		/** accessible name for the toggle button */
		label?: string;
		/** extra classes on the toggle button (unstyled by default beyond sizing) */
		triggerClass?: string;
		class?: string;
		children: Snippet;
	}

	let {
		title = '',
		body,
		label = 'Toggle help',
		triggerClass = '',
		class: klass = '',
		children
	}: Props = $props();

	let open = $state(false);
	let trigger = $state<HTMLButtonElement>();
	let panel = $state<HTMLDivElement>();
	const panelId = crypto.randomUUID();

	function toggle() {
		open = !open;
	}

	function close(refocus = true) {
		if (!open) return;
		open = false;
		if (refocus) trigger?.focus();
	}

	$effect(() => {
		if (!open) return;
		function onPointer(e: MouseEvent) {
			if (!panel?.contains(e.target as Node) && !trigger?.contains(e.target as Node)) close(false);
		}
		function onKey(e: KeyboardEvent) {
			if (e.key === 'Escape') close();
		}
		window.addEventListener('mousedown', onPointer);
		window.addEventListener('keydown', onKey);
		return () => {
			window.removeEventListener('mousedown', onPointer);
			window.removeEventListener('keydown', onKey);
		};
	});
</script>

<span class="relative inline-flex {klass}">
	<button
		type="button"
		bind:this={trigger}
		aria-expanded={open}
		aria-controls={panelId}
		aria-label={label}
		onclick={toggle}
		class="inline-flex size-11 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {triggerClass}"
	>
		{@render children()}
	</button>
	{#if open}
		<div
			bind:this={panel}
			id={panelId}
			role="dialog"
			aria-label={title || label}
			class="absolute bottom-full left-0 z-40 mb-2 w-64 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-3 shadow-md"
		>
			{#if title}
				<p class="text-sm font-semibold text-ink">{title}</p>
			{/if}
			<p class="mt-1 text-sm leading-relaxed text-ink-secondary">{body}</p>
		</div>
	{/if}
</span>
