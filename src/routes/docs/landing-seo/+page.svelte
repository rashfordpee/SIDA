<script lang="ts">
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
	import CodeBlock from '../CodeBlock.svelte';
</script>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section class="mb-12 flex flex-col gap-3">
		<BackNavigation parent="Overview" href="/docs" flush />
		<h1 class="text-3xl font-semibold tracking-tight text-ink">Landing deep linking &amp; SEO recipe</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			Give landing pages durable routes, per-page metadata, and a sitemap. Route links
			cover full pages; anchors cover sections within one page.
		</p>
	</section>

	<section id="deep-linking" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Deep linking: routes and anchors</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			About, Services, Help, and Terms are routes. A landing page resolves each page id
			at <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">/landing/&lt;product&gt;/&lt;page&gt;</code>.
			Anchors address sections inside the current page, such as <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">#hero</code>
			and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">#feature</code>.
		</p>
		<CodeBlock
			code={`const content = {
  product: 'acme',
  nav: {
    destinations: [
      { id: 'about', label: 'About' },     // /landing/acme/about
      { id: 'services', label: 'Services' }, // /landing/acme/services
      { id: 'help', label: 'Help' },         // /landing/acme/help
      { id: 'terms', label: 'Terms' }        // /landing/acme/terms
    ],
    // In-page section anchor
    extra: [{ label: 'Feature', href: '/landing/acme#feature' }]
  }
};`}
			label="Copy landing route and anchor links"
			class="mt-4 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">LandingNav</code>
			and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">PublicFooter</code>
			render every item as a real <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">&lt;a href&gt;</code>
			for both route paths and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">#anchors</code>.
		</p>
	</section>

	<section id="route-metadata" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Per-route metadata</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Each route provides its own title, description, and Open Graph tags with
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">svelte:head</code>.
		</p>
		<CodeBlock
			code={`<svelte:head>
  <title>About · Acme</title>
  <meta name="description" content="How Acme works." />
  <meta property="og:title" content="About · Acme" />
  <meta property="og:description" content="How Acme works." />
  <meta property="og:image" content="https://acme.example/og/about.png" />
</svelte:head>`}
			label="Copy route metadata snippet"
			class="mt-4 max-w-2xl"
		/>
	</section>

	<section id="sitemap" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Sitemap route</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Create <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">src/routes/sitemap.xml/+server.ts</code>
			in your app to list static routes. This is example code for the consumer app, not a
			route that ships with the package.
		</p>
		<CodeBlock
			code={`// src/routes/sitemap.xml/+server.ts — example only
import type { RequestHandler } from './$types';

const routes = ['/', '/about', '/services', '/help', '/terms'];

export const GET: RequestHandler = () => {
  const origin = 'https://acme.example';
  const urls = routes
    .map((path) => \`<url><loc>\${origin}\${path}</loc></url>\`)
    .join('');
  return new Response(
    \`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\${urls}</urlset>\`,
    { headers: { 'content-type': 'application/xml' } }
  );
};`}
			label="Copy sitemap route example"
			class="mt-4 max-w-2xl"
		/>
	</section>

	<section id="robots" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">robots.txt</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">static/robots.txt</code>
			exists and allows crawling everything:
		</p>
		<CodeBlock
			code={`User-agent: *
Disallow:`}
			label="Copy robots.txt contents"
			class="mt-4 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			If you add the sitemap route above, point crawlers to it with
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Sitemap: https://acme.example/sitemap.xml</code>.
		</p>
	</section>

	<section id="anchors" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Anchor ids</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Set an <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">id</code>
			on the section a nav or footer link targets. <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">LandingHero</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">LandingFeatureSplit</code>, and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">TrustStrip</code>
			accept an optional <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">id</code>.
		</p>
		<CodeBlock
			code={`<LandingHero {content} id="hero" />
<LandingFeatureSplit id="feature" title="Built for daily work">
  {#snippet media()}
    <img src="/media/feature.webp" alt="Acme feature view" />
  {/snippet}
</LandingFeatureSplit>

<a href="#feature">See the feature</a>`}
			label="Copy anchor id pattern"
			class="mt-4 max-w-2xl"
		/>
	</section>

	<section id="z-pattern" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Z-pattern page</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">LandingHero</code>
			defaults to copy on the left and media on the right. <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">LandingFeatureSplit</code>
			defaults to the inverted order for the next section.
		</p>
		<CodeBlock
			code={`<LandingShell {content}>
  <LandingHero {content} id="hero" />

  {#if content.trust?.items.length}
    <TrustStrip id="trust" product={content.name} items={content.trust.items} />
  {/if}

  <LandingFeatureSplit
    id="feature"
    eyebrow="Why Acme"
    title="One place for every task"
    body="Plan, track, and finish work without switching tools."
    bullets={['One shared workspace', 'Status you can trust']}
    action={{ label: 'Explore services', href: '/landing/acme/services' }}
  >
    {#snippet media()}
      <img src="/media/feature.webp" alt="Acme feature view" />
    {/snippet}
  </LandingFeatureSplit>
</LandingShell>`}
			label="Copy Z-pattern landing composition"
			class="mt-4 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Live demos:
			<a
				href="/landing/cliniqx"
				class="font-medium text-accent-text underline underline-offset-4 transition hover:text-accent"
			>
				See the Z-pattern at https://sida-three.vercel.app/landing/cliniqx
			</a>,
			<a
				href="/landing/unical"
				class="font-medium text-accent-text underline underline-offset-4 transition hover:text-accent"
			>
				UNICAL IDID media-left hero
			</a>, and
			<a
				href="/landing/1school"
				class="font-medium text-accent-text underline underline-offset-4 transition hover:text-accent"
			>
				1School YouTube hero
			</a>.
		</p>
	</section>

	<section id="media" class="scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Media slot examples</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">media</code>
			snippet on <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">MediaCopy</code>
			and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">LandingFeatureSplit</code>
			accepts images, video, or an embedded frame. <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">HeroMedia</code>
			also accepts a <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">children</code>
			snippet for arbitrary media.
		</p>

		<h3 class="mb-3 mt-6 text-sm font-semibold text-ink">Image</h3>
		<CodeBlock
			code={`{#snippet media()}
  <img
    src="/media/workspace.webp"
    alt="Acme workspace"
    class="w-full rounded-[var(--sida-radius-sm)]"
  />
{/snippet}`}
			label="Copy image media example"
			class="max-w-2xl"
		/>

		<h3 class="mb-3 mt-6 text-sm font-semibold text-ink">Video</h3>
		<CodeBlock
			code={`{#snippet media()}
  <video
    src="/media/demo.mp4"
    poster="/media/demo-poster.jpg"
    controls
    muted
    playsinline
    class="w-full rounded-[var(--sida-radius-sm)]"
  ></video>
{/snippet}`}
			label="Copy video media example"
			class="max-w-2xl"
		/>

		<h3 class="mb-3 mt-6 text-sm font-semibold text-ink">YouTube iframe</h3>
		<CodeBlock
			code={`{#snippet media()}
  <iframe
    src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
    title="Acme product tour"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
    class="aspect-video w-full rounded-[var(--sida-radius-sm)]"
  ></iframe>
{/snippet}`}
			label="Copy YouTube iframe media example"
			class="max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Live examples:
			<a
				href="/landing/cliniqx#feature"
				class="font-medium text-accent-text underline underline-offset-4 transition hover:text-accent"
			>
				video in media slot
			</a>
			and
			<a
				href="/landing/1school#hero"
				class="font-medium text-accent-text underline underline-offset-4 transition hover:text-accent"
			>
				YouTube embed
			</a>.
		</p>
	</section>
</div>
