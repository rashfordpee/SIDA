<script lang="ts">
	import type { LandingContent } from './content/types';

	interface Props {
		content: LandingContent;
	}

	let { content }: Props = $props();

	const allLinks = $derived(content.footer.columns.flatMap((column) => column.links));
</script>

<footer class="border-t border-line-subtle">
	<div class="mx-auto w-full max-w-[76rem] px-gutter py-8 md:px-8 md:py-10">
		<!-- mobile brand block -->
		<div class="flex flex-col gap-1.5 md:hidden">
			<div class="flex items-center gap-2.5">
				<span
					class="flex size-8 shrink-0 items-center justify-center rounded-[var(--sida-radius-sm)] bg-accent-subtle text-sm font-bold text-accent-text"
				>
					{content.monogram}
				</span>
				<span class="text-[15px] font-semibold text-ink">{content.name}</span>
			</div>
			<p class="text-sm text-ink-tertiary">{content.brand}</p>
		</div>

		<!-- desktop tagline -->
		<p class="hidden text-center text-sm text-ink-tertiary md:block">{content.brand}</p>

		<!-- mobile groups -->
		<div class="mt-6 space-y-5 md:hidden">
			{#each content.footer.columns as column (column.title)}
				<div>
					<h3 class="text-sm font-semibold text-ink">{column.title}</h3>
					<ul class="mt-2 space-y-1.5">
						{#each column.links as link (link.href + link.label)}
							<li>
								<a href={link.href} class="text-sm text-ink-secondary transition hover:text-ink">
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<!-- desktop link row -->
		<ul class="mt-4 hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 md:flex">
			{#each allLinks as link (link.href + link.label)}
				<li>
					<a href={link.href} class="text-sm text-ink-secondary transition hover:text-ink">
						{link.label}
					</a>
				</li>
			{/each}
		</ul>

		<!-- copyright -->
		<p class="mt-6 text-center text-sm text-ink-tertiary">
			&copy; 2026 YOUreka &middot; {content.name}
		</p>
	</div>
</footer>