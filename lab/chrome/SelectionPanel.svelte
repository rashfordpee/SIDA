<script lang="ts">
	import { X, Copy, Check, Trash2 } from '@lucide/svelte';
	import { fade, slide } from 'svelte/transition';
	import { labSelection, removeSelection, clearSelection } from '../foundation/selection';
	import { families, candidateById } from '../registry';
	import { buildManifest, buildManifestJson } from '../foundation/manifest';

	interface Props {
		open: boolean;
		onClose?: () => void;
	}

	let { open = $bindable(), onClose }: Props = $props();

	let copied = $state<'text' | 'json' | null>(null);

	const groups = $derived(
		families
			.map((f) => ({
				family: f,
				items: $labSelection
					.map((id) => candidateById(id))
					.filter((m): m is NonNullable<typeof m> => !!m && m.family === f.id)
			}))
			.filter((g) => g.items.length > 0)
	);

	async function copy(text: string, kind: 'text' | 'json') {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			const ta = document.createElement('textarea');
			ta.value = text;
			document.body.appendChild(ta);
			ta.select();
			document.execCommand('copy');
			ta.remove();
		}
		copied = kind;
		setTimeout(() => {
			if (copied === kind) copied = null;
		}, 1600);
	}

	$effect(() => {
		if (!open) return;
		function onKey(e: KeyboardEvent) {
			if (e.key === 'Escape') {
				open = false;
				onClose?.();
			}
		}
		window.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			window.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	});
</script>

{#if open}
	<div
		class="fixed inset-0 z-50"
		role="presentation"
		onclick={() => {
			open = false;
			onClose?.();
		}}
	>
		<div class="absolute inset-0 bg-inverse/40" transition:fade={{ duration: 150 }}></div>
		<div
			role="dialog"
			aria-modal="true"
			aria-label="Selected candidates"
			class="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line-subtle bg-canvas shadow-lg"
			transition:slide={{ duration: 200 }}
		>
			<header class="flex items-center gap-3 border-b border-line-subtle px-4 py-3">
				<div class="flex flex-col">
					<h2 class="text-base font-semibold text-ink">Selection</h2>
					<p class="text-xs text-ink-tertiary">
						{$labSelection.length} of 54 candidates audited
					</p>
				</div>
				<div class="ml-auto flex items-center gap-1.5">
					<button
						type="button"
						onclick={() => copy(buildManifest($labSelection), 'text')}
						class="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border border-line-default bg-canvas px-2.5 text-xs font-semibold text-ink-secondary transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						{#if copied === 'text'}<Check class="size-3.5 text-success" />{:else}<Copy class="size-3.5" />{/if}
						Copy manifest
					</button>
					<button
						type="button"
						onclick={() => copy(buildManifestJson($labSelection), 'json')}
						class="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border border-line-default bg-canvas px-2.5 text-xs font-semibold text-ink-secondary transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						{#if copied === 'json'}<Check class="size-3.5 text-success" />{:else}<Copy class="size-3.5" />{/if}
						JSON
					</button>
					<button
						type="button"
						aria-label="Close selection"
						onclick={() => {
							open = false;
							onClose?.();
						}}
						class="flex size-9 items-center justify-center rounded-[4px] text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						<X class="size-4" />
					</button>
				</div>
			</header>

			<div class="flex-1 overflow-y-auto px-4 py-4">
				{#if groups.length === 0}
					<div class="flex flex-col items-center gap-2 py-16 text-center">
						<p class="text-sm font-medium text-ink">Nothing selected yet</p>
						<p class="max-w-xs text-xs leading-relaxed text-ink-tertiary">
							Open each candidate and mark the treatments worth building. The selection persists on this device.
						</p>
					</div>
				{:else}
					<div class="flex flex-col gap-6">
						{#each groups as group (group.family.id)}
							<div class="flex flex-col gap-2">
								<h3 class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">
									{group.family.label}
								</h3>
								<ul class="flex flex-col gap-1.5">
									{#each group.items as meta (meta.id)}
										<li class="flex items-center gap-2 rounded-[4px] border border-line-subtle bg-panel px-3 py-2">
											<span class="rounded-[4px] bg-accent-subtle px-1 py-0.5 font-mono text-[11px] font-semibold text-accent-text">
												{meta.id}
											</span>
											<span class="min-w-0 flex-1 truncate text-sm text-ink">{meta.name}</span>
											<button
												type="button"
												aria-label={`Remove ${meta.id}`}
												onclick={() => removeSelection(meta.id)}
												class="flex size-8 shrink-0 items-center justify-center rounded-[4px] text-ink-tertiary transition hover:bg-danger-subtle hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
											>
												<X class="size-3.5" />
											</button>
										</li>
									{/each}
								</ul>
							</div>
						{/each}
					</div>
				{/if}
			</div>

			<footer class="border-t border-line-subtle px-4 py-3">
				<button
					type="button"
					onclick={clearSelection}
					disabled={$labSelection.length === 0}
					class="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[4px] border border-danger px-4 text-sm font-semibold text-danger transition hover:bg-danger-subtle disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					<Trash2 class="size-4" />
					Clear all selections
				</button>
			</footer>
		</div>
	</div>
{/if}