<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** Where it goes */
		href: string;
		/** The link text */
		children: Snippet;
		/** Runs when the link is activated */
		onclick?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let { href, children, onclick, class: klass = '' }: Props = $props();
</script>

<a
	{href}
	{onclick}
	class="break-words font-semibold text-accent-text underline underline-offset-2 [text-decoration-skip-ink:auto] [text-underline-position:from-font] transition hover:text-accent active:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {klass}"
>
	{@render children()}
</a>
