<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { onMount, tick } from 'svelte';
	import { Copy, Check, Download } from 'lucide-svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Tabs from '$lib/sida/components/Tabs.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import CodeBlock from '../CodeBlock.svelte';
	import SpecBuilder from './SpecBuilder.svelte';

	type View = 'authors' | 'developers';

	let view = $state<View>(page.data.view === 'developers' ? 'developers' : 'authors');
	let tabId = $state<string>(page.data.view === 'developers' ? 'developers' : 'authors');

	// Tabs binds a plain string; the effect below promotes valid picks into
	// the typed view state (and syncs the URL). Programmatic view changes
	// (TOC navigation) write both states directly.
	$effect(() => {
		if ((tabId === 'authors' || tabId === 'developers') && tabId !== view) setView(tabId);
	});

	function setView(next: View) {
		if (next === view) return;
		// The two tabs differ hugely in height; swapping them clamps the
		// docs scroller and the intro appears to jump. Preserve the offset
		// so only the panel below the control changes.
		const scroller = document.querySelector('#docs-scroller');
		const top = scroller?.scrollTop ?? 0;
		view = next;
		tabId = next;
		void goto(`?view=${next}`, { replaceState: true, noScroll: true, keepFocus: true });
		requestAnimationFrame(() => {
			void tick().then(() => {
				if (scroller) scroller.scrollTop = Math.min(top, scroller.scrollHeight);
			});
		});
	}

	async function scrollToSection(id: string) {
		await tick();
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		history.replaceState(null, '', `?view=${view}#${id}`);
	}

	onMount(() => {
		const onTocGo = (e: Event) => {
			const { id, tab } = (e as CustomEvent<{ id: string; tab: View }>).detail;
			if (tab !== view) {
				view = tab;
				tabId = tab;
			}
			void scrollToSection(id);
		};
		window.addEventListener('docs:toc-go', onTocGo);
		// Deep link landing on a hidden tab: switch first, then scroll.
		const hash = window.location.hash.slice(1);
		const entry = (page.data.toc as Array<{ id: string; tab?: View }> | undefined)?.find(
			(t) => t.id === hash && t.tab
		);
		if (hash && entry?.tab && entry.tab !== view) {
			view = entry.tab;
			tabId = entry.tab;
			void scrollToSection(hash);
		}
		return () => window.removeEventListener('docs:toc-go', onTocGo);
	});

	const TEMPLATE_HREF = '/product-spec-template.md';

	let templateCopied = $state(false);
	let copyFailed = $state(false);

	async function copyTemplate() {
		copyFailed = false;
		try {
			const res = await fetch(TEMPLATE_HREF);
			if (!res.ok) throw new Error('fetch failed');
			await navigator.clipboard.writeText(await res.text());
			templateCopied = true;
			setTimeout(() => (templateCopied = false), 2000);
		} catch {
			copyFailed = true;
		}
	}
