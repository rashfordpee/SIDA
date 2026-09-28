<script lang="ts">
	import { Check, Copy, Download, Plus, X } from 'lucide-svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Checkbox from '$lib/sida/components/Checkbox.svelte';
	import FloatingInput from '$lib/sida/components/FloatingInput.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import TextArea from '$lib/sida/components/TextArea.svelte';

	interface NavItem {
		label: string;
		pageId: string;
	}
	interface NavGroup {
		label: string;
		items: NavItem[];
	}
	interface HotAction {
		label: string;
		command: string;
	}
	interface InfoNetSeed {
		title: string;
		body: string;
	}
	interface ProfileField {
		label: string;
		value: string;
	}
	interface TrustRow {
		value: string;
		label: string;
	}
	interface InnerPage {
		id: string;
		label: string;
		title: string;
		included: boolean;
	}

	// ── Section 1: Landing (Part B) ─────────────────────────────────────────
	let name = $state('');
	let slug = $state('');
	let monogram = $state('');
	let brand = $state('');
	let byline = $state('');
	let accent = $state('#0E7C5B');
	let heroTitle = $state('');
	let heroDesc = $state('');
	let heroImageKey = $state('');
	let heroImageAlt = $state('');
	let cta1Label = $state('');
	let cta1Href = $state('');
	let cta2Label = $state('');
	let cta2Href = $state('');
	let footerCols = $state('');
	let trustRows = $state<TrustRow[]>([{ value: '', label: '' }]);
	let pages = $state<InnerPage[]>([
		{ id: 'about', label: 'About', title: '', included: true },
		{ id: 'features', label: 'Features', title: '', included: true },
		{ id: 'faq', label: 'FAQ', title: '', included: true },
		{ id: 'contact', label: 'Contact', title: '', included: false },
		{ id: 'privacy', label: 'Privacy', title: '', included: false },
		{ id: 'terms', label: 'Terms', title: '', included: false }
	]);

	// ── Section 2: Shell (Part A), behind a disclosure ──────────────────────
	let showShell = $state(false);
	let navGroups = $state<NavGroup[]>([{ label: '', items: [{ label: '', pageId: '' }] }]);
	let hotActions = $state<HotAction[]>([{ label: '', command: '' }]);
	let infonetSeeds = $state<InfoNetSeed[]>([{ title: '', body: '' }]);
	let profileFields = $state<ProfileField[]>([{ label: '', value: '' }]);

	let copied = $state(false);

	const CTA_HINT =
		"If this points at /?launch=<slug>, your product must be registered. For landing-only sites, use an external URL or a path you've built.";

	function slugify(text: string): string {
		return text
			.trim()
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '');
	}

	function val(text: string, blank: string): string {
		return text.trim().length > 0 ? text.trim() : `⟦${blank}⟧`;
	}

	const filename = $derived(`${slug.trim().length > 0 ? slugify(slug) : 'product'}.product.md`);

	const markdown = $derived.by(() => {
		const lines: string[] = [];
		lines.push(`# ${val(name, 'Display name')} — product spec`, '');
		lines.push(`Sections: ${showShell ? 'A + B' : 'B only'}`, '');

		if (showShell) {
			lines.push('## Part A — Product registration', '');
			lines.push('### A1. Identity', '');
			lines.push('| Field | Value |');
			lines.push('|---|---|');
			lines.push(`| \`id\` | \`${val(slugify(slug), 'lowercase-slug, e.g. my-product')}\` |`);
			lines.push(`| \`name\` | \`${val(name, 'Display name, e.g. My Product')}\` |`);
			lines.push(`| \`monogram\` | \`${val(monogram, 'Single letter, e.g. M')}\` |`);
			lines.push(`| \`brand\` | \`${val(brand, 'e.g. My Product, a YOUreka product')}\` |`);
			lines.push(`| \`tagline\` | \`${val('', 'One-line description of the product\u2019s focus')}\` |`);
			lines.push(`| \`accentLabel\` | \`${val('', 'e.g. Teal accent — label for the presentation controls')}\` |`);
			lines.push(`| \`members\` | \`${val('', 'number, 0 if unknown')}\` |`);
			lines.push(`| \`logo\` | Lucide icon name: \`${val('', 'e.g. wallet')}\` |`);
			lines.push('');
			lines.push('### A2. Accent color preference', '');
			lines.push(`- Preferred accent color (hex): \`${accent}\``);
			lines.push(
				`- Closest existing product accent: \`${val('', 'payique / cliniqx / unical / 1school')}\``
			);
			lines.push('');
			lines.push('### A3. Navigation', '');
			const filledGroups = navGroups.filter(
				(g) => g.label.trim() || g.items.some((i) => i.label.trim() || i.pageId.trim())
			);
			if (filledGroups.length === 0) {
				lines.push('None — add at least one group before handing to the agent.', '');
			} else {
				filledGroups.forEach((g, gi) => {
					lines.push(`Group ${gi + 1}:`);
					lines.push(`  id:    ${val(slugify(g.label), 'e.g. main')}`);
					lines.push(`  label: ${val(g.label, 'e.g. Main')}`);
					lines.push('  Items:');
					const filledItems = g.items.filter((i) => i.label.trim() || i.pageId.trim());
					if (filledItems.length === 0) {
						lines.push('    - ⟦at least one item⟧');
					}
					for (const item of filledItems) {
						lines.push(`    - id:    ${val(slugify(item.label), 'e.g. home')}`);
						lines.push(`      label: ${val(item.label, 'e.g. Home')}`);
						lines.push(`      icon:  ${val('', 'e.g. home')}`);
						lines.push(`      pageId: ${item.pageId.trim() ? item.pageId.trim() : '⟦omit for agent-scaffolded views⟧'}`);
					}
					lines.push('');
				});
			}
			lines.push('### A4. Hot actions', '');
			const filledActions = hotActions.filter((a) => a.label.trim() || a.command.trim());
			if (filledActions.length === 0) {
				lines.push('None', '');
			} else {
				for (const a of filledActions) {
					lines.push(`- id:      ${val(slugify(a.label), 'e.g. send-money')}`);
					lines.push(`  label:   ${val(a.label, 'e.g. Send money')}`);
					lines.push(`  icon:    ${val('', 'e.g. send-horizontal')}`);
					lines.push(`  command: ${val(a.command, 'e.g. make-payment')}`);
				}
				lines.push('');
			}
			lines.push('### A5. InfoNET seed items', '');
			const filledSeeds = infonetSeeds.filter((s) => s.title.trim() || s.body.trim());
			if (filledSeeds.length === 0) {
				lines.push('None', '');
			} else {
				for (const s of filledSeeds) {
					lines.push(`- id:        ${val(slugify(s.title), 'e.g. welcome-01')}`);
					lines.push(`  kind:      ${val('', 'news / notice / alert')}`);
					lines.push(`  headline:  ${val(s.title, '…')}`);
					lines.push(`  summary:   ${val(s.body, '…')}`);
					lines.push(`  timestamp: ${val('', 'e.g. 2h ago')}`);
				}
				lines.push('');
			}
			lines.push('### A6. Profile fields', '');
			const filledProfile = profileFields.filter((f) => f.label.trim() || f.value.trim());
			if (filledProfile.length === 0) {
				lines.push('None', '');
			} else {
				for (const f of filledProfile) {
					lines.push(`- label: ${val(f.label, 'e.g. Account number')}`);
					lines.push(`  value: ${val(f.value, 'e.g. 0123456789')}`);
				}
				lines.push('');
			}
			lines.push('### A7. Custom views', '');
			lines.push('None — describe here only if A3 omits `pageId` anywhere.', '');
			lines.push('---', '');
		}

		lines.push('## Part B — Landing page content', '');
		lines.push('### B1. Basics', '');
		lines.push('| Field | Value |');
		lines.push('|---|---|');
		lines.push(`| \`product\` | \`${val(slugify(slug), 'same slug as A1 id')}\` |`);
		lines.push(`| \`name\` | \`${val(name, 'display name')}\` |`);
		lines.push(`| \`monogram\` | \`${val(monogram, 'single letter')}\` |`);
		lines.push(`| \`brand\` | \`${val(brand, 'e.g. My Product, a YOUreka product')}\` |`);
		lines.push(`| \`byline\` | \`${val(byline, 'e.g. by YOUreka')}\` |`);
		lines.push(
			`| \`accentClass\` | \`product-${val(slugify(slug), '<slug>')}\` (from the A2 hex ${accent}) |`
		);
		lines.push('');
		lines.push('### B2. Landing nav', '');
		const includedPages = pages.filter((p) => p.included);
		if (includedPages.length === 0) {
			lines.push('No destinations — check at least one inner page below.', '');
		} else {
			for (const p of includedPages) {
				lines.push(`- id: ${p.id}  label: ${p.title.trim() || p.label}`);
			}
			lines.push('');
		}
		lines.push('Sign-in button: label `Sign in`, variant `ghost`.');
		lines.push('Get-started button: label `Get started`, variant `primary`.');
		lines.push('');
		lines.push('### B3. Hero', '');
		lines.push('```text');
		lines.push(`Title (one line): ${val(heroTitle, 'e.g. Payments, made simple.')}`);
		lines.push(`Description (1–2 sentences): ${val(heroDesc, '…')}`);
		lines.push(
			`Primary CTA:   label ${val(cta1Label, '…')}  → ${val(cta1Href, '/app or a page path')}  (variant: primary)`
		);
		lines.push(
			`Secondary CTA: label ${val(cta2Label || '…', '…')}  → ${val(cta2Href || '…', '…')}  (variant: secondary, or omit)`
		);
		lines.push('Media mode: image');
		lines.push('```');
		lines.push('');
		lines.push(
			`- \`image\`: describe the picture \`${val(heroImageKey, '…')}\` + alt text \`${val(heroImageAlt, '…')}\``
		);
		lines.push('- Mobile placement: media `after-copy`');
		lines.push('');
		lines.push('### B4. Trust strip', '');
		const filledTrust = trustRows.filter((t) => t.value.trim() || t.label.trim());
		if (filledTrust.length === 0) {
			lines.push('None', '');
		} else {
			for (const t of filledTrust) {
				lines.push(`- value: ${val(t.value, 'e.g. 24,812 (or —)')}  label: ${val(t.label, 'e.g. Active users')}`);
			}
			lines.push('');
		}
		lines.push('### B5. Inner pages', '');
		if (includedPages.length === 0) {
			lines.push('None', '');
		} else {
			for (const p of includedPages) {
				lines.push(`Page id:    ${p.id}`);
				lines.push(`Label:      ${p.title.trim() || p.label}`);
				lines.push(`Title:      ${val(p.title, `e.g. ${p.label} of ${name.trim() || 'My Product'}`)}`);
				lines.push('Intro (1–2 sentences): ⟦…⟧');
				lines.push('Body paragraphs: ⟦one per line…⟧');
				lines.push(`Accordion (for FAQ): ${p.id === 'faq' ? 'yes' : 'no'}`);
				lines.push('');
			}
		}
		lines.push('### B6. Footer', '');
		const cols = footerCols
			.split('\n')
			.map((l) => l.trim())
			.filter((l) => l.length > 0);
		if (cols.length === 0) {
			lines.push('None — add one column per line above.', '');
		} else {
			for (const c of cols) {
				lines.push(`Column title: ${c}`);
				lines.push('Links (label → target):');
				lines.push('  - ⟦…⟧ → ⟦…⟧');
			}
			lines.push('');
		}
		return lines.join('\n');
	});

	async function copyMarkdown() {
		try {
			await navigator.clipboard.writeText(markdown);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}

	function downloadMarkdown() {
		const blob = new Blob([markdown], { type: 'text/markdown' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = filename;
		a.click();
		URL.revokeObjectURL(url);
	}
</script>

<div class="flex w-full flex-col gap-8">
	<section aria-label="Landing content">
		<h3 class="mb-1 text-base font-semibold text-ink">Landing</h3>
		<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
			Part B of the spec. Always included — a landing-only site stops here.
		</p>
		<div class="flex flex-col gap-4">
			<FloatingInput label="Product name" bind:value={name} placeholder="My Product" />
			<div class="grid gap-4 sm:grid-cols-2">
				<FloatingInput label="Slug" bind:value={slug} placeholder="my-product" />
				<FloatingInput label="Monogram" bind:value={monogram} placeholder="M" maxlength={2} showCount />
			</div>
			<div class="grid gap-4 sm:grid-cols-2">
				<FloatingInput label="Brand" bind:value={brand} placeholder="My Product, a YOUreka product" />
				<FloatingInput label="Byline" bind:value={byline} placeholder="by YOUreka" />
			</div>
			<div class="flex flex-wrap items-end gap-3">
				<div class="min-w-0 flex-1">
					<FloatingInput label="Accent color (hex)" bind:value={accent} placeholder="#0E7C5B" />
				</div>
				<label class="flex min-h-11 items-center gap-2 text-sm text-ink-secondary">
					<input
						type="color"
						bind:value={accent}
						aria-label="Pick accent color"
						class="size-11 cursor-pointer rounded-[var(--sida-radius-xs)] border border-line-default bg-panel p-1"
					/>
					Pick
				</label>
			</div>
			<FloatingInput label="Hero title" bind:value={heroTitle} placeholder="Payments, made simple." />
			<TextArea label="Hero description" bind:value={heroDesc} rows={3} placeholder="One or two sentences." />
			<div class="grid gap-4 sm:grid-cols-2">
				<FloatingInput label="Hero image key" bind:value={heroImageKey} placeholder="acme-mobile-workspace-01" />
				<FloatingInput label="Hero image alt" bind:value={heroImageAlt} placeholder="Describe the picture." />
			</div>
			<div class="grid gap-4 sm:grid-cols-2">
				<FloatingInput label="CTA 1 label" bind:value={cta1Label} placeholder="Get started" />
				<FloatingInput label="CTA 1 href" bind:value={cta1Href} placeholder="/app or https://…" />
			</div>
			<p class="-mt-2 text-xs leading-relaxed text-ink-tertiary">{CTA_HINT}</p>
			<div class="grid gap-4 sm:grid-cols-2">
				<FloatingInput label="CTA 2 label (optional)" bind:value={cta2Label} placeholder="Contact us" optional />
				<FloatingInput label="CTA 2 href (optional)" bind:value={cta2Href} placeholder="/contact" optional />
			</div>
			<p class="-mt-2 text-xs leading-relaxed text-ink-tertiary">{CTA_HINT}</p>
			<div>
				<p class="mb-2 text-sm font-medium text-ink">Trust-strip metrics (optional)</p>
				<div class="flex flex-col gap-2">
					{#each trustRows as row, i (i)}
						<div class="flex items-center gap-2">
							<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
								<FloatingInput label="Value" bind:value={row.value} placeholder="24,812 (or —)" />
								<FloatingInput label="Label" bind:value={row.label} placeholder="Active users" />
							</div>
							<IconButton label="Remove metric row" onclick={() => trustRows.splice(i, 1)}>
								<X class="size-4" aria-hidden="true" />
							</IconButton>
						</div>
					{/each}
				</div>
				<Button variant="ghost" onclick={() => trustRows.push({ value: '', label: '' })} class="mt-2">
					{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
					Add metric
				</Button>
			</div>
			<div>
				<p class="mb-2 text-sm font-medium text-ink">Inner pages</p>
				<div class="flex flex-col gap-3">
					{#each pages as page (page.id)}
						<div class="flex flex-col gap-2 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel p-3">
							<Checkbox label={page.label} bind:checked={page.included} />
							{#if page.included}
								<FloatingInput label="Title override" bind:value={page.title} placeholder={`${page.label} of ${name.trim() || 'My Product'}`} optional />
							{/if}
						</div>
					{/each}
				</div>
			</div>
			<TextArea
				label="Footer columns"
				bind:value={footerCols}
				rows={3}
				placeholder="One column title per line."
				helper="One column per line."
			/>
		</div>
	</section>

	<section aria-label="Shell registration">
		<h3 class="mb-1 text-base font-semibold text-ink">Shell <span class="font-normal text-ink-tertiary">(optional)</span></h3>
		<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
			Part A of the spec. Skip it for a landing-only site.
		</p>
		{#if !showShell}
			<Button variant="secondary" onclick={() => (showShell = true)}>Add a shell (optional)</Button>
		{:else}
			<div class="flex flex-col gap-6">
				<div>
					<p class="mb-2 text-sm font-medium text-ink">Nav groups</p>
					<div class="flex flex-col gap-3">
						{#each navGroups as group, gi (gi)}
							<div class="flex flex-col gap-2 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel p-3">
								<div class="flex items-center gap-2">
									<div class="min-w-0 flex-1">
										<FloatingInput label="Group label" bind:value={group.label} placeholder="Main" />
									</div>
									<IconButton label="Remove nav group" onclick={() => navGroups.splice(gi, 1)}>
										<X class="size-4" aria-hidden="true" />
									</IconButton>
								</div>
								{#each group.items as item, ii (ii)}
									<div class="flex items-center gap-2">
										<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
											<FloatingInput label="Item label" bind:value={item.label} placeholder="Home" />
											<FloatingInput label="Page ID" bind:value={item.pageId} placeholder="Omit for new views" optional />
										</div>
										<IconButton label="Remove nav item" onclick={() => group.items.splice(ii, 1)}>
											<X class="size-4" aria-hidden="true" />
										</IconButton>
									</div>
								{/each}
								<Button variant="ghost" onclick={() => group.items.push({ label: '', pageId: '' })} class="self-start">
									{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
									Add item
								</Button>
							</div>
						{/each}
					</div>
					<Button variant="ghost" onclick={() => navGroups.push({ label: '', items: [{ label: '', pageId: '' }] })} class="mt-2">
						{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
						Add group
					</Button>
				</div>
				<div>
					<p class="mb-2 text-sm font-medium text-ink">Hot actions</p>
					<div class="flex flex-col gap-2">
						{#each hotActions as action, i (i)}
							<div class="flex items-center gap-2">
								<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
									<FloatingInput label="Label" bind:value={action.label} placeholder="Send money" />
									<FloatingInput label="Command" bind:value={action.command} placeholder="make-payment" />
								</div>
								<IconButton label="Remove hot action" onclick={() => hotActions.splice(i, 1)}>
									<X class="size-4" aria-hidden="true" />
								</IconButton>
							</div>
						{/each}
					</div>
					<Button variant="ghost" onclick={() => hotActions.push({ label: '', command: '' })} class="mt-2">
						{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
						Add hot action
					</Button>
				</div>
				<div>
					<p class="mb-2 text-sm font-medium text-ink">InfoNET seed items</p>
					<div class="flex flex-col gap-2">
						{#each infonetSeeds as seed, i (i)}
							<div class="flex items-start gap-2">
								<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
									<FloatingInput label="Headline" bind:value={seed.title} placeholder="Welcome" />
									<FloatingInput label="Summary" bind:value={seed.body} placeholder="One-line summary." />
								</div>
								<IconButton label="Remove seed item" onclick={() => infonetSeeds.splice(i, 1)}>
									<X class="size-4" aria-hidden="true" />
								</IconButton>
							</div>
						{/each}
					</div>
					<Button variant="ghost" onclick={() => infonetSeeds.push({ title: '', body: '' })} class="mt-2">
						{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
						Add seed item
					</Button>
				</div>
				<div>
					<p class="mb-2 text-sm font-medium text-ink">Profile fields</p>
					<div class="flex flex-col gap-2">
						{#each profileFields as field, i (i)}
							<div class="flex items-center gap-2">
								<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
									<FloatingInput label="Label" bind:value={field.label} placeholder="Account number" />
									<FloatingInput label="Value" bind:value={field.value} placeholder="0123456789" />
								</div>
								<IconButton label="Remove profile field" onclick={() => profileFields.splice(i, 1)}>
									<X class="size-4" aria-hidden="true" />
								</IconButton>
							</div>
						{/each}
					</div>
					<Button variant="ghost" onclick={() => profileFields.push({ label: '', value: '' })} class="mt-2">
						{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
						Add profile field
					</Button>
				</div>
			</div>
		{/if}
	</section>

	<section aria-label="Assembled spec output">
		<h3 class="mb-1 text-base font-semibold text-ink">Output</h3>
		<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
			Sections: {showShell ? 'A + B' : 'B only'} · Filename: <code
				class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">{filename}</code
			>
		</p>
		<pre
			class="max-h-96 overflow-auto rounded-[var(--sida-radius-xs)] border border-line-subtle bg-elevated p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink">{markdown}</pre>
		<div class="mt-3 flex max-w-2xl flex-wrap items-center gap-2">
			<Button variant="primary" onclick={copyMarkdown}>
				{#snippet startIcon()}
					{#if copied}
						<Check size={15} aria-hidden="true" />
					{:else}
						<Copy size={15} aria-hidden="true" />
					{/if}
				{/snippet}
				{copied ? 'Copied!' : 'Copy Markdown'}
			</Button>
			<Button variant="secondary" onclick={downloadMarkdown}>
				{#snippet startIcon()}
					<Download size={15} aria-hidden="true" />
				{/snippet}
				Download .md
			</Button>
		</div>
	</section>
</div>
