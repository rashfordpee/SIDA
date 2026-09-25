<script lang="ts">
	import Button from '$lib/sida/components/Button.svelte';
	import CodeBlock from '../CodeBlock.svelte';
</script>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section class="mb-12 flex flex-col gap-3">
		<h1 class="text-3xl font-semibold tracking-tight text-ink">Shells</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			Every product runs inside the same
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>:
			the shared app frame with navigation, content area, and InfoNET feed. You
			don't build a new frame per product — you plug your product's content into
			this one. This page documents what exists: its regions, its props, and how
			views plug in. No new shell functionality is introduced here.
		</p>
		<div class="mt-2 flex flex-wrap items-center gap-2">
			<Button href="/docs" variant="secondary">Back to Overview</Button>
		</div>
	</section>

	<section id="shell" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">The Shell</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>
			takes a single
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">children</code>
			snippet — the current view — and places it in the frame. The shell itself is
			view-agnostic: it owns chrome, theme/product switching, and responsive
			behaviour, never page content. Light/dark theme and per-product accents apply
			through <em>scope classes</em> — small CSS classes like
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">theme-dark</code>
			that switch a whole set of design tokens at once. They live on the
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">html</code>
			element, so the entire page follows instantly.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-tertiary">
			How it works: the current view renders twice (desktop and mobile mains), with
			CSS ensuring only one is ever visible.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			One invariant: the package ships no products, so the registries start
			empty. Register at least one product (plus its pages and landing
			content) before mounting
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>
			— mounting it with an empty registry throws immediately instead of
			rendering an empty frame.
		</p>
	</section>

	<section id="regions" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Regions</h2>
		<div class="flex max-w-2xl flex-col gap-6">
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">Header — shared context bar</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					The top bar. It shows your product name, the product switcher, the
					light/dark toggle, and the profile entry. On mobile it also opens the
					navigation drawer and shows the active chat title. The switcher lists
					every registered product: internal ones switch SPA state, external
					ones (marked with
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">externalUrl</code>)
					link out to their domain — and hides itself when one or fewer
					internal products are registered. Override per mount with
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">{'<Shell switcher="always">'}</code>.
				</p>
			</div>
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">Left rail — product navigation</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Your product's navigation, hosting
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">ProductNavigation</code>.
					On desktop it is a rail you can expand (272px) or collapse (72px). On
					mobile the same navigation becomes a left-side drawer.
				</p>
			</div>
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">Centre mainframe</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					<strong class="font-semibold text-ink">Mainframe</strong> is SIDA's word for
					the centre content column — the layout priority. This is where your views
					render: command centre, workflows, InfoNET detail, profile, or a registered
					page via
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">PageRenderer</code>.
					Side panels yield to it, never the reverse.
				</p>
			</div>
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">Right InfoNET panel</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					A fixed 340px feed on desktop. It stays mounted while collapsing. This
					means the centre column grows smoothly instead of jumping. Reopen it from
					the draggable edge tabs. On mobile there is no side panel — InfoNET becomes
					a full page instead.
				</p>
			</div>
		</div>
	</section>

	<section id="responsive" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Responsive behaviour</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Below the
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">lg</code>
			breakpoint (1024px), the three columns become one: single column, drawer
			navigation, full-page InfoNET. Only positioning changes. Meaning and behavior
			stay identical at every size. Safe-area insets (notches, home indicators) are
			honored throughout.
		</p>
	</section>

	<section id="usage" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Usage</h2>
		<CodeBlock
			code={`import { Shell, Toast } from '@rashfordpee/youreka-sida';\n\n<Shell>\n  {#if view === 'home'}\n    <CommandCentre onresolve={resolve} />\n  {:else if def}\n    <PageRenderer page={def} />\n  {/if}\n</Shell>\n<Toast />`}
			label="Copy Shell usage snippet"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-tertiary">
			Styling is not optional: import
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@rashfordpee/youreka-sida/styles.css</code>
			after Tailwind v4 in your CSS, plus
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@fontsource-variable/ibm-plex-sans</code>
			at your app entry — otherwise components render unstyled. Tailwind only
			generates utilities it can see, so point it at the package as well:
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@source '../../node_modules/@rashfordpee/youreka-sida/dist';</code>
			Without that line, utilities used only inside library components — including
			every responsive variant, so the shell never reaches its desktop layout — are
			missing from your build.
		</p>
	</section>

	<section id="pieces" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Shell pieces</h2>
		<div class="flex max-w-2xl flex-col gap-6">
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">CommandCentre</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">Your product's home screen: a centred composer plus hot-action chips when idle, the active thread with a bottom dock once chatting.</p>
			</div>
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">InfonetPage</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">The full-page InfoNET: channel list and single-item detail. This is also what the desktop side panel becomes on mobile.</p>
			</div>
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">NotFound / PageError</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">The package-provided error surfaces: unknown slugs throw branded 404s through your root error boundary — never silent redirects.</p>
			</div>
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">ModuleView</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">The fallback page for a view with no content yet, with a route back to the command centre.</p>
			</div>
			<div>
				<h3 class="mb-1.5 text-sm font-semibold text-ink">ProfilePage</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">Profile and preferences tabs, including the theme and font-size controls.</p>
			</div>
		</div>
	</section>

	<section id="scope" class="scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">What’s exported, what’s not</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The shell state is exported singletons — one product per deployment,
			so shared library-owned state is correct and no per-app factory is
			needed:
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">appState</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">activeProduct</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">goToView</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">switchProduct</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">openWorkflow / closeWorkflow</code>,
			the InfoNET navigation functions
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">goToInfoNet</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">goToInfoNetDetail</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">backFromInfoNet</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">backFromInfoNetDetail</code>),
			and the command engine
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">resolve</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">suggestions</code>).
			Read
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">$appState.view</code>
			as the single source of truth for your mainframe branch — not a
			parallel local variable. Still deliberately internal: the chat stores
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">chats</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">conversation</code>,
			the InfoNET entry store) and shell chrome internals
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">InfoNETPanel</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">InfoNetEdgeTab</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">ChatTitleBar</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">ProductSwitcher</code> —
			mounted by
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>
			itself).
			Register new products with
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">defineProduct</code> /
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerProduct</code>.
		</p>
	</section>
</div>
