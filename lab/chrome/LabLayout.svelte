<script lang="ts">
	import { Search, X, ArrowLeft, SlidersHorizontal, ChevronDown } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import { labSettings, labScopes } from '../foundation/labSettings';
	import { labUi, openFamily, focusCandidate } from '../foundation/labUi';
	import { labSelection } from '../foundation/selection';
	import { families, candidatesForFamily } from '../registry';
	import type { LabAccent, LabTheme, LabTone, LabViewport } from '../foundation/types';
	import SelectionPanel from './SelectionPanel.svelte';

	interface Props {
		title: string;
		subtitle: string;
		children: Snippet;
	}

	let { title, subtitle, children }: Props = $props();

	let panelOpen = $state(false);

	const q = $derived($labUi.query.trim().toLowerCase());
	const activeFamily = $derived(families.find((f) => f.id === $labUi.family) ?? families[0]);
	const activeCandidates = $derived(
		candidatesForFamily(activeFamily.id).filter(
			(c) => !q || `${c.id} ${c.name} ${c.thesis} ${c.purpose} ${c.character}`.toLowerCase().includes(q)
		)
	);

	function setQuery(value: string) {
		labUi.update((u) => ({ ...u, query: value }));
	}
	function setSettings(p: Partial<{ theme: LabTheme; accent: LabAccent; tone: LabTone; viewport: LabViewport; compareWidths: boolean }>) {
		labSettings.update((s) => ({ ...s, ...p }));
	}

	const accentOptions: Array<{ value: LabAccent; label: string }> = [
		{ value: 'payique', label: 'PayIQue' },
		{ value: 'cliniqx', label: 'CliniQX' },
		{ value: 'unical', label: 'UniCal' },
		{ value: '1school', label: '1School' }
	];

	const viewportOptions: Array<{ value: LabViewport; label: string }> = [
		{ value: '320', label: '320' },
		{ value: '375', label: '375' },
		{ value: '768', label: '768' },
		{ value: 'desktop', label: 'Desktop' },
		{ value: 'fluid', label: 'Fluid' }
	];

	function segButton(active: boolean) {
		return `min-h-9 rounded-[4px] px-2.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) ${
			active ? 'bg-accent text-accent-contrast shadow-sm' : 'text-ink-secondary hover:bg-elevated hover:text-ink'
		}`;
	}
</script>

