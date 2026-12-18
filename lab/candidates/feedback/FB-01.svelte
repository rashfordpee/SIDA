<script lang="ts">
	import { MessageCircle, Share2, Bookmark } from '@lucide/svelte';
	import ReactionPicker from './_shared/ReactionPicker.svelte';

	let comments = $state(5);
	let shares = $state(3);
	let saved = $state(false);

	const action =
		'inline-flex min-h-11 items-center gap-1.5 rounded-[4px] px-3 text-xs font-medium text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';
</script>

<div class="w-full rounded-[8px] border border-line-subtle bg-panel p-4">
	<p class="text-sm font-semibold text-ink">Scheduled maintenance this Sunday</p>
	<p class="mt-1 text-xs text-ink-tertiary">Notice · PayIQue · 2h ago</p>

	<div class="mt-3 flex flex-wrap items-center gap-1 border-t border-line-subtle pt-3">
		<ReactionPicker />
		<button type="button" onclick={() => (comments += 1)} class={action}>
			<MessageCircle size={16} aria-hidden="true" />
			<span>Comment</span>
			<span class="tabular-nums">{comments}</span>
		</button>
		<button type="button" onclick={() => (shares += 1)} class={action}>
			<Share2 size={16} aria-hidden="true" />
			<span>Share</span>
			<span class="tabular-nums">{shares}</span>
		</button>
		<button type="button" aria-pressed={saved} onclick={() => (saved = !saved)} class="{action} {saved ? 'text-accent-text hover:bg-accent-subtle' : ''}">
			<Bookmark size={16} aria-hidden="true" />
			<span>{saved ? 'Saved' : 'Save'}</span>
		</button>
	</div>
</div>
