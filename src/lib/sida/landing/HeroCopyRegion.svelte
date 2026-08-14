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
	<div class="lg:min-h-[6.6rem]">
		<h1 class="max-w-[14ch] text-balance text-4xl font-bold leading-[1.1] tracking-tight text-ink md:text-5xl">
			{heading}
		</h1>
	</div>
	<div class="mt-5 lg:min-h-[7.5rem]">
		<p class="max-w-[40ch] text-pretty text-base leading-relaxed text-ink-secondary md:text-lg">
			{description}
		</p>
	</div>
	{#if primaryCta}
		<div data-hero-cta class="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
			<Button href={primaryCta.href} variant={primaryCta.variant} size="large" class="w-full sm:w-auto">
				{primaryCta.label}
			</Button>
			{#if secondaryCta}
				<Button href={secondaryCta.href} variant={secondaryCta.variant} size="large" class="w-full sm:w-auto">
					{secondaryCta.label}
				</Button>
			{/if}
		</div>
	{/if}
</div>