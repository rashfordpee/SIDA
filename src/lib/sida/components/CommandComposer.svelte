<script lang="ts">
	import { ArrowUp } from 'lucide-svelte';

	interface Props {
		placeholder?: string;
		value?: string;
		disabled?: boolean;
		submitting?: boolean;
		onsubmit?: (value: string) => void;
		class?: string;
	}

	let {
		placeholder = 'Type your command',
		value = $bindable(),
		disabled = false,
		submitting = false,
		onsubmit,
		class: klass = ''
	}: Props = $props();

	let inputEl: HTMLTextAreaElement;

	// Dynamic height while typing multiple lines; settles back to one line
	// on submit or when programmatically cleared.
	function autosize() {
		if (!inputEl) return;
		inputEl.style.height = 'auto';
		inputEl.style.height = Math.min(inputEl.scrollHeight, 128) + 'px';
	}

	$effect(() => {
		autosize();
	});

	function handleSubmit() {
		const trimmed = (value ?? '').trim();
		if (!trimmed || submitting) return;
		onsubmit?.(trimmed);
		value = '';
		inputEl?.focus();
	}
</script>

<form class="w-full {klass}" onsubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
	<!-- One composed interactive control. Focus is signalled by the outer
	     shell stroke switching to the active product accent (focus-within);
	     the inner textarea carries no outline of its own. -->
	<div class="flex items-end gap-2 rounded-[var(--sida-radius-sm)] border border-line-default bg-panel p-2 transition-colors focus-within:border-accent">
		<textarea
			bind:this={inputEl}
			bind:value
			rows={1}
			disabled={disabled}
			placeholder={placeholder}
			aria-label="Command"
			style="outline: none"
			oninput={autosize}
			onkeydown={(e) => {
				if (e.key === 'Enter' && !e.shiftKey) {
					e.preventDefault();
					handleSubmit();
				}
			}}
			class="max-h-32 min-h-9 min-w-0 flex-1 resize-none bg-transparent py-2 text-[15px] text-ink placeholder:text-ink-tertiary outline-none focus:outline-none"
		></textarea>
		<button
			type="submit"
			aria-label="Send command"
			style="outline: none"
			disabled={disabled || submitting || !(value ?? '').trim()}
			class="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast shadow-sm transition hover:bg-accent-hover disabled:pointer-events-none disabled:opacity-40"
		>
			{#if submitting}
				<span class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
			{:else}
				<ArrowUp size={18} />
			{/if}
		</button>
	</div>
</form>