<script lang="ts">
	import Card from '$lib/sida/components/Card.svelte';
	import cardImage from '$assets/unical/unical-idid-hero-placeholder.svg';
</script>

<div class="flex max-w-2xl flex-col gap-8">
	<div class="flex flex-col gap-3">
		<h3 class="text-sm font-semibold text-ink">Vertical variant</h3>
		<div class="max-w-sm">
			<Card
				image={cardImage}
				alt="Unical identity hero illustration"
				eyebrow="Guide"
				title="Getting Started"
				description="Learn how to integrate SIDA components into your project."
				meta="5 min read"
				actionLabel="Read more"
			/>
		</div>
	</div>

	<div class="flex flex-col gap-3">
		<h3 class="text-sm font-semibold text-ink">Horizontal variant</h3>
		<div class="max-w-lg">
			<Card
				variant="horizontal"
				image={cardImage}
				alt="Unical identity hero illustration"
				eyebrow="Guide"
				title="Horizontal card"
				description="Media sits beside the copy on wide cards and stacks on narrow ones."
				meta="6 min read"
				actionLabel="Read more"
			/>
		</div>
	</div>
</div>
