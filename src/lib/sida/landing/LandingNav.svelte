<script lang="ts">
	import { Menu } from '@lucide/svelte';
	import { page } from '$app/state';
	import type { LandingContent } from './content/types';
	import Button from '$lib/sida/components/Button.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';

	interface Props {
		content: LandingContent;
		onmenu?: () => void;
	}

	let { content, onmenu }: Props = $props();

	const homeHref = $derived(`/landing/${content.product}`);
	const links = $derived([
		...content.nav.destinations.map((d) => ({ label: d.label, href: `${homeHref}/${d.id}` })),
		...(content.nav.extra ?? [])
	]);
</script>

<header class="sticky top-0 z-30 border-b border-line-subtle bg-canvas">
	<div class="relative mx-auto flex h-16 w-full max-w-[76rem] items-center gap-4 px-gutter md:px-8">
		<a href={homeHref} class="flex min-w-0 items-center gap-2.5" aria-label="{content.name} home">
			{#if content.logo}
				<span
					class="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-[var(--sida-radius-sm)] bg-accent-subtle"
				>
					<img
						src={content.logo.src}
						alt={content.logo.alt}
						class="h-full w-full object-contain"
					/>
				</span>
			{:else}
				<span
					class="flex size-8 shrink-0 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent-subtle text-sm font-bold text-accent-text"
				>
					{content.monogram}
				</span>
			{/if}
			<span class="flex min-w-0 flex-col leading-tight">
				<span class="truncate text-[15px] font-semibold text-ink">{content.name}</span>
				<span class="hidden truncate text-xs text-ink-tertiary md:block">{content.byline}</span>
			</span>
		</a>

		<nav
			class="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 lg:flex"
			aria-label="Product"
		>
			{#each links as link (link.href + link.label)}
				{@const active = page.url.pathname === link.href}
				<a
					href={link.href}
					aria-current={active ? 'page' : undefined}
					class="rounded-[var(--sida-radius-xs)] px-3 py-2 text-sm font-medium transition hover:bg-elevated hover:text-ink {active ? 'bg-elevated text-ink' : 'text-ink-secondary'}"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="ml-auto flex min-w-0 items-center gap-1">
			<div class="hidden items-center gap-1 lg:flex">
				<Button href={content.nav.signIn.href} variant={content.nav.signIn.variant} size="small">
					{content.nav.signIn.label}
				</Button>
				<Button href={content.nav.getStarted.href} variant={content.nav.getStarted.variant} size="small">
					{content.nav.getStarted.label}
				</Button>
			</div>
			<IconButton label="Open menu" class="lg:hidden -mr-3" onclick={onmenu}>
				<Menu size={20} />
			</IconButton>
		</div>
	</div>
</header>