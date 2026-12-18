<script lang="ts">
	import { MessageCircle, Share2, Bookmark } from '@lucide/svelte';
	import ReactionPicker from './_shared/ReactionPicker.svelte';

	let comments = $state(5);
	let shares = $state(3);
	let saved = $state(false);

	const action =
		'inline-flex min-h-9 items-center gap-1.5 rounded-[4px] px-2 text-xs font-medium tabular-nums text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';
</script>

<div class="w-full rounded-[8px] border border-line-subtle bg-panel px-4 py-3">
	<p class="text-sm font-semibold text-ink">New transfer limits for verified members</p>
	<p class="mt-0.5 text-xs text-ink-tertiary">News · Yesterday</p>

	<div class="mt-2.5 flex items-center gap-0.5 border-t border-line-subtle pt-2.5">
		<ReactionPicker label={false} size="sm" />
		<button type="button" onclick={() => (comments += 1)} class={action}>
			<MessageCircle size={15} aria-hidden="true" />
			<span>{comments}</span>
		</button>
		<button type="button" onclick={() => (shares += 1)} class={action}>
			<Share2 size={15} aria-hidden="true" />
			<span>{shares}</span>
		</button>
		<button type="button" aria-label="Save" aria-pressed={saved} onclick={() => (saved = !saved)} class="{action} {saved ? 'text-accent-text hover:bg-accent-subtle' : ''}">
			<Bookmark size={15} aria-hidden="true" />
		</button>
	</div>
</div>
