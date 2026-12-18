<script lang="ts">
	import { MessageCircle, Share2, Bookmark } from '@lucide/svelte';
	import ReactionPicker from './_shared/ReactionPicker.svelte';

	let comments = $state(12);
	let shares = $state(8);
	let saved = $state(false);

	const action =
		'inline-flex min-h-11 items-center gap-2 rounded-[4px] px-3.5 text-sm font-medium text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';
</script>

<div class="w-full rounded-[8px] border border-line-subtle bg-panel p-5">
	<p class="text-base font-semibold text-ink">Lagos Industrial Suppliers: a year of settled payroll</p>
	<p class="mt-1 text-sm text-ink-secondary">How one supplier moved every weekly payment through PayIQue — and stopped chasing receipts.</p>
	<p class="mt-2 text-xs text-ink-tertiary">Hall of Fame · Featured story · 6 min read</p>

	<div class="mt-4 flex flex-wrap items-center gap-2 border-t border-line-subtle pt-4">
		<ReactionPicker size="lg" />
		<button type="button" onclick={() => (comments += 1)} class={action}>
			<MessageCircle size={18} aria-hidden="true" />
			<span>Comment</span>
			<span class="tabular-nums">{comments}</span>
		</button>
		<button type="button" onclick={() => (shares += 1)} class={action}>
			<Share2 size={18} aria-hidden="true" />
			<span>Share</span>
			<span class="tabular-nums">{shares}</span>
		</button>
		<button type="button" aria-pressed={saved} onclick={() => (saved = !saved)} class="{action} {saved ? 'text-accent-text hover:bg-accent-subtle' : ''}">
			<Bookmark size={18} aria-hidden="true" />
			<span>{saved ? 'Saved' : 'Save'}</span>
		</button>
	</div>
</div>
