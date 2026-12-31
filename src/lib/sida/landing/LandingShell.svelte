<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LandingContent } from './content/types';
	import LandingNav from './LandingNav.svelte';
	import LandingMobileNav from './LandingMobileNav.svelte';
	import PublicFooter from './PublicFooter.svelte';
	import AuthRedirectModal from './AuthRedirectModal.svelte';

	interface Props {
		content: LandingContent;
		children: Snippet;
	}

	let { content, children }: Props = $props();

	let mobileOpen = $state(false);
</script>

<div data-landing-shell class="flex min-h-screen flex-col">
	<LandingNav {content} onmenu={() => (mobileOpen = true)} />
	<LandingMobileNav {content} bind:open={mobileOpen} />

	<main class="flex flex-1 flex-col">{@render children()}</main>

	<PublicFooter {content} />

	<AuthRedirectModal {content} />
</div>