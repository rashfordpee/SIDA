<script lang="ts">
	import { CircleCheck } from '@lucide/svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import CodeBlock from '../CodeBlock.svelte';

	const inlineCode =
		'rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs';
</script>

<svelte:head>
	<title>Getting started — SIDA</title>
	<meta
		name="description"
		content="Install SIDA into a Svelte 5 app with Tailwind CSS 4, optionally add SvelteKit for the kit entry, seed the theme, and render your first component."
	/>
</svelte:head>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section class="mb-12 flex flex-col gap-3">
		<h1 class="text-3xl font-semibold tracking-tight text-ink">Getting started</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			SIDA is a mobile-first coded UX design system for Svelte 5. This page takes
			a fresh app from install to a rendered component, then points you at the
			component catalog.
		</p>
		<div class="mt-2 flex flex-wrap items-center gap-2">
			<Button href="/docs/components">Browse components</Button>
			<Button href="/docs" variant="secondary">Back to Overview</Button>
		</div>
	</section>

	<section id="what-is-sida" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">What is SIDA</h2>
		<p class="mb-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			SIDA is a mobile-first coded UX design system for Svelte 5 and SvelteKit:
			semantic design tokens, accessible components, and one composable product
			shell shared by every YOUreka product. Products register into the same shell
			instead of building their own frame.
		</p>
		<ul class="flex max-w-2xl list-disc flex-col gap-2 pl-5">
			<li class="text-sm leading-relaxed text-ink-secondary">
				<strong class="font-semibold text-ink">Tokens</strong> — semantic CSS custom
				properties for surfaces, text, accent, status, radius, spacing, elevation
				and motion. Tailwind utilities map to them through the
				<code class={inlineCode}>@theme inline</code> bridge.
			</li>
			<li class="text-sm leading-relaxed text-ink-secondary">
				<strong class="font-semibold text-ink">Components</strong> — Svelte 5 runes
				components that style themselves with those tokens and ship accessibility
				behaviour with them.
			</li>
			<li class="text-sm leading-relaxed text-ink-secondary">
				<strong class="font-semibold text-ink">Shell and workflows</strong> — the
				shared app frame (header, navigation, command centre, InfoNET) plus
				reference workflows that compose components into complete screens.
			</li>
			<li class="text-sm leading-relaxed text-ink-secondary">
				<strong class="font-semibold text-ink">Theming</strong> — theme and font
				size are scope classes on
				<code class={inlineCode}>{'<html>'}</code>
				(<code class={inlineCode}>theme-light</code> /
				<code class={inlineCode}>theme-dark</code>,
				<code class={inlineCode}>font-size-*</code>).
				<code class={inlineCode}>sidaSettings</code> owns them and persists to
				<code class={inlineCode}>localStorage</code>. A product accent comes from
				<code class={inlineCode}>ProductConfig.accent</code> (applied at runtime by
				the shell) or a hand-authored
				<code class={inlineCode}>.sida-product-&lt;slug&gt;</code> CSS block carrying
				the same <code class={inlineCode}>--sida-product-*</code> custom properties.
				Keep scopes on <code class={inlineCode}>{'<html>'}</code> — inner wrappers
				carry no theme or product classes.
			</li>
		</ul>
	</section>

	<section id="requirements" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Requirements</h2>
		<p class="mb-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			SIDA needs Svelte 5 — runes mode is forced on. Check your app against this
			list before installing:
		</p>
		<div class="max-w-2xl rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
			<ul class="flex flex-col gap-3">
				<li class="flex items-start gap-2 text-sm leading-relaxed text-ink-secondary">
					<CircleCheck class="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
					<span>
						<strong class="font-semibold text-ink">Node.js ≥ 20.19</strong> — the package
						declares <code class={inlineCode}>engines.node &gt;= 20.19</code>; check with
						<code class={inlineCode}>node -v</code>.
					</span>
				</li>
				<li class="flex items-start gap-2 text-sm leading-relaxed text-ink-secondary">
					<CircleCheck class="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
					<span>
						<strong class="font-semibold text-ink">Svelte 5</strong> —
						<code class={inlineCode}>svelte ^5.56</code>; every component uses runes
						and snippets.
					</span>
				</li>
				<li class="flex items-start gap-2 text-sm leading-relaxed text-ink-secondary">
					<CircleCheck class="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
					<span>
						<strong class="font-semibold text-ink">SvelteKit 2.x (optional)</strong> —
						<code class={inlineCode}>@sveltejs/kit ^2.63</code> is required only for
						the <code class={inlineCode}>sida-design-system/kit</code> entry (shell,
						landing, pages, stores, config). The root
						<code class={inlineCode}>sida-design-system</code> entry is Svelte +
						Tailwind only and runs without SvelteKit. SvelteKit 3 is not supported
						yet; apply the downgrade below if your scaffold installed it.
					</span>
				</li>
				<li class="flex items-start gap-2 text-sm leading-relaxed text-ink-secondary">
					<CircleCheck class="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
					<span>
						<strong class="font-semibold text-ink">Tailwind CSS 4</strong> —
						<code class={inlineCode}>tailwindcss ^4</code> plus the
						<code class={inlineCode}>@tailwindcss/vite</code> plugin wired in
						<code class={inlineCode}>vite.config.ts</code> (see
						<a
							href="#installation"
							class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
						>Install</a>).
					</span>
				</li>
			</ul>
		</div>

		<div class="mt-4 flex max-w-2xl flex-col gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
			<p class="text-sm leading-relaxed text-ink-secondary">
				<strong class="font-semibold text-ink">Using SvelteKit 3?</strong> The root
				entry has no SvelteKit dependency. The optional
				<code class={inlineCode}>sida-design-system/kit</code> entry targets
				SvelteKit 2.x. If <code class={inlineCode}>sv create</code> installed 3.x,
				downgrade Kit and adapter-auto together before continuing:
			</p>
			<CodeBlock
				code={`npm install @sveltejs/kit@2 @sveltejs/adapter-auto@6 --save-exact`}
				prefix="$"
				label="Copy SvelteKit 2 pin command"
			/>
			<p class="text-sm leading-relaxed text-ink-secondary">
				Both packages are required in the same install — downgrading Kit alone
				leaves adapter-auto 8 stranded on Kit 3, and npm rejects the install.
				SIDA's Kit 3 support is in progress; this note will be removed when the
				migration ships.
			</p>
		</div>
	</section>

	<section id="installation" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Install</h2>
		<p class="mb-6 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			From an empty folder to a rendered component in five steps. Every command
			and file snippet is copy-paste ready.
		</p>

		<div class="flex flex-col gap-8">
			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">
					0. (Optional) Create a SvelteKit project
				</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					The root <code class={inlineCode}>sida-design-system</code> entry works in
					a bare Svelte + Vite app — skip this step there. Create a SvelteKit 2.x
					project when you want the <code class={inlineCode}>sida-design-system/kit</code>
					entry (shell, landing, pages, stores, config). Scaffold one with the
					official CLI and answer the prompts (SvelteKit, TypeScript, no extras
					needed):
				</p>
				<CodeBlock
					code={`npx sv create my-product\ncd my-product`}
					prefix="$"
					label="Copy project scaffold commands"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					If the scaffold installed SvelteKit 3.x, apply the downgrade in
					<a
						href="#requirements"
						class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>Requirements</a> before continuing.
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">1. Install SIDA</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					Both paths install the same public npm package — no token or registry
					configuration:
				</p>
				<ul class="flex max-w-2xl list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-ink-secondary">
					<li>
						<strong class="font-semibold text-ink">Root entry — Svelte + Tailwind only:</strong>
						import components, core utilities and prop types from
						<code class={inlineCode}>sida-design-system</code>. No SvelteKit app is required.
					</li>
					<li>
						<strong class="font-semibold text-ink">Kit entry — adds SvelteKit:</strong>
						import the shell, landing, pages, workflows, InfoNET, stores, config and
						<code class={inlineCode}>formatNaira</code> from
						<code class={inlineCode}>sida-design-system/kit</code>.
					</li>
				</ul>
				<CodeBlock
					code="npm install sida-design-system"
					prefix="$"
					label="Copy install command"
				/>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">
					2. Install Tailwind 4 and wire the Vite plugin
				</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					SIDA's stylesheet uses Tailwind v4 syntax
					(<code class={inlineCode}>@theme inline</code> and
					<code class={inlineCode}>@source</code>), so the Tailwind Vite plugin is
					required. Install Tailwind 4 and its Vite plugin as dev dependencies:
				</p>
				<CodeBlock
					code="npm install -D tailwindcss @tailwindcss/vite"
					prefix="$"
					label="Copy Tailwind install command"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					Then register the plugin in <code class={inlineCode}>vite.config.ts</code>
					— <code class={inlineCode}>tailwindcss()</code> before
					<code class={inlineCode}>sveltekit()</code>:
				</p>
				<CodeBlock
					code={`import tailwindcss from '@tailwindcss/vite';\nimport { sveltekit } from '@sveltejs/kit/vite';\nimport { defineConfig } from 'vite';\n\nexport default defineConfig({\n\tplugins: [tailwindcss(), sveltekit()]\n});`}
					label="Copy vite.config.ts snippet"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					For a bare Svelte + Vite app (no SvelteKit), use
					<code class={inlineCode}>svelte()</code> from
					<code class={inlineCode}>@sveltejs/vite-plugin-svelte</code> instead:
				</p>
				<CodeBlock
					code={`import tailwindcss from '@tailwindcss/vite';\nimport { svelte } from '@sveltejs/vite-plugin-svelte';\nimport { defineConfig } from 'vite';\n\nexport default defineConfig({\n\tplugins: [tailwindcss(), svelte()]\n});`}
					label="Copy bare Svelte vite.config.ts snippet"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					If your project already has a
					<code class={inlineCode}>vite.config.ts</code>, add the import and put
					<code class={inlineCode}>tailwindcss()</code> first in the existing
					<code class={inlineCode}>plugins</code> array.
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">3. Add the stylesheet imports</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					In <code class={inlineCode}>src/app.css</code>, import Tailwind first and
					SIDA second. That is the whole CSS setup — the SIDA import carries the
					tokens, the Tailwind bridge, the component base layer, the IBM Plex Sans
					Variable typeface, and the component scan:
				</p>
				<CodeBlock
					code={`@import 'tailwindcss';\n@import 'sida-design-system/styles.css';`}
					label="Copy stylesheet imports"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					Make sure <code class={inlineCode}>src/app.css</code> is imported once from
					your root layout — for example
					<code class={inlineCode}>import '../app.css';</code> in
					<code class={inlineCode}>src/routes/+layout.svelte</code>.
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">
					4. Seed the theme before first paint
				</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					SIDA persists theme, product, and font size, and the scopes must land on
					<code class={inlineCode}>{'<html>'}</code> before first paint —
					otherwise the app flashes the wrong theme on reload. Paste this script
					into the <code class={inlineCode}>{'<head>'}</code> of
					<code class={inlineCode}>src/app.html</code>, before
					<code class={inlineCode}>%sveltekit.head%</code>:
				</p>
				<CodeBlock
					code={`<script>\n\ttry {\n\t\tvar s = JSON.parse(localStorage.getItem('sida:settings') || '{}');\n\t\tvar root = document.documentElement;\n\t\troot.classList.add('theme-' + (s.theme || 'light'));\n\t\tif (s.product) root.classList.add('sida-product-' + s.product);\n\t\troot.classList.add('font-size-' + (s.fontSize || 'default'));\n\t\troot.classList.add('sida-preload');\n\t} catch (e) {\n\t\t/* storage unavailable — SSR defaults stand */\n\t}\n<\/script>`}
					label="Copy theme seeder script"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					The identical script ships in the package as
					<code class={inlineCode}>SIDA_THEME_INIT_SCRIPT</code> — render that
					constant if you generate
					<code class={inlineCode}>app.html</code> programmatically:
				</p>
				<CodeBlock
					code={`import { SIDA_THEME_INIT_SCRIPT } from 'sida-design-system';`}
					label="Copy SIDA_THEME_INIT_SCRIPT import"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					The <code class={inlineCode}>sida-preload</code> class disarms transitions
					until hydration. Release it once in your root layout so interactions
					animate normally:
				</p>
				<CodeBlock
					code={`import { onMount } from 'svelte';\n\nonMount(() => {\n\tdocument.documentElement.classList.remove('sida-preload');\n});`}
					label="Copy preload release snippet"
				/>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">5. Import and use a component</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					Start with the root entry in any Svelte 5 + Tailwind app:
				</p>
				<CodeBlock
					code={`import { Button, Progress, toasts } from 'sida-design-system';`}
					label="Copy root import snippet"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					In a SvelteKit app, add the kit entry for product-scoped pieces:
				</p>
				<CodeBlock
					code={`import { Shell, defineProduct, registerProduct, sidaSettings } from 'sida-design-system/kit';`}
					label="Copy kit import snippet"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					The root entry exports all components, core utilities
					(<code class={inlineCode}>toasts</code>,
					<code class={inlineCode}>middleTruncate</code>,
					<code class={inlineCode}>SIDA_THEME_INIT_SCRIPT</code>) and generic prop
					types. The kit entry exports the shell pieces
					(<code class={inlineCode}>Shell</code>,
					<code class={inlineCode}>Header</code>,
					<code class={inlineCode}>CommandCentre</code>…), workflows
					(<code class={inlineCode}>MakePayment</code>,
					<code class={inlineCode}>BookAppointment</code>), landing components,
					page rendering, stores (<code class={inlineCode}>sidaSettings</code>),
					config/registration and <code class={inlineCode}>formatNaira</code>. Each
					component page shows its own exact import line.
				</p>
				<CodeBlock
					code={`<script lang="ts">\n\timport { Button } from 'sida-design-system';\n<\/script>\n\n<Button>Save changes</Button>`}
					label="Copy component usage snippet"
				/>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					Styling is token-driven: style utilities point at SIDA design tokens —
					named values for colors, spacing and radii — so components follow the
					active theme and product accent automatically.
				</p>
			</div>
		</div>
	</section>

	<section id="related-packages" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Related packages</h2>
		<p class="mb-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			SIDA uses two ecosystem packages directly. Install the exact names below —
			the alternatives are older packages that duplicate them:
		</p>
		<div class="mb-4 max-w-2xl rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
			<ul class="flex flex-col gap-3">
				<li class="text-sm leading-relaxed text-ink-secondary">
					<strong class="font-semibold text-ink">@lucide/svelte</strong> — the Svelte 5
					icon package SIDA uses. Install
					<code class={inlineCode}>@lucide/svelte</code>, not
					<code class={inlineCode}>lucide-svelte</code>; installing both creates two
					icon libraries and duplicates the icons in your bundle.
				</li>
				<li class="text-sm leading-relaxed text-ink-secondary">
					<strong class="font-semibold text-ink">@fontsource-variable/ibm-plex-sans</strong>
					— the variable IBM Plex Sans font SIDA's stylesheet imports. Install
					<code class={inlineCode}>@fontsource-variable/ibm-plex-sans</code>, not the
					static <code class={inlineCode}>@fontsource/ibm-plex-sans</code>; the
					static package adds separate weight files and does not match the variable
					family.
				</li>
			</ul>
		</div>
		<CodeBlock
			code="npm install @lucide/svelte @fontsource-variable/ibm-plex-sans"
			prefix="$"
			label="Copy related package install command"
		/>
	</section>

	<section id="pitfalls" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Common pitfalls</h2>
		<div class="flex max-w-2xl flex-col gap-4">
			<div class="flex flex-col gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<h3 class="text-sm font-semibold text-ink">Missing Tailwind Vite plugin</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					If <code class={inlineCode}>@tailwindcss/vite</code> is not installed or
					<code class={inlineCode}>tailwindcss()</code> is missing from
					<code class={inlineCode}>vite.config.ts</code>, Vite reports errors on
					SIDA's <code class={inlineCode}>@theme inline</code> and
					<code class={inlineCode}>@source</code> rules, and components render
					unstyled. Install the plugin and put
					<code class={inlineCode}>tailwindcss()</code> before
					<code class={inlineCode}>sveltekit()</code>.
				</p>
			</div>

			<div class="flex flex-col gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<h3 class="text-sm font-semibold text-ink">Duplicate Lucide package</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Having both <code class={inlineCode}>@lucide/svelte</code> and
					<code class={inlineCode}>lucide-svelte</code> in your dependency tree
					duplicates the icon library and can load two icon component types. Remove
					the old package with
					<code class={inlineCode}>npm uninstall lucide-svelte</code> and import
					icons from <code class={inlineCode}>@lucide/svelte</code>.
				</p>
			</div>

			<div class="flex flex-col gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<h3 class="text-sm font-semibold text-ink">
					Stale sidaSettings flash in development
				</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					<code class={inlineCode}>sidaSettings</code> persists theme, product, and
					font size in <code class={inlineCode}>localStorage</code> under
					<code class={inlineCode}>sida:settings</code>. In development, a stale
					entry from an earlier run — or a product that is no longer registered — can
					make the app flash or start in the wrong scope. Clear it and reload from
					the browser console:
				</p>
				<CodeBlock
					code={`localStorage.removeItem('sida:settings');\nlocation.reload();`}
					label="Copy localStorage reset snippet"
				/>
			</div>
		</div>
	</section>

	<section id="next-steps" class="scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Next steps</h2>
		<p class="mb-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Browse the component catalog — every production component shows its import,
			props, guidelines, and a live example.
		</p>
		<div class="mb-4 flex flex-wrap items-center gap-2">
			<Button href="/docs/components">Browse components</Button>
			<Button href="/docs/shells" variant="secondary">See the Shell</Button>
		</div>
		<p class="mb-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			To go further, read
			<a
				href="/docs/principles"
				class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>Design Principles</a>
			for the rules every component follows, or
			<a
				href="/docs/building-with-ai"
				class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>Building with AI</a>
			to add a product to the shell.
		</p>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-tertiary">
			The deployed demo runs the documented patterns end to end — when docs and demo
			disagree, the docs are wrong. <span class="font-semibold">Demo URL — to be supplied</span>.
		</p>
	</section>
</div>
