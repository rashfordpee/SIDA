<script lang="ts">
	import { MessageCircle, Share2, Bookmark } from '@lucide/svelte';
	import ReactionPicker from './_shared/ReactionPicker.svelte';

	let comments = $state(7);
	let shares = $state(4);
	let saved = $state(false);

	const secondary =
		'inline-flex size-11 items-center justify-center rounded-[4px] text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';
</script>

<div class="w-full rounded-[8px] border border-line-subtle bg-panel p-4">
	<p class="text-sm font-semibold text-ink">Community learning day</p>
	<p class="mt-1 text-xs text-ink-tertiary">Event · 1School · Saturday</p>

	<div class="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line-subtle pt-3">
		<ReactionPicker variant="solid" size="lg" />
		<button type="button" aria-label="Comment" onclick={() => (comments += 1)} class={secondary}>
			<MessageCircle size={18} aria-hidden="true" />
		</button>
		<button type="button" aria-label="Share" onclick={() => (shares += 1)} class={secondary}>
			<Share2 size={18} aria-hidden="true" />
		</button>
		<button type="button" aria-label="Save" aria-pressed={saved} onclick={() => (saved = !saved)} class="{secondary} {saved ? 'text-accent-text hover:bg-accent-subtle' : ''}">
			<Bookmark size={18} aria-hidden="true" />
		</button>
	</div>
</div>
