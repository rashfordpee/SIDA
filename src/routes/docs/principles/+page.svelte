<script lang="ts">
	import Button from '$lib/sida/components/Button.svelte';
	import TwoActionsPair from './examples/TwoActionsPair.svelte';
</script>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section class="mb-12 flex flex-col gap-3">
		<h1 class="text-3xl font-semibold tracking-tight text-ink">Design Principles</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			The rules SIDA actually follows when making decisions. Each one shows up in
			the shipped components — file references are included. This page describes
			consistent practice, not a wishlist.
		</p>
		<div class="mt-2 flex flex-wrap items-center gap-2">
			<Button href="/docs" variant="secondary">Back to Overview</Button>
		</div>
	</section>

	<section id="token-driven" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">1. Token-driven, never raw values</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Every style points at a named SIDA token: surfaces, text, status colors, the
			4px spacing grid, and the 4 / 8 / full corner-radius ladder. No made-up hex
			values. No off-grid spacing. Switching theme or product accent swaps the same
			tokens everywhere at once, through small scope classes on the root element.
			The tokens file states it outright:
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">tokens.css</code>
			is the single source of truth. Components read named values from it instead
			of scattering raw values through markup.
		</p>
	</section>

	<section id="progressive-disclosure" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">2. Progressive disclosure over dumping</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Show the essentials first. Advanced, raw, destructive, or rarely-used options
			live one step away — behind a disclosure, a picker, or a secondary screen.
			The InfoNET editor hides its markup reference inside a
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">details</code>
			disclosure. Authors pick actions from a picker instead of hand-writing markup.
			Destructive operations live behind overflow menus — never beside the primary
			call to action.
		</p>
	</section>

	<section id="two-actions" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">3. Two actions max per group</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Never put more than two action buttons together, side by side or stacked.
			Extra actions go into the library
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Menu</code>
			behind a 3-dot overflow button (Lab candidate
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">OVL-03</code>).
			The CMS list, the editor header, and both chat menus all follow this: two
			visible actions, everything else behind the overflow. Formatting toolbars and
			docs galleries are the only exemption.
		</p>
		<div class="mt-4 max-w-2xl">
			<TwoActionsPair />
		</div>
	</section>

	<section id="delete" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">4. Delete means confirm + disintegrate</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Every delete action opens a
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">ConfirmDialog</code>
			that makes you type the word
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">DELETE</code>.
			And where the deleted item animates out of a list that stays on screen, a
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">DisintegrationEffect</code>
			plays before the data is actually removed. Nothing destructive happens silently.
		</p>
	</section>

	<section id="one-shell" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">5. One shell, one product per deployment</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			There are no per-product shells. One composable
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>
			holds the navigation, the main content column, and InfoNET. A product
			configuration registers into the Shell. Each product lives at its own URL;
			the switcher links between them. A new product is configuration plus
			registration plus a deployment, not a new interface. See <a href="/docs/shells" class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent">Shells</a>.
		</p>
	</section>

	<section id="hybrid-law" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">6. Hybrid law: conversation understands, structure completes</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The Command Centre composer is the front door, not the room. Conversation
			figures out intent; structured workflows finish the job — with steps,
			back/continue, inline validation, an editable review, and confirmation before
			leaving. Intent matching itself stays deliberately simple and predefined.
		</p>
	</section>

	<section id="allowlist" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">7. Allowlist, don’t escape</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Where non-developers write content, the system allowlists instead of escaping.
			An allowlist names exactly what is permitted — everything else is denied by
			default. The InfoNET body parser pulls out a small explicit tag allowlist
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">ActionButton</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Callout</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Link</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Image</code>)
			before markdown runs, so everything else renders as inert text. Smuggling in
			an arbitrary component or script is impossible by construction.
		</p>
	</section>

	<section id="canonical-ids" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">8. Canonical ids over ad-hoc strings</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Navigation targets, page references, and icons resolve through registries
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerPage</code>
			/
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">pageRegistry</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">iconRegistry</code>).
			A rename or typo therefore breaks loudly at type- or runtime-check time,
			instead of silently rendering an empty page. Dangling references throw at startup.
		</p>
	</section>

	<section id="touch-first" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">9. Touch-first, hover is enhancement</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Mobile (≈360px) is where the design starts. Desktop behavior is added on top
			at larger breakpoints. Hover styles only apply where hover exists
			(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@media (hover: hover)</code>).
			Tooltips hide entirely on touch. Primary interactive targets are 44px. Never
			rely on hover alone for anything touch users need.
		</p>
	</section>

	<section id="declared" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">10. Stubs and origins are declared, never half-built</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Every component declares its origin —
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">origin: 'lab'</code>
			means it passed through the Component Lab's testing gallery;
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">origin: 'organic'</code>
			means it is a primitive from before the Lab existed. Intentional stubs (like
			the landing auth handoff) carry comments stating exactly what they are and
			what they must not become. Nothing enters production undeclared, and nothing
			looks finished while secretly incomplete.
		</p>
	</section>

	<section id="lucide-icons" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">11. Icons are Lucide, never glyphs</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Every icon in the interface is imported from @lucide/svelte. Never Unicode
			arrows (→ ⟶ ← ⟵), emoji, ASCII stand-ins (-> &lt;- =>), CSS pseudo-content
			(::before {'{ content: \'>\' }'}), or native browser markers like the &lt;details&gt;
			disclosure triangle. Glyphs render inconsistently across platforms, don't
			inherit color or theme, and can't be resized or styled to match the icon
			system. If a component needs an icon, it imports one — even when a glyph
			would be shorter to type.
		</p>
	</section>

	<section id="icon-text" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">12. Icon and text align by vertical center</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			When an icon sits next to text, their vertical centers align — not their
			baselines. Use flex alignment (display:flex; align-items:center) on the
			parent. Never vertical-align, never manual offsets, never baseline alignment.
			Applies to every icon+text pair: pills, buttons, nav items, list rows, stat rows.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Except next to paragraphs. Icon + single line → vertical center. Icon +
			multi-line paragraph → top-align with the first line. Correct for error
			messages, toasts, callouts. Checkbox or labeled control → aligns with the
			first line of its label. In a card header, checkbox, label text, and title
			share one vertical center.
		</p>
	</section>

	<section id="structure" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">13. Structure serves content, not the reverse</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			One heading per idea. If a section needs multiple subheadings to explain
			itself, it's probably two sections — or a list. Prefer bullets, steps, or
			cards over another heading level. A heading is a promise the content beneath
			it is a distinct topic; do not spend headings on restatements, examples, or
			"what you should know" preambles.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Rule of thumb: after the first heading, at least one paragraph of substance
			before any subheading appears. If a subheading would only contain one short
			paragraph, inline it under the parent instead. Never: heading → subheading →
			one sentence → subheading → one sentence.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Within a list, entries carry their explanation inline: '**Label** —
			explanation' on one line. Bold-label-then-paragraph is reserved for entries
			with multiple paragraphs of content. The bullet form is faster to read and
			keeps a list reading as one list, not N mini-headings.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Applies to: docs pages, component descriptions, empty states, error
			messages, help text, tooltips with multi-sentence content, marketing landing
			copy, CMS-authored content, spec template prose, README sections. Any surface
			a human reads in SIDA or in a product built on SIDA.
		</p>
	</section>

	<section id="containers" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">14. Related content lives in a container</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Content that belongs together sits inside a defined container — a card, a
			panel, a section wrapper with padding. Content that doesn't belong together
			sits in a different container, or in a different region of the page. Free-
			hanging text with no container is a signal that grouping was never decided.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Containers follow the spacing rules: padding from the 4px ladder, radius
			from the 4/8/full radius ladder, tokens only. Do not invent padding values
			or radii.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Spacing is not a minimum to squeeze under. When items feel too close, add
			space — 4px, 8px, 12px, the next step on the ladder — rather than accepting
			crowding. Whitespace is part of the design, not a waste of it. Prefer more
			space over more content density when the reader has to think.
		</p>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Never: a page of text with no visual grouping. Never: a paragraph floating
			between two unrelated sections. Never: content that would obviously belong
			in a card sitting loose on the canvas.
		</p>
	</section>

	<section id="caveats" class="scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Validation status</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			These patterns carry expert review only — no representative-user validation yet.
		</p>
	</section>
</div>
