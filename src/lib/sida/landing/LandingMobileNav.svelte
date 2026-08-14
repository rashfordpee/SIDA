<script lang="ts">
	import { page } from '$app/state';
	import type { LandingContent } from './content/types';
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import Button from '$lib/sida/components/Button.svelte';

	interface Props {
		content: LandingContent;
		open: boolean;
	}

	let { content, open = $bindable() }: Props = $props();

	const homeHref = $derived(`/landing/${content.product}`);
	const links = $derived([
		...content.nav.destinations.map((d) => ({ label: d.label, href: `${homeHref}/${d.id}` })),
		...(content.nav.extra ?? [])
	]);
</script>

<Drawer bind:open title="{content.name} menu" position="left" bodyClass="flex flex-col gap-2 p-4">
	<nav class="flex flex-col gap-1" aria-label="Product">
		{#each links as link (link.href + link.label)}
			{@const active = page.url.pathname === link.href}
			<a
				href={link.href}
				onclick={() => (open = false)}
				aria-current={active ? 'page' : undefined}
				class="rounded-[var(--sida-radius-sm)] px-3 py-2.5 text-base font-medium text-ink transition hover:bg-elevated {active ? 'bg-elevated' : ''}"
			>
				{link.label}
			</a>
		{/each}
	</nav>
	<div class="mt-auto flex flex-col gap-2 pt-6">
		<Button href={content.nav.signIn.href} variant={content.nav.signIn.variant} class="w-full">
			{content.nav.signIn.label}
		</Button>
		<Button href={content.nav.getStarted.href} variant={content.nav.getStarted.variant} class="w-full">
			{content.nav.getStarted.label}
		</Button>
	</div>
</Drawer>