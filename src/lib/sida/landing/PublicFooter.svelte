<script lang="ts">
	import type { LandingContent } from './content/types';

	interface Props {
		content: LandingContent;
	}

	let { content }: Props = $props();

	const allLinks = $derived(content.footer.columns.flatMap((column) => column.links));
</script>

<footer class="border-t border-line-subtle">
	<div class="mx-auto w-full max-w-[76rem] px-gutter py-4 md:px-8 md:py-5">
		<div
			class="flex flex-col items-center gap-3 md:flex-row md:items-center md:justify-between md:gap-6"
		>
			<p class="text-sm text-ink-tertiary">
				<span class="text-ink-secondary">{content.brand}</span>
				<span aria-hidden="true" class="mx-1.5 hidden md:inline">&middot;</span>
				<span class="hidden md:inline">&copy; 2026 YOUreka</span>
			</p>

			<ul class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-end">
				{#each allLinks as link (link.href + link.label)}
					<li>
						<a href={link.href} class="text-sm text-ink-secondary transition hover:text-ink">
							{link.label}
						</a>
					</li>
				{/each}
			</ul>

			<p class="text-sm text-ink-tertiary md:hidden">&copy; 2026 YOUreka</p>
		</div>
	</div>
</footer>