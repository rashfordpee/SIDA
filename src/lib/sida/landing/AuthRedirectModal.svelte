<script lang="ts">
	import { goto } from '$app/navigation';
	import type { LandingContent } from './content/types';
	import Dialog from '$lib/sida/components/Dialog.svelte';
	import Button from '$lib/sida/components/Button.svelte';

	interface Props {
		content: LandingContent;
	}

	let { content }: Props = $props();

	let open = $state(false);
	let pendingHref = $state('');

	const faqHref = $derived(`/landing/${content.product}/faq`);

	// The existing SIDA accent link treatment (see the "Clear search" /
	// "Show all" affordances), made explicitly underlined for link semantics.
	// Keep this local until the shared Hyperlink component exists.
	const linkClass =
		'inline font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';

	/**
	 * Intercept the "Get started" CTAs (which point at the existing YOUreka Auth
	 * entry `/?launch=<product>`) and gate them behind this information modal.
	 * The destination itself is unchanged — this only adds the redirect notice.
	 */
	function onClick(e: MouseEvent) {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		const target = e.target as Element | null;
		const anchor = target instanceof Element ? target.closest('a[href^="/?launch="]') : null;
		if (!anchor) return;
		e.preventDefault();
		e.stopPropagation();
		pendingHref = anchor.getAttribute('href') ?? '/';
		open = true;
	}

	/**
	 * INTENTIONAL AUTH STUB — do not "complete" this.
	 *
	 * Real sign-in/redirect-and-return is a proprietary YOUreka OS/Auth
	 * integration owned by the senior engineering team and lives OUTSIDE this
	 * codebase. This method is the front-end handoff scaffold only: it
	 * navigates the user toward the product shell (via `/?launch=<product>`),
	 * which is where a future real auth flow would return them after signing
	 * in. There is deliberately no redirect-out, no session, and no callback
	 * here. Do not mistake this for an incomplete feature to finish — building
	 * real auth without the integration details would be wrong.
	 */
	function continueToAuth() {
		open = false;
		goto(pendingHref || '/');
	}
</script>

<svelte:window onclickcapture={onClick} />

<Dialog bind:open title="Continue to YOUreka Auth">
	{#snippet children()}
		<p class="text-sm leading-relaxed text-ink-secondary">
			You’re about to leave this product briefly and continue to YOUreka Auth, where your YOUreka account
			and sign-in are handled securely. Once you’re done, you’ll be returned here to continue.
		</p>
		<p class="mt-3 text-sm leading-relaxed text-ink-secondary">
			Questions about YOUreka Auth?
			<a href={faqHref} onclick={() => (open = false)} class={linkClass}>YOUreka Auth FAQ</a>.
		</p>
	{/snippet}

	{#snippet actions()}
		<Button variant="secondary" onclick={() => (open = false)}>Stay here</Button>
		<Button variant="primary" onclick={continueToAuth}>Continue to YOUreka Auth</Button>
	{/snippet}
</Dialog>