<div class="{$labScopes} min-h-screen bg-canvas text-ink">
	<div class="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-4 py-6 sm:px-6 lg:px-8">
		<header class="mb-8 flex flex-col gap-5">
			<div class="flex flex-wrap items-start justify-between gap-4">
				<div class="flex max-w-2xl flex-col gap-1">
					<a
						href="/"
						class="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-ink-tertiary transition hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						<ArrowLeft class="size-3.5" />
						Back to YOUreka
					</a>
					<h1 class="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
					<p class="text-sm leading-relaxed text-ink-tertiary">{subtitle}</p>
				</div>

				<button
					type="button"
					onclick={() => (panelOpen = true)}
					class="inline-flex min-h-10 items-center gap-2 rounded-[4px] border border-line-default bg-canvas px-3 text-sm font-semibold text-ink transition hover:border-accent-border hover:bg-accent-subtle hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
				>
					<SlidersHorizontal class="size-4" />
					Review selection
					{#if $labSelection.length > 0}
						<span class="rounded-full bg-accent px-1.5 py-0.5 text-xs font-bold text-accent-contrast">
							{$labSelection.length}
						</span>
					{/if}
				</button>
			</div>
		</header>

		<div class="flex flex-1 gap-10">
			<aside class="hidden w-60 shrink-0 lg:block" aria-label="Component families">
				<div class="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1">
					<p class="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
						Component families
					</p>
					<nav class="flex flex-col gap-0.5">
						{#each families as f (f.id)}
							{#if $labUi.family === f.id}
								<div
									class="flex items-center gap-2 rounded-[4px] border border-accent-border bg-accent-subtle px-2 py-1.5 text-sm font-semibold text-accent-text"
									aria-current="page"
								>
									<span class="min-w-0 flex-1 truncate">{f.label}</span>
									<span class="rounded bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-tertiary">
										{candidatesForFamily(f.id).length}
									</span>
									<ChevronDown class="size-3.5" aria-hidden="true" />
								</div>
							{:else}
								<button
									type="button"
									onclick={() => openFamily(f.id)}
									class="flex w-full items-center gap-2 rounded-[4px] px-2 py-1.5 text-sm text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
								>
									<span class="min-w-0 flex-1 truncate text-left">{f.label}</span>
									<span class="rounded bg-elevated px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-tertiary">
										{candidatesForFamily(f.id).length}
									</span>
								</button>
							{/if}

							{#if $labUi.family === f.id}
								<ul class="mb-1 flex flex-col gap-0.5 border-l border-line-subtle pl-3">
									{#each activeCandidates as c (c.id)}
										<li>
											<button
												type="button"
												onclick={() => focusCandidate(c.id)}
												title="Scroll to {c.id}"
												class="flex w-full items-center gap-2 rounded-[3px] px-2 py-1 text-left text-xs text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
											>
												<span class="font-mono text-[10px] text-ink-tertiary">{c.id}</span>
												<span class="min-w-0 flex-1 truncate">{c.name}</span>
											</button>
										</li>
									{/each}
									{#if activeCandidates.length === 0}
										<li class="px-2 py-1 text-xs text-ink-tertiary">No matches</li>
									{/if}
								</ul>
							{/if}
						{/each}
					</nav>
				</div>
			</aside>

			<main class="min-w-0 flex-1 pb-20">
				<div class="mb-6 flex flex-col gap-4">
					<label class="relative flex min-w-0 items-center">
						<span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-tertiary">
							<Search class="size-4" />
						</span>
						<input
							type="search"
							placeholder="Search {activeFamily.label} candidates…"
							value={$labUi.query}
							oninput={(e) => setQuery((e.currentTarget as HTMLInputElement).value)}
							class="min-h-10 w-full rounded-[4px] border border-line-default bg-canvas py-2 pl-9 pr-9 text-sm text-ink placeholder:text-ink-tertiary transition hover:border-line-strong focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
						/>
						{#if $labUi.query}
							<button
								type="button"
								aria-label="Clear search"
								onclick={() => setQuery('')}
								class="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-ink-tertiary transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
							>
								<X class="size-4" />
							</button>
						{/if}
					</label>

					<nav
						aria-label="Families"
						class="flex items-center gap-1 overflow-x-auto pb-1 lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
					>
						{#each families as f (f.id)}
							<button
								type="button"
								onclick={() => openFamily(f.id)}
								class="shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {$labUi.family === f.id
									? 'border-accent bg-accent text-accent-contrast'
									: 'border-line-default bg-canvas text-ink-secondary hover:border-line-strong hover:text-ink'}"
							>
								{f.label}
							</button>
						{/each}
					</nav>

					<div class="flex flex-col gap-3 rounded-[4px] border border-line-subtle bg-panel px-4 py-3">
						<div class="flex flex-wrap items-center gap-x-5 gap-y-3">
							<div class="flex items-center gap-1.5" role="group" aria-label="Theme">
								<span class="text-xs font-medium text-ink-tertiary">Theme</span>
								<button type="button" onclick={() => setSettings({ theme: 'light' })} class={segButton($labSettings.theme === 'light')}>Light</button>
								<button type="button" onclick={() => setSettings({ theme: 'dark' })} class={segButton($labSettings.theme === 'dark')}>Dark</button>
							</div>

							<div class="flex items-center gap-1.5" role="group" aria-label="Product accent">
								<span class="text-xs font-medium text-ink-tertiary">Accent</span>
								{#each accentOptions as opt (opt.value)}
									<button type="button" onclick={() => setSettings({ accent: opt.value })} class={segButton($labSettings.accent === opt.value)}>
										{opt.label}
									</button>
								{/each}
							</div>

							<div class="flex items-center gap-1.5" role="group" aria-label="Preview viewport">
								<span class="text-xs font-medium text-ink-tertiary">Preview</span>
								{#each viewportOptions as opt (opt.value)}
									<button type="button" onclick={() => setSettings({ viewport: opt.value })} class={segButton($labSettings.viewport === opt.value)}>
										{opt.label}
									</button>
								{/each}
							</div>
						</div>

						<div class="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line-subtle pt-3">
							<div class="flex items-center gap-1.5" role="group" aria-label="Tone">
								<span class="text-xs font-medium text-ink-tertiary">Tone</span>
								<button type="button" onclick={() => setSettings({ tone: 'research' })} class={segButton($labSettings.tone === 'research')}>Research</button>
								<button type="button" onclick={() => setSettings({ tone: 'expressive' })} class={segButton($labSettings.tone === 'expressive')}>Expressive</button>
							</div>

							<button
								type="button"
								role="switch"
								aria-checked={$labSettings.compareWidths}
								onclick={() => setSettings({ compareWidths: !$labSettings.compareWidths })}
								class="inline-flex min-h-9 items-center gap-2 rounded-[4px] px-2 text-xs font-semibold text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
							>
								<span
									aria-hidden="true"
									class="relative inline-flex h-4.5 w-8 shrink-0 items-center rounded-full border transition-colors {$labSettings.compareWidths ? 'border-accent bg-accent' : 'border-line-strong bg-elevated'}"
								>
									<span
										class="absolute size-3 rounded-full bg-white shadow-sm transition-transform {$labSettings.compareWidths ? 'translate-x-[calc(2rem_-_0.75rem_-_2px)]' : 'translate-x-[2px]'}"
									></span>
								</span>
								Compare widths
							</button>
						</div>
					</div>
				</div>

				{@render children()}
			</main>
		</div>

		<footer class="border-t border-line-subtle py-4 text-xs text-ink-tertiary">
			Component Audition Lab — an isolated surface. Production SIDA components, pages and state are untouched.
		</footer>
	</div>

	<SelectionPanel bind:open={panelOpen} />
</div>