<script lang="ts">
	import type { LandingCTA } from './content/types';
	import Button from '$lib/sida/components/Button.svelte';

	interface Props {
		heading: string;
		description: string;
		primaryCta?: LandingCTA;
		secondaryCta?: LandingCTA;
	}

	let { heading, description, primaryCta, secondaryCta }: Props = $props();
</script>

<div class="max-w-xl">
	<h1 class="max-w-[15ch] text-balance text-4xl font-bold leading-[1.1] tracking-tight text-ink md:text-5xl">
		{heading}
	</h1>
	<p class="mt-5 max-w-[40ch] text-pretty text-base leading-relaxed text-ink-secondary md:text-lg">
		{description}
	</p>
	{#if primaryCta}
		<div data-hero-cta class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-8">
			<Button href={primaryCta.href} variant={primaryCta.variant} size="large">
				{primaryCta.label}
			</Button>
			{#if secondaryCta}
				<Button href={secondaryCta.href} variant={secondaryCta.variant} size="large">
					{secondaryCta.label}
				</Button>
			{/if}
		</div>
	{/if}
</div>