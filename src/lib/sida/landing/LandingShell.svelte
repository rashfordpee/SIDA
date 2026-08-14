<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LandingContent } from './content/types';
	import LandingNav from './LandingNav.svelte';
	import LandingMobileNav from './LandingMobileNav.svelte';
	import PublicFooter from './PublicFooter.svelte';
	import SupportFab from './SupportFab.svelte';

	interface Props {
		content: LandingContent;
		children: Snippet;
	}

	let { content, children }: Props = $props();

	let mobileOpen = $state(false);
</script>

<LandingNav {content} onmenu={() => (mobileOpen = true)} />
<LandingMobileNav {content} bind:open={mobileOpen} />

<main class="flex-1">{@render children()}</main>

<PublicFooter {content} />
<SupportFab name={content.name} />