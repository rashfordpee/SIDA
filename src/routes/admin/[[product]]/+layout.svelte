<script lang="ts">
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import type { LayoutData } from './$types';
	import Button from '$lib/sida/components/Button.svelte';
	import Pill from '$lib/sida/components/Pill.svelte';
	import SegmentedControl from '$lib/sida/components/SegmentedControl.svelte';
	import Toast from '$lib/sida/components/Toast.svelte';
	import { products } from '$lib/sida/config';

	interface Props {
		data: LayoutData;
		children: Snippet;
	}

	let { data, children }: Props = $props();

	// ─────────────────────────────────────────────────────────────────────────
	// ADMIN AUTH STUB — placeholder only.
	//
	// Real administrator authentication is a SEPARATE, LATER decision, distinct
	// from the customer-facing YOUreka OS / Auth integration that
	// AuthRedirectModal.continueToAuth is a scaffold for. This gate exists so
	// the admin surface is visibly gated in the prototype; it is a front-end
	// scaffold and NOT a security boundary. Do not treat it as production auth.
	// ─────────────────────────────────────────────────────────────────────────
	let authorized = $state(false);

	const productOptions = Object.values(products).map((p) => ({ id: p.id, label: p.name }));
</script>

{#if !authorized}
	<div class="flex min-h-dvh items-center justify-center bg-canvas px-gutter py-16 text-ink">
		<div class="w-full max-w-md rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-6 text-center">
			<Pill tone="warning" size="sm">Admin preview</Pill>
			<h1 class="mt-3 text-lg font-bold text-ink">InfoNET CMS</h1>
			<p class="mt-2 text-sm leading-relaxed text-ink-secondary">
				This admin surface is a front-end scaffold. Administrator sign-in is a separate
				decision from customer YOUreka OS auth and is not implemented here.
			</p>
			<Button variant="primary" class="mt-5" onclick={() => (authorized = true)}>
				Enter admin (stub)
			</Button>
		</div>
	</div>
{:else}
	<div class="sida-product-{data.productId} flex h-dvh flex-col bg-canvas text-ink">
		<header class="shrink-0 border-b border-line-subtle bg-panel">
			<div class="mx-auto flex w-full max-w-5xl items-center gap-3 px-gutter py-3 md:px-8">
				<div class="min-w-0">
					<p class="text-sm font-semibold tracking-tight text-ink">InfoNET CMS</p>
					<p class="text-xs text-ink-tertiary">{data.productName} · Content Editor</p>
				</div>
				<div class="ml-auto min-w-0">
					<SegmentedControl
						options={productOptions}
						value={data.productId}
						label="Product"
						onchange={(v) => goto(`/admin/${v}`)}
					/>
				</div>
			</div>
		</header>

		<main class="flex min-h-0 flex-1 flex-col overflow-hidden">
			{@render children()}
		</main>
	</div>
{/if}

<Toast />
