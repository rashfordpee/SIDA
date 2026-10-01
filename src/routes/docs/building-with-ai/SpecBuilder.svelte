<script lang="ts">
	import { Check, Copy, Download, Plus, X } from 'lucide-svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Checkbox from '$lib/sida/components/Checkbox.svelte';
	import FloatingInput from '$lib/sida/components/FloatingInput.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import StepIndicator from '$lib/sida/components/StepIndicator.svelte';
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

	const STEPS = [
		{ label: 'Identity' },
		{ label: 'Accent' },
		{ label: 'Hero' },
		{ label: 'Pages' },
		{ label: 'Shell' }
	];

	let step = $state(1);

	// ── Step 1: Identity ────────────────────────────────────────────────────
	let name = $state('');
	let slug = $state('');
	let monogram = $state('');
	let brand = $state('');
	let byline = $state('');

	// ── Step 2: Accent (existing single field; redesigned in the next commit) ─
	let accent = $state('#0E7C5B');

	// ── Step 3: Hero (existing single hero; slides land in the next commit) ───
	let heroTitle = $state('');
	let heroDesc = $state('');
	let heroImageKey = $state('');
	let heroImageAlt = $state('');
	let cta1Label = $state('');
	let cta1Href = $state('');
	let cta2Label = $state('');
	let cta2Href = $state('');

	// ── Step 4: Pages ───────────────────────────────────────────────────────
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

	// ── Step 5: Shell (optional) ────────────────────────────────────────────
	let showShell = $state(false);
	let navGroups = $state<NavGroup[]>([{ label: '', items: [{ label: '', pageId: '' }] }]);
	let hotActions = $state<HotAction[]>([{ label: '' }]);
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

	/** Word-to-hex map. Mirrors demo/product-accents.css — update both when an
		accent changes. (No TS source holds these hexes; the CSS file is the
		only machine-readable truth, so a shared import is not possible.) */
	const ACCENT_NAMES: Record<string, string> = {
		teal: '#0E7C5B',
		green: '#0d7c43',
		blue: '#1479b6',
		navy: '#003893',
		rose: '#b62f5b',
		payique: '#0d7c43',
		cliniqx: '#1479b6',
		unical: '#003893',
		'1school': '#b62f5b'
	};

	function resolveAccent(raw: string): string | null {
		const t = raw.trim();
		if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t)) return t;
		return ACCENT_NAMES[t.toLowerCase()] ?? null;
	}

	const accentHex = $derived(resolveAccent(accent));
	const accentWarning = $derived(
		accent.trim() && !resolveAccent(accent)
			? `Couldn't match "${accent.trim()}" to a hex — kept as written.`
			: ''
	);

	const hasShell = $derived(
		showShell &&
			(navGroups.some((g) => g.label.trim() || g.items.some((i) => i.label.trim() || i.pageId.trim())) ||
				hotActions.some((a) => a.label.trim()) ||
				profileFields.some((f) => f.label.trim() || f.value.trim()))
	);

	const stepValid = $derived.by(() => {
		if (step === 1) return name.trim() !== '' && slug.trim() !== '' && monogram.trim() !== '';
		if (step === 2) return accent.trim() !== '';
		if (step === 3) return heroTitle.trim() !== '' && cta1Label.trim() !== '' && cta1Href.trim() !== '';
		return true;
	});

	const filename = $derived(`${slug.trim().length > 0 ? slugify(slug) : 'product'}.product.md`);

	const markdown = $derived.by(() => {
		const lines: string[] = [];
		lines.push(`# ${name.trim() ? name.trim() : 'Product spec'}`, '');
		lines.push(`Sections: ${hasShell ? 'A + B' : 'A only'}`, '');

		lines.push('## Part A — Landing page content', '');
		lines.push('### A1. Basics', '');
		lines.push('| Field | Value |');
		lines.push('|---|---|');
		const slugId = slugify(slug);
		if (slugId) lines.push(`| \`product\` | \`${slugId}\` |`);
		if (name.trim()) lines.push(`| \`name\` | \`${name.trim()}\` |`);
		if (monogram.trim()) lines.push(`| \`monogram\` | \`${monogram.trim()}\` |`);
		if (brand.trim()) lines.push(`| \`brand\` | \`${brand.trim()}\` |`);
		if (byline.trim()) lines.push(`| \`byline\` | \`${byline.trim()}\` |`);
		if (slugId) lines.push(`| \`accentClass\` | \`sida-product-${slugId}\` |`);
		lines.push('');
		lines.push('### A2. Landing nav', '');
		const includedPages = pages.filter((p) => p.included);
		if (includedPages.length === 0) {
			lines.push('None', '');
		} else {
			for (const p of includedPages) {
				lines.push(`- id: ${p.id}  label: ${p.title.trim() || p.label}`);
			}
			lines.push('');
		}
		lines.push('### A3. Hero', '');
		lines.push('```text');
		if (heroTitle.trim()) lines.push(`Title (one line): ${heroTitle.trim()}`);
		if (heroDesc.trim()) lines.push(`Description (1–2 sentences): ${heroDesc.trim()}`);
		if (cta1Label.trim())
			lines.push(
				`Primary CTA:   label ${cta1Label.trim()}  → ${cta1Href.trim()}  (variant: primary)`
			);
		if (cta2Label.trim())
			lines.push(
				`Secondary CTA: label ${cta2Label.trim()}  → ${cta2Href.trim()}  (variant: secondary, or omit)`
			);
		lines.push('Media mode: image');
		lines.push('```');
		lines.push('');
		if (heroImageKey.trim() || heroImageAlt.trim())
			lines.push(
				`- \`image\`: describe the picture \`${heroImageKey.trim()}\` + alt text \`${heroImageAlt.trim()}\``
			);
		lines.push('- Mobile placement: media `after-copy`');
		lines.push('');
		lines.push('### A4. Trust strip', '');
		const filledTrust = trustRows.filter((t) => t.value.trim() || t.label.trim());
		if (filledTrust.length === 0) {
			lines.push('None', '');
		} else {
			for (const t of filledTrust) {
				if (!t.value.trim()) continue;
				lines.push(
					`- value: ${t.value.trim()}${t.label.trim() ? `  label: ${t.label.trim()}` : ''}`
				);
			}
			lines.push('');
		}
		lines.push('### A5. Inner pages', '');
		if (includedPages.length === 0) {
			lines.push('None', '');
		} else {
			for (const p of includedPages) {
				lines.push(`Page id:    ${p.id}`);
				lines.push(`Label:      ${p.title.trim() || p.label}`);
				if (p.title.trim()) lines.push(`Title:      ${p.title.trim()}`);
				lines.push('');
			}
		}
		lines.push('### A6. Footer', '');
		const cols = footerCols
			.split('\n')
			.map((l) => l.trim())
			.filter((l) => l.length > 0);
		if (cols.length === 0) {
			lines.push('None', '');
		} else {
			for (const c of cols) {
				lines.push(`Column title: ${c}`);
				lines.push('Links: None');
			}
			lines.push('');
		}

		if (hasShell) {
			lines.push('## Part B — Product registration', '');
			lines.push('### B1. Identity', '');
			lines.push('| Field | Value |');
			lines.push('|---|---|');
			if (slugId) lines.push(`| \`id\` | \`${slugId}\` |`);
			if (name.trim()) lines.push(`| \`name\` | \`${name.trim()}\` |`);
			if (monogram.trim()) lines.push(`| \`monogram\` | \`${monogram.trim()}\` |`);
			if (brand.trim()) lines.push(`| \`brand\` | \`${brand.trim()}\` |`);
			lines.push('');
			lines.push('### B2. Accent color preference', '');
			if (accent.trim()) lines.push(`- Preferred accent color: \`${accentHex ?? accent.trim()}\``);
			lines.push('');
			lines.push('### B3. Navigation', '');
			const filledGroups = navGroups.filter(
				(g) => g.label.trim() || g.items.some((i) => i.label.trim() || i.pageId.trim())
			);
			if (filledGroups.length === 0) {
				lines.push('None', '');
			} else {
				filledGroups.forEach((g, gi) => {
					lines.push(`Group ${gi + 1}:`);
					const groupId = slugify(g.label);
					if (groupId) lines.push(`  id:    ${groupId}`);
					if (g.label.trim()) lines.push(`  label: ${g.label.trim()}`);
					lines.push('  Items:');
					const filledItems = g.items.filter((i) => i.label.trim() || i.pageId.trim());
					if (filledItems.length === 0) {
						lines.push('    - None');
					}
					for (const item of filledItems) {
						const itemId = slugify(item.label);
						if (itemId) lines.push(`    - id:    ${itemId}`);
						if (item.label.trim()) lines.push(`      label: ${item.label.trim()}`);
						if (item.pageId.trim()) lines.push(`      pageId: ${item.pageId.trim()}`);
					}
					lines.push('');
				});
			}
			lines.push('### B4. Hot actions', '');
			const filledActions = hotActions.filter((a) => a.label.trim());
			if (filledActions.length === 0) {
				lines.push('None', '');
			} else {
				for (const a of filledActions) {
					const actionId = slugify(a.label);
					if (actionId) lines.push(`- id:      ${actionId}`);
					if (a.label.trim()) lines.push(`  label:   ${a.label.trim()}`);
				}
				lines.push('');
			}
			lines.push('### B5. Profile fields', '');
			const filledProfile = profileFields.filter((f) => f.label.trim() || f.value.trim());
			if (filledProfile.length === 0) {
				lines.push('None', '');
			} else {
				for (const f of filledProfile) {
					if (f.label.trim()) lines.push(`- label: ${f.label.trim()}`);
					if (f.value.trim()) lines.push(`  value: ${f.value.trim()}`);
				}
				lines.push('');
			}
			lines.push('### B6. Custom views', '');
			lines.push('None', '');
			lines.push('---', '');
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
	<StepIndicator steps={STEPS} current={step} ariaLabel="Spec progress" />

	{#if step === 1}
		<section aria-label="Identity">
			<h3 class="mb-1 text-base font-semibold text-ink">Identity</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				Who this product is. Feeds Part A Basics and Part B Identity alike.
			</p>
			<div class="flex flex-col gap-4">
				<FloatingInput label="Product name" bind:value={name} placeholder="My Product" />
				<div class="grid gap-4 sm:grid-cols-2">
					<FloatingInput
						label="Slug"
						bind:value={slug}
						placeholder="my-product"
						hint="The code name for your product. Lowercase, letters, numbers, and dashes only — no spaces or dots. Example: careflow."
					/>
					<FloatingInput
						label="Monogram"
						bind:value={monogram}
						placeholder="M"
						maxlength={2}
						showCount
						hint="1-2 letters shown in the product switcher circle."
					/>
				</div>
				{#if slug.trim() && slugify(slug) !== slug.trim()}
					<p class="-mt-2 text-xs leading-relaxed text-warning">
						Will be used as "{slugify(slug)}" — sanitized to lowercase letters, numbers, and dashes.
					</p>
				{/if}
				<div class="grid gap-4 sm:grid-cols-2">
					<FloatingInput
						label="Brand"
						bind:value={brand}
						placeholder="My Product, a YOUreka product"
						hint="How the product is described in copy. Example: Careflow, a YOUreka product."
					/>
					<FloatingInput
						label="Byline"
						bind:value={byline}
						placeholder="by YOUreka"
						hint="Small 'by' line under the product name."
					/>
				</div>
			</div>
		</section>
	{/if}

	{#if step === 2}
		<section aria-label="Accent">
			<h3 class="mb-1 text-base font-semibold text-ink">Accent</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				The product's theme color. Redesigned with reuse/custom modes in the next commit.
			</p>
			<div>
				<FloatingInput
					label="Accent color (name or hex)"
					bind:value={accent}
					placeholder="#0E7C5B"
					hint="The product's theme color. Enter a name (teal) or a hex (#0E7C5B)."
				/>
				{#if accentWarning}
					<p class="mt-1.5 text-xs leading-relaxed text-warning">{accentWarning}</p>
				{/if}
			</div>
		</section>
	{/if}

	{#if step === 3}
		<section aria-label="Hero">
			<h3 class="mb-1 text-base font-semibold text-ink">Hero</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				The public headline. Repeatable slides land in the next commit.
			</p>
			<div class="flex flex-col gap-4">
				<FloatingInput label="Hero title" bind:value={heroTitle} placeholder="Payments, made simple." />
				<TextArea label="Hero description" bind:value={heroDesc} rows={3} placeholder="One or two sentences." />
				<div class="grid gap-4 sm:grid-cols-2">
					<FloatingInput
						label="Hero image key"
						bind:value={heroImageKey}
						placeholder="acme-mobile-workspace-01"
						hint="A name your app maps to a real image later. Not a URL. Example: careflow-hero-01."
					/>
					<FloatingInput
						label="Hero image alt"
						bind:value={heroImageAlt}
						placeholder="Describe the picture."
						hint="Describe the image for screen readers."
					/>
				</div>
				<div class="grid gap-4 sm:grid-cols-2">
					<FloatingInput label="CTA 1 label" bind:value={cta1Label} placeholder="Get started" />
					<FloatingInput
						label="CTA 1 href"
						bind:value={cta1Href}
						placeholder="/app or https://…"
						hint="Where the button goes. External URL or a path you've built."
					/>
				</div>
				<p class="-mt-2 text-xs leading-relaxed text-ink-tertiary">{CTA_HINT}</p>
				{#if cta1Label.trim() && !cta1Href.trim()}
					<p class="-mt-2 text-xs leading-relaxed text-warning">
						Label without a destination — fill the href before handing to the agent.
					</p>
				{/if}
				<div class="grid gap-4 sm:grid-cols-2">
					<FloatingInput label="CTA 2 label" bind:value={cta2Label} placeholder="Contact us" optional />
					<FloatingInput
						label="CTA 2 href"
						bind:value={cta2Href}
						placeholder="/contact"
						optional
						hint="Where the button goes. External URL or a path you've built."
					/>
				</div>
				<p class="-mt-2 text-xs leading-relaxed text-ink-tertiary">{CTA_HINT}</p>
				{#if cta2Label.trim() && !cta2Href.trim()}
					<p class="-mt-2 text-xs leading-relaxed text-warning">
						Label without a destination — fill the href before handing to the agent.
					</p>
				{/if}
			</div>
		</section>
	{/if}

	{#if step === 4}
		<section aria-label="Pages">
			<h3 class="mb-1 text-base font-semibold text-ink">Pages</h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				Proof, inner pages, and footer columns.
			</p>
			<div class="flex flex-col gap-4">
				<div>
					<p class="mb-2 text-sm font-medium text-ink">Trust-strip metrics (optional)</p>
					<div class="flex flex-col gap-2">
						{#each trustRows as row, i (i)}
							<div class="flex items-center gap-2">
								<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
									<FloatingInput
										label="Value"
										bind:value={row.value}
										placeholder="24,812 (or —)"
										hint="The number. Example: 200 or 99.9%."
									/>
									<FloatingInput
										label="Label"
										bind:value={row.label}
										placeholder="Active users"
										hint="What the number means. Example: Registered Elderly."
									/>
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
							<div class="flex flex-col gap-2 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel p-3 [--field-surface:var(--sida-surface-panel)]">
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
	{/if}

	{#if step === 5}
		<section aria-label="Shell registration">
			<h3 class="mb-1 text-base font-semibold text-ink">Shell <span class="font-normal text-ink-tertiary">(optional)</span></h3>
			<p class="mb-4 text-sm leading-relaxed text-ink-secondary">
				Part B of the spec. Skip it for a landing-only site.
			</p>
			{#if !showShell}
				<Button variant="secondary" onclick={() => (showShell = true)}>Add a shell to this product</Button>
				<p class="mt-3 text-sm leading-relaxed text-ink-secondary">
					Landing-only product. Continue to finish.
				</p>
			{:else}
				<div class="flex flex-col gap-6">
					<div>
						<p class="mb-2 text-sm font-medium text-ink">Nav groups</p>
						<div class="flex flex-col gap-3">
							{#each navGroups as group, gi (gi)}
								<div class="flex flex-col gap-2 rounded-[var(--sida-radius-xs)] border border-line-subtle bg-panel p-3 [--field-surface:var(--sida-surface-panel)]">
									<div class="flex items-center gap-2">
										<div class="min-w-0 flex-1">
											<FloatingInput
												label="Group label"
												bind:value={group.label}
												placeholder="Main"
												hint="A heading for a cluster of nav items. Example: Care."
											/>
										</div>
										<IconButton label="Remove nav group" onclick={() => navGroups.splice(gi, 1)}>
											<X class="size-4" aria-hidden="true" />
										</IconButton>
									</div>
									{#each group.items as item, ii (ii)}
										<div class="flex items-center gap-2">
											<div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
												<FloatingInput
													label="Item label"
													bind:value={item.label}
													placeholder="Home"
													hint="One nav item the user clicks. Example: Appointments."
												/>
												<FloatingInput
													label="Page ID"
													bind:value={item.pageId}
													placeholder="Omit for new views"
													optional
													hint="The code name of the page this item opens. Leave blank if the page isn't built yet — a placeholder renders until then."
												/>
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
									<div class="min-w-0 flex-1">
										<FloatingInput
											label="Label"
											bind:value={action.label}
											placeholder="Send money"
											hint="A shortcut shown in the command centre. Example: Make a payment."
										/>
									</div>
									<IconButton label="Remove hot action" onclick={() => hotActions.splice(i, 1)}>
										<X class="size-4" aria-hidden="true" />
									</IconButton>
								</div>
							{/each}
						</div>
						<Button variant="ghost" onclick={() => hotActions.push({ label: '' })} class="mt-2">
							{#snippet startIcon()}<Plus class="size-4" aria-hidden="true" />{/snippet}
							Add hot action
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
				Sections: {hasShell ? 'A + B' : 'A only'} · Filename: <code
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
	{/if}

	<nav aria-label="Spec steps" class="flex items-center justify-between gap-3">
		{#if step > 1}
			<Button variant="secondary" onclick={() => (step -= 1)}>Back</Button>
		{:else}
			<span></span>
		{/if}
		{#if step < 5}
			<Button variant="primary" onclick={() => (step += 1)} disabled={!stepValid}>
				{step === 4 && !showShell ? 'Finish' : 'Next'}
			</Button>
		{/if}
	</nav>
</div>