</script>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section class="mb-12 flex flex-col gap-3">
		<h1 class="text-3xl font-semibold tracking-tight text-ink">Building with AI</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			The fastest way to add a product to SIDA is with an AI coding agent. You
			describe your product by filling in one template file; the agent reads it
			and builds everything. This walkthrough assumes a SvelteKit project —
			<a href="/docs#installation" class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)">see Installation to create one</a>.
		</p>
		<div class="mt-2 flex flex-wrap items-center gap-2">
			<Button href="/docs" variant="secondary">Back to Overview</Button>
		</div>
	</section>

	<section id="mental-model" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">The mental model</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			A SIDA product is two things. First, a <strong class="font-semibold text-ink">registration</strong>:
			an entry describing the product's identity, navigation, actions and starter
			content, validated by SIDA and plugged into the shared shell (header,
			navigation rail, command centre, InfoNET, profile). Second, a
			<strong class="font-semibold text-ink">landing page</strong>: public hero,
			trust strip, inner pages and footer. The shell, the components and the
			design tokens (the named colors, spacing, and radii) already exist — a new
			product adds content and configuration, never new infrastructure.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			So building with AI is a handoff, not a conversation. You fill in the
			product spec template (below), send it to your agent with the ready-made
			prompt, and review what comes back. Your job is words and decisions; the
			agent's job is code and wiring.
		</p>
	</section>

	<div class="mb-12 max-w-2xl">
		<Tabs
			items={[
				{ id: 'authors', label: 'For Authors' },
				{ id: 'developers', label: 'For Developers' }
			]}
			bind:value={tabId}
			label="Choose your path"
			idPrefix="building-with-ai"
		/>
	</div>

	{#if view === 'developers'}
	<section id="template" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">The product spec template</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			One Markdown file, two parts. Save your filled copy as
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">&lt;product-slug&gt;.product.md</code>
			— for example
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">my-product.product.md</code>.
		</p>
		<div class="mt-4 flex max-w-2xl flex-col gap-4">
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">Part A — Landing content (words, not code)</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Landing nav, hero title and description, calls to action, media
					descriptions with alt text, trust-strip metrics (use
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">—</code>
					until values are verified — never invent numbers), the standard inner
					pages (About, Features, FAQ, Contact, Privacy, Terms) and footer
					links. Your job here is writing; the agent handles assets and wiring.
				</p>
			</div>
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">Part B — Registration (validated by code)</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Identity (name, slug, monogram, brand, tagline, members, logo icon),
					accent color preference, navigation groups and items, hot actions
					(labels only — commands are wired by the developer alongside
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerIntents</code>,
					never authored in the spec), and optional profile
					fields. Every field maps 1:1 to
					SIDA's product schema, and the agent runs
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">validateProduct</code>
					on it — blanks and bad values fail loudly with the exact field named,
					so nothing slips through half-filled.
				</p>
			</div>
		</div>
		<div class="mt-5 flex max-w-2xl flex-wrap items-center gap-2">
			<Button variant="primary" onclick={copyTemplate}>
				{#snippet startIcon()}
					{#if templateCopied}
						<Check size={15} aria-hidden="true" />
					{:else}
						<Copy size={15} aria-hidden="true" />
					{/if}
				{/snippet}
				{templateCopied ? 'Copied!' : 'Copy template'}
			</Button>
			<Button href={TEMPLATE_HREF} download="product-spec-template.md" variant="secondary">
				{#snippet startIcon()}
					<Download size={15} aria-hidden="true" />
				{/snippet}
				Download template
			</Button>
		</div>
		<p class="mt-3 max-w-2xl text-sm text-ink-secondary">
			Prefer a form?
			<button
				type="button"
				onclick={() => setView('authors')}
				class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				Or fill it out here
			</button>
		</p>
		{#if copyFailed}
			<p class="mt-3 max-w-2xl text-sm text-ink-secondary">
				Copy didn't work in this browser — use
				<Tooltip content="Download the template file">
					<a
						href={TEMPLATE_HREF}
						download="product-spec-template.md"
						class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						Download template
					</a>
				</Tooltip>
				instead.
			</p>
		{/if}
	</section>
	{/if}

	{#if view === 'authors'}
	<section id="spec-builder" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Fill out the spec here</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Prefer a form to a blank file? Fill in the landing content below, add a
			shell only if you need one, then copy or download the assembled spec.
			The output mirrors the template above, section for section.
			Your product's copy follows SIDA's structure rule. Structure: one heading
			per idea (Principle 13), related content in a container (Principle 14).
			Lists over prose. Whitespace over density.
		</p>
		<div class="mt-4 max-w-2xl">
			<SpecBuilder />
		</div>
	</section>

	<section id="authors-next" class="mb-12 scroll-mt-6">
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			When the form is complete, copy or download the assembled spec and send it to your developer.
			Their job is code and wiring from here.
		</p>
	</section>
	{/if}

	{#if view === 'developers'}
	<section id="agent-prompt" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">The agent prompt</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Attach your filled
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">&lt;product-slug&gt;.product.md</code>
			to the conversation and send this prompt as-is:
		</p>
		<CodeBlock
			code={`I want to add a new product to my SIDA app. My filled-in product spec is attached: <product-slug>.product.md (replace with the real filename).\n\nUsing the SIDA component library docs (especially "Building with AI" and "Shells") and the registration API (defineProduct / registerProduct / validateProduct from '@rashfordpee/youreka-sida'):\n\n1. Build the landing content from Part A of the spec, resolving hero media to real assets.\n2. Scaffold my product from Part B of the spec and register it with defineProduct + registerProduct.\n3. Run validateProduct on the registration and fix every problem it reports — do not ship with validation errors.\n4. Reuse existing shell pieces (Shell, CommandCentre, InfonetPage, PageRenderer) and register your own pages with registerPage; flag anything the spec asks for that needs a brand-new page component.\n5. Give the product its accent scope and wire views per the "Building with AI" walkthrough (accent section, view-wiring recipe).\n6. Do not invent fields outside the spec. Ask me before adding anything I didn't describe.\n7. When you're done, give me a handoff report with three sections: a. What you built — files created, components wired, registrations made. One line per item. b. What you couldn't do without me — be specific: hero image keys that need real assets (list each key + what it should show, based on its alt text); external URLs I need to provide; auth flows that need backend wiring; anything the spec asked for that requires a component that doesn't exist yet. Do not invent values for these. List them as open items. c. What I need to test manually — flows to click through: every landing CTA destination; every nav item in the shell; the profile page and its fields; the admin CMS at /admin/<slug>. One line per check. Keep it short. Bullets, not paragraphs. Empty sections: write "None".`}
			label="Copy agent prompt"
			class="mt-3 max-w-2xl"
		/>
	</section>

	<section id="accent" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Give your product its accent</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			SIDA has no "accent color" field — the visual accent is a small block of CSS
			you author, named
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">.sida-product-&lt;slug&gt;</code>.
			Take the hex from your spec template and fill in this block in your app CSS,
			right after the SIDA styles import:
		</p>
		<CodeBlock
			code={`.sida-product-<slug> {\n  --sida-product-accent: <hex>;\n  --sida-product-accent-hover: <darker>;\n  --sida-product-accent-active: <darkest>;\n  --sida-product-accent-subtle: <pale tint>;\n  --sida-product-accent-border: <mid tint>;\n  --sida-product-accent-text: <readable-on-pale>;\n  --sida-product-accent-contrast: #ffffff;\n  --sida-product-accent-subtle-40: <pale tint at 40%>;\n}\n.theme-dark.sida-product-<slug> {\n  --sida-product-accent-subtle: <dark-surface tint>;\n  --sida-product-accent-border: <dark mid tint>;\n  --sida-product-accent-text: <bright readable-on-dark>;\n  --sida-product-accent-subtle-40: <dark tint at 40%>;\n}`}
			label="Copy accent scope template"
			class="mt-3 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			That is 8 tokens for light mode and 4 overrides for dark mode — the main,
			hover, and pressed colors stay the same in the dark. Set your landing
			content's
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">accentClass</code>
			to
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-product-&lt;slug&gt;</code>
			and the shell picks it up automatically. Two rules of thumb: keep the
			text-on-tint pairs readable (dark text on the pale tint, bright text on the
			dark tint), and if your hex sits close to an existing product accent, reuse
			that scope instead of adding a near-duplicate. The package ships this
			pattern only — no real product's color values. This repo's four reference
			accents live in the demo stylesheet
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">demo/product-accents.css</code>),
			outside the published package. The
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-product-*</code>
			prefix is reserved and collision-proof: the shell sweeps every scope
			with that prefix on each switch, so a newly registered product's
			accent can never leak into (or inherit) another product's.
		</p>
	</section>

	<section id="registration" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">What the agent does</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The agent turns Part B into a registration call. It checks that call with
			validation code before anything ships. Below is the shape it must produce.
			The id shown is a placeholder — yours comes from the spec.
		</p>
		<CodeBlock
			code={`import { defineProduct, registerProduct } from '@rashfordpee/youreka-sida';\n\nregisterProduct(\n  defineProduct({\n    id: 'my-product',\n    name: 'My Product',\n    /* ...every Part B field from your spec file... */\n  })\n);`}
			label="Copy registration snippet"
			class="mt-3 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			All three registries start empty — the package ships zero product data,
			zero pages, and zero landing content. Register pages
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerPage</code>)
			before products, because product validation rejects nav items whose
			pageId is not yet registered — the developer assigns pageIds when
			registering pages with registerPage;
			the form never asks the author for them; register landing content with
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerLandingContent</code>.
			This repo's demo wires all four reference products this way in
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">demo/registry.ts</code>
			— read it as the worked example. The default active product is empty,
			so activate yours after registering (the demo selects its default the
			same way) — mounting
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>
			with nothing registered throws. Product ids are plain strings: any
			slug is accepted, and looking up an id with no registered product
			throws immediately instead of rendering something wrong.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-tertiary">
			Part A becomes landing content alongside it. When the agent hands the work
			back, your review checklist: every nav destination opens, every
			validation passes, no invented content, and trust metrics show
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">—</code>
			wherever you didn't supply verified numbers.
		</p>
	</section>

	<section id="view-wiring" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Wire your views</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The shell draws the frame; you draw what goes inside it. View-switching
			state is deliberately yours to own. Read
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">$appState.view</code>
			as the single source of truth and render the matching piece inside
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>:
		</p>
		<CodeBlock
			code={`import { Shell, CommandCentre, InfonetPage, ModuleView, ProfilePage, appState, activeProduct, closeWorkflow, backFromInfoNet, backFromInfoNetDetail, goToInfoNetDetail, resolve } from '@rashfordpee/youreka-sida';\n\nconst product = $derived($activeProduct);\nconst view = $derived($appState.view);\nconst workflow = $derived($appState.workflow);\n\nfunction handleCommand(raw: string) {\n  const result = resolve(raw, product);\n  if (result.kind === 'workflow' && result.workflow) {\n    appState.update((s) => ({ ...s, workflow: result.workflow }));\n  } else if (result.kind === 'view' && result.view) {\n    appState.update((s) => ({ ...s, view: result.view, workflow: null }));\n  }\n  return result;\n}\n\n<Shell>\n  {#if workflow}\n    <!-- your workflow component, onclose={closeWorkflow} -->\n  {:else if view === 'home'}\n    <CommandCentre onresolve={handleCommand} />\n  {:else if view === 'infonet'}\n    <InfonetPage\n      defaultChannel={$appState.infonetChannel}\n      itemId={$appState.infonetItem}\n      oncommand={(command) => handleCommand(command)}\n      onback={backFromInfoNet}\n      onopenitem={(id, channel) => goToInfoNetDetail(id, channel)}\n      onbacklist={backFromInfoNetDetail}\n    />\n  {:else if view === 'profile'}\n    <ProfilePage />\n  {:else}\n    <ModuleView title={titleFor(view)} description={blurbFor(view)} />\n  {/if}\n</Shell>`}
			label="Copy view-wiring recipe"
			class="mt-3 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Read
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">$appState.view</code>
			as the single source of truth (not a parallel local variable), resolve
			commands through the exported
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">resolve</code>
			into state updates, and pass all four InfoNET callbacks — without
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">onback / onbacklist</code>,
			no back button renders, by design. Every nav item without its own
			screen falls back to a
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">ModuleView</code>
			titled from the item.
		</p>
	</section>

	<section id="intents" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Commands and intents for your product</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The command engine starts empty — no product's slash commands ship in
			the package. Register your surface alongside everything else, before
			first render:
		</p>
		<CodeBlock
			code={`import { registerIntents, registerGlobalCommands } from '@rashfordpee/youreka-sida';\n\nregisterIntents('my-product', {\n  viewOverride: 'schedule',\n  slashes: [{ token: 'schedule', label: 'Schedule and visits', menu: 'scheduling' }],\n  hashes: [{ token: 'visits', label: 'Visits', direct: 'Show upcoming visits' }],\n  menus: { scheduling: { title: 'Scheduling', items: [{ id: 'book', label: 'Book a visit', command: 'Book a visit' }] } }\n});\n\n// Exact free-text matches available in every product scope:\nregisterGlobalCommands({ 'book a visit': { kind: 'view', view: 'schedule' } });`}
			label="Copy intents registration"
			class="mt-3 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Unregistered products get the conversational fallback and empty
			autocomplete — never another product's menus. Loose "pending"-style
			matches fall back to your
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">viewOverride</code>
			(or
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">'home'</code>),
			so always set one.
		</p>
	</section>

	<section id="deployment" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Deployment model: internal vs external products</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The real model is one product per domain (e.g.
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">careflow.yrka.app</code>).
			A product that lives on its own domain is marked
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">external</code>
			with its deployed URL:
		</p>
		<CodeBlock
			code={`registerProduct(defineProduct({\n  id: 'my-product',\n  externalUrl: 'https://my-product.yrka.app',\n  /* ... */\n}));`}
			label="Copy external product marking"
			class="mt-3 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			An external product's switcher entry is a hyperlink to that URL, never
			an internal state change — and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">externalUrl</code>
			must be an absolute
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">https://</code>
			URL or validation rejects it. Products without the field are internal
			and switch SPA state. The switcher hides itself when one or fewer
			internal products are registered (a landing-only or externally-hosted
			app needs no switching machinery); override per mount with
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">{'<Shell switcher="always">'}</code>.
			The
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">?launch=</code>
			query is demo-only for multi-product hosting — a single-product
			deployment renders its one registered product with no launch param.
		</p>
		<h3 class="mb-1.5 mt-6 text-sm font-semibold text-ink">Environment variable setup</h3>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			In CI and on build servers, reference the token as an environment
			variable so it isn't committed:
		</p>
		<CodeBlock
			code={`//npm.pkg.github.com/:_authToken=\${GITHUB_TOKEN}`}
			label="Copy CI .npmrc registry config"
			class="mt-3 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Set <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">GITHUB_TOKEN</code>
			in your CI provider's environment settings (Vercel, GitHub Actions, etc.).
			To set it for a local terminal session:
		</p>
		<CodeBlock
			code={`export GITHUB_TOKEN=ghp_YOUR_TOKEN`}
			prefix="$"
			label="Copy token export command"
			class="mt-3 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			For a permanent local setup, add that line to your shell profile
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">~/.bashrc</code> or
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">~/.zshrc</code>).
			New terminals pick it up automatically. For CI, add
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">GITHUB_TOKEN</code>
			to the project's environment variables in the provider's dashboard — not in a shell.
		</p>
	</section>

	<section id="landing" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Landing for your product</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			On your domain the landing page <em>is</em> the site root —
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/</code>
			hero,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/about</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/faq</code>,
			top-level paths with no prefix and no slug. Set your content's base
			to
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">''</code>,
			point CTAs at the shell path
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/app</code>
			(the SIDA convention; a future auth integration overrides it only if
			it mandates a return path),
			and mount the shell there. The
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">?launch=&lt;slug&gt;</code>
			flow and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/landing/&lt;slug&gt;</code>
			routes are demo-only multi-product hosting. Unknown slugs throw a
			branded 404 everywhere — never a silent redirect. Same for admin:
			real deployments serve flat
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/admin</code>
			(resolving the deployment's single registered internal product;
			ambiguous registrations fail loudly), while the demo keeps
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/admin/&lt;slug&gt;</code>.
		</p>
		<CodeBlock
			code={`import { getLandingContent } from '@rashfordpee/youreka-sida';\nimport { resolveContentImages } from './resolveHeroImages';\n\n// HeroImage.src values are semantic keys, not URLs. Resolve them with YOUR\n// key→URL map (asset pipeline / CMS); unknown keys pass through, so raw\n// URLs work as an escape hatch.\nconst IMAGE_URLS: Record<string, string> = {\n  'acme-mobile-workspace-01': acmeMobile\n};\n\nexport const load = () => {\n  const content = getLandingContent('acme');\n  if (!content) throw error(404, 'No landing for product "acme"');\n  return { content: resolveContentImages(content, IMAGE_URLS) };\n};`}
			label="Copy landing load + resolver contract"
			class="mt-3 max-w-2xl"
		/>
	</section>

	<section id="cms" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Mount the CMS</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The InfoNET Content Editor ships in the package — mount it, don't rebuild
			it. Create
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/admin</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/admin/new</code> and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/admin/[id]</code>
			rendering
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">InfoNetAdminList</code>
			and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">InfoNetEditor</code>,
			wiring
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">onSave / onDelete / onCancel</code>
			(and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">onCreate / onEdit / onBack</code>)
			to your router. Bare
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/admin</code>
			resolves your single registered internal product — zero or ambiguous
			registrations throw. Entries persist to
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">localStorage</code>
			under a versioned key; swap the store layer when your backend lands.
		</p>
	</section>

	<section id="not-included" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">What the package doesn't include</h2>		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			First, the real sign-in and storage behind the Content Editor — the
			editor UI itself (`InfoNetEditor`, `InfoNetAdminList`) ships in the
			package and mounts at your own `/admin` routes (see Mount the CMS
			above), but the production auth and content backend behind it are
			your build, not something the package provides.
			Second, hero images and media files are yours to host and resolve; the
			landing content carries descriptions and alt text, and your app maps each
			image key to a real URL.
		</p>
	</section>
	{/if}
</div>
