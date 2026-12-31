<script lang="ts">
	import type { TrustItem } from './content/types';

	interface Props {
		items: TrustItem[];
		/** Product name for the rail's accessible name, e.g. "Acme key figures". */
		product?: string;
		/** Optional anchor id applied to the root section. */
		id?: string;
		class?: string;
	}

	let { items, product = '', id, class: klass = '' }: Props = $props();
</script>

<!--
	TrustStrip — the landing proof layer. Renders as one continuous band after
	the hero: a single distributed row on desktop/tablet (lg+), and the SAME
	markup becomes a horizontally scrollable trust rail below lg. No cards, no
	shadows, no icons circles, no autoplay. Values are data-driven and must be
	verified (placeholders like "—" until real figures exist).
-->
<section {id} data-trust-strip class="{klass}">
	<div class="mx-auto w-full max-w-[76rem] px-gutter pt-4 pb-6 md:px-8 md:pt-5 md:pb-6">
		<div class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel p-3 lg:rounded-[var(--sida-radius-sm)] lg:p-0">
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<ul
				role="group"
				aria-label={product ? `${product} key figures` : 'Key figures'}
				tabindex="0"
				class="trust-rail flex items-center overflow-x-auto lg:grid lg:grid-cols-4 lg:divide-x lg:divide-line-subtle"
			>
				{#each items as item (item.label + item.metric)}
					<li
						class="flex shrink-0 flex-col items-center justify-center gap-1 whitespace-nowrap px-5 py-2 min-w-40 text-center lg:min-w-0 lg:px-6 lg:py-3.5"
						aria-label={item.ariaLabel}
					>
						{#if item.icon}
							<item.icon
								size={16}
								aria-hidden="true"
								class="shrink-0 text-ink-secondary"
							/>
						{/if}

						<span class="flex flex-col items-center gap-1">
							{#if item.value}
								<span class="text-xl font-bold leading-none tracking-tight text-ink md:text-2xl"
									>{item.value}</span
								>
							{/if}
							<span class="text-sm font-medium text-ink-secondary">{item.label}</span>
							{#if item.asOf}
								<span class="text-xs text-ink-secondary">{item.asOf}</span>
							{/if}
						</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<!-- The mobile trust rail uses the SIDA restrained scrollbar (same as the Drawer
     and desktop rails), so a touch-first rail never falls back to a chunky native
     scrollbar. The scroll region only exists below lg; on lg+ the grid has no
     overflow, so the styles are inert. -->
<style>
	.trust-rail {
		scrollbar-width: thin;
		scrollbar-color: var(--sida-scrollbar-thumb) transparent;
	}
	.trust-rail::-webkit-scrollbar {
		height: 3px;
	}
	.trust-rail::-webkit-scrollbar-track {
		background: transparent;
	}
	.trust-rail::-webkit-scrollbar-thumb {
		background-color: var(--sida-scrollbar-thumb);
		border-radius: 2px;
	}
	.trust-rail::-webkit-scrollbar-thumb:hover {
		background-color: var(--sida-scrollbar-thumb-hover);
	}
</style>
