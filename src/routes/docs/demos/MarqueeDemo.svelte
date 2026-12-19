<script lang="ts">
	import Marquee from '$lib/sida/components/Marquee.svelte';

	function logoSrc(label: string, bg: string, fg: string): string {
		return (
			'data:image/svg+xml,' +
			encodeURIComponent(
				`<svg xmlns="http://www.w3.org/2000/svg" width="144" height="40" viewBox="0 0 144 40">
					<rect width="144" height="40" rx="8" fill="${bg}"/>
					<circle cx="22" cy="20" r="8" fill="${fg}"/>
					<text x="38" y="25" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="${fg}">${label}</text>
				</svg>`
			)
		);
	}

	const logos = [
		{ name: 'Acme', src: logoSrc('Acme', '#0f1115', '#ffffff') },
		{ name: 'Northwind', src: logoSrc('Northwind', '#17191e', '#ffffff') },
		{ name: 'Globex', src: logoSrc('Globex', '#0d7c43', '#ffffff') },
		{ name: 'Initech', src: logoSrc('Initech', '#f4f4f4', '#0f1115') },
		{ name: 'Umbrella', src: logoSrc('Umbrella', '#e3f5ea', '#0d7c43') }
	];
</script>

<div class="flex flex-col gap-6">
	<Marquee ariaLabel="Partner logos" speed="slow">
		{#snippet children()}
			{#each logos as logo (logo.name)}
				<img
					src={logo.src}
					alt={`${logo.name} logo`}
					width="144"
					height="40"
					class="h-8 w-auto shrink-0"
				/>
			{/each}
		{/snippet}
	</Marquee>

	<Marquee
		ariaLabel="Product updates"
		items={['Payroll settled for 214 teams', 'Weekend slots now open', 'Receipts export to CSV']}
	/>
</div>
