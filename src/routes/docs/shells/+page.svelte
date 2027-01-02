<script lang="ts">
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
	import Card from '$lib/sida/components/Card.svelte';
	import CodeBlock from '../CodeBlock.svelte';
	import unicalHero from '$assets/screenshots_for_docs/unical-idid-hero.png';
	import cliniqxFeatureVideo from '$assets/screenshots_for_docs/cliniqx-feature-video.png';
	import oneSchoolYoutube from '$assets/screenshots_for_docs/1school-youtube-hero.png';
	import payiqueDefaultHero from '$assets/screenshots_for_docs/payique-default-hero.png';

	interface PropRow {
		name: string;
		type: string;
		default: string;
		required?: boolean;
		description: string;
	}

	interface PropComponent {
		name: string;
		rows: PropRow[];
	}

	interface PropGroup {
		id: string;
		title: string;
		components: PropComponent[];
	}

	const propGroups: PropGroup[] = [
		{
			id: 'frame',
			title: 'Frame',
			components: [
				{
					name: 'LandingShell',
					rows: [
						{
							name: 'content',
							type: 'LandingContent',
							default: '—',
							required: true,
							description: 'Landing content driving nav, footer, auth notice, and optional logo image.'
						},
						{
							name: 'children',
							type: 'Snippet',
							default: '—',
							required: true,
							description: 'Main page content snippet rendered inside the shell.'
						}
					]
				},
				{
					name: 'SupportFab',
					rows: [
						{
							name: 'name',
							type: 'string',
							default: "'the product'",
							description: 'Product name shown in the support panel copy.'
						}
					]
				},
				{
					name: 'AuthRedirectModal',
					rows: [
						{
							name: 'content',
							type: 'LandingContent',
							default: '—',
							required: true,
							description: 'Landing content used for the auth notice and FAQ link.'
						}
					]
				}
			]
		},
		{
			id: 'hero',
			title: 'Hero',
			components: [
				{
					name: 'LandingHero',
					rows: [
						{
							name: 'content',
							type: 'LandingContent',
							default: '—',
							required: true,
							description: 'Landing content whose hero fields and media render.'
						},
						{
							name: 'mediaPosition',
							type: "'left' | 'right'",
							default: "'right'",
							description: 'Desktop side for the hero media.'
						},
						{
							name: 'mobileLayout',
							type: "'stacked' | 'full-bleed'",
							default: "'stacked'",
							description: 'Mobile layout for image heroes: stacked or full-bleed media behind copy.'
						},
						{
							name: 'id',
							type: 'string',
							default: "'top'",
							description: 'Anchor id on the hero section.'
						}
					]
				},
				{
					name: 'HeroCarousel',
					rows: [
						{
							name: 'media',
							type: 'HeroMedia',
							default: '—',
							required: true,
							description: 'Hero media data supplying the carousel slides and aspect.'
						},
						{
							name: 'mobileMediaPosition',
							type: 'MobileMediaPosition',
							default: "'after-copy'",
							description: 'Mobile position of media relative to copy.'
						},
						{
							name: 'copyPosition',
							type: 'CopyPosition',
							default: "'center'",
							description: 'Vertical anchor of the copy column on desktop.'
						},
						{
							name: 'mediaPosition',
							type: "'left' | 'right'",
							default: "'right'",
							description: 'Desktop side for the carousel media.'
						}
					]
				},
				{
					name: 'HeroMedia',
					rows: [
						{
							name: 'media',
							type: 'HeroMedia',
							default: '—',
							description: 'Structured image or video media to render.'
						},
						{
							name: 'children',
							type: 'Snippet',
							default: '—',
							description: 'Arbitrary media snippet (video, iframe, image) overriding structured media.'
						}
					]
				},
				{
					name: 'HeroCopyRegion',
					rows: [
						{
							name: 'heading',
							type: 'string',
							default: '—',
							required: true,
							description: 'Hero heading.'
						},
						{
							name: 'description',
							type: 'string',
							default: '—',
							required: true,
							description: 'Supporting hero paragraph.'
						},
						{
							name: 'primaryCta',
							type: 'LandingCTA',
							default: '—',
							description: 'Optional primary CTA button.'
						},
						{
							name: 'secondaryCta',
							type: 'LandingCTA',
							default: '—',
							description: 'Optional secondary CTA button.'
						}
					]
				}
			]
		},
		{
			id: 'sections',
			title: 'Sections',
			components: [
				{
					name: 'LandingFeatureSplit',
					rows: [
						{
							name: 'eyebrow',
							type: 'string',
							default: "''",
							description: 'Small label above the title.'
						},
						{
							name: 'title',
							type: 'string',
							default: '—',
							required: true,
							description: 'Section heading.'
						},
						{
							name: 'body',
							type: 'string',
							default: "''",
							description: 'Supporting paragraph.'
						},
						{
							name: 'bullets',
							type: 'string[]',
							default: '[]',
							description: 'Proof points rendered as a check list.'
						},
						{
							name: 'action',
							type: '{ label: string; href: string }',
							default: '—',
							description: 'Optional single action button.'
						},
						{
							name: 'mediaPosition',
							type: "'left' | 'right'",
							default: "'left'",
							description: 'Desktop side for the media.'
						},
						{
							name: 'id',
							type: 'string',
							default: '—',
							description: 'Anchor id on the root section.'
						},
						{
							name: 'class',
							type: 'string',
							default: "''",
							description: 'Extra classes on the root section.'
						},
						{
							name: 'media',
							type: 'Snippet',
							default: '—',
							description: 'Arbitrary media snippet (image, video, iframe).'
						}
					]
				},
				{
					name: 'MediaCopy',
					rows: [
						{
							name: 'mediaPosition',
							type: "'left' | 'right'",
							default: "'right'",
							description: 'Desktop side for the media.'
						},
						{
							name: 'mobileLayout',
							type: "'stacked' | 'full-bleed'",
							default: "'stacked'",
							description: 'Mobile layout: stacked or full-bleed media behind copy.'
						},
						{
							name: 'id',
							type: 'string',
							default: '—',
							description: 'Anchor id on the root section.'
						},
						{
							name: 'class',
							type: 'string',
							default: "''",
							description: 'Extra classes on the root section.'
						},
						{
							name: 'media',
							type: 'Snippet',
							default: '—',
							description: 'Arbitrary media snippet (image, video, iframe).'
						},
						{
							name: 'copy',
							type: 'Snippet',
							default: '—',
							description: 'Copy content snippet paired with the media.'
						}
					]
				},
				{
					name: 'TrustStrip',
					rows: [
						{
							name: 'items',
							type: 'TrustItem[]',
							default: '—',
							required: true,
							description: 'Proof metrics rendered in the strip.'
						},
						{
							name: 'product',
							type: 'string',
							default: "''",
							description: 'Product name for the group accessible label.'
						},
						{
							name: 'id',
							type: 'string',
							default: '—',
							description: 'Anchor id on the root section.'
						},
						{
							name: 'class',
							type: 'string',
							default: "''",
							description: 'Extra classes on the root section.'
						}
					]
				}
			]
		},
		{
			id: 'nav-footer',
			title: 'Nav & Footer',
			components: [
				{
					name: 'LandingNav',
					rows: [
						{
							name: 'content',
							type: 'LandingContent',
							default: '—',
							required: true,
							description: 'Landing content supplying brand, nav links, CTAs, and optional logo image.'
						},
						{
							name: 'onmenu',
							type: '() => void',
							default: '—',
							description: 'Callback fired when the mobile menu trigger is pressed.'
						}
					]
				},
				{
					name: 'LandingMobileNav',
					rows: [
						{
							name: 'content',
							type: 'LandingContent',
							default: '—',
							required: true,
							description: 'Landing content supplying brand, nav links, CTAs, and optional logo image.'
						},
						{
							name: 'open',
							type: 'boolean',
							default: '—',
							required: true,
							description: 'Drawer open state; bindable.'
						}
					]
				},
				{
					name: 'PublicFooter',
					rows: [
						{
							name: 'content',
							type: 'LandingContent',
							default: '—',
							required: true,
							description: 'Landing content supplying brand and footer links.'
						}
					]
				}
			]
		},
		{
			id: 'content',
			title: 'Content',
			components: [
				{
					name: 'PublicPage',
					rows: [
						{
							name: 'page',
							type: 'NavDestination',
							default: '—',
							required: true,
							description: 'Page destination rendered with its body and sections or tabs.'
						}
					]
				},
				{
					name: 'PublicWorkspace',
					rows: [
						{
							name: 'title',
							type: 'string',
							default: '—',
							required: true,
							description: 'Page title.'
						},
						{
							name: 'description',
							type: 'string',
							default: "''",
							description: 'Optional intro paragraph.'
						},
						{
							name: 'children',
							type: 'Snippet',
							default: '—',
							required: true,
							description: 'Workspace body content snippet.'
						}
					]
				}
			]
		}
	];

	const dashboardPropGroups: PropGroup[] = [
		{
			id: 'dashboard',
			title: 'Dashboard shell',
			components: [
				{
					name: 'AppShell',
					rows: [
						{ name: 'children', type: 'Snippet', default: '—', required: true, description: 'Main page content rendered inside the scrolling shell main.' },
						{ name: 'header', type: 'Snippet', default: '—', description: 'Top bar content (usually AppHeader).' },
						{ name: 'nav', type: 'Snippet', default: '—', description: 'Navigation rendered in the desktop rail and mobile Drawer.' },
						{ name: 'navFooter', type: 'Snippet', default: '—', description: 'Custom footer pinned at the bottom of the sidebar and mobile Drawer; overrides the auto profile row.' },
						{ name: 'aside', type: 'Snippet', default: '—', description: 'Right-hand pane content on desktop (xl+) and right-side mobile Drawer below xl.' },
						{ name: 'asideTitle', type: 'string', default: "'Panel'", description: 'Title for the mobile aside Drawer.' },
						{ name: 'asideOpen', type: 'boolean', default: 'true', description: 'Whether the desktop right pane is open; persisted as sida:shell:asideOpen.' },
						{ name: 'navCollapsed', type: 'boolean', default: 'false', description: 'Whether the desktop nav is collapsed to an icon rail; wired to the sidebar footer toggle and persisted as sida:shell:navCollapsed.' },
						{ name: 'user', type: '{ name: string; avatar?: string | null }', default: '—', description: 'Signed-in user; rendered once in the location chosen by profileSlot.' },
						{ name: 'profileSlot', type: "'header' | 'navFooter'", default: "'navFooter'", description: 'Where the AppShell user profile renders (default navFooter; header moves it to AppHeader).' },
						{ name: 'navTitle', type: 'string', default: "'Navigation'", description: 'Mobile drawer title.' },
						{ name: 'class', type: 'string', default: "''", description: 'Extra classes on the root element.' }
					]
				},
				{
					name: 'AppHeader',
					rows: [
						{ name: 'title', type: 'string', default: "''", description: 'Visible app title when no brand snippet is supplied.' },
						{ name: 'brand', type: 'Snippet', default: '—', description: 'Custom leading brand node; overrides title.' },
						{ name: 'user', type: '{ name: string; avatar?: string | null }', default: '—', description: 'Standalone signed-in user; when AppShell provides a context user, profileSlot governs display and this prop is ignored.' },
						{ name: 'actions', type: 'Snippet', default: '—', description: 'Trailing actions rendered before the user block.' },
						{ name: 'onmenu', type: '() => void', default: '—', description: 'Mobile nav toggle override; defaults to the AppShell drawer.' },
						{ name: 'asideIcon', type: 'IconComponent', default: 'Bell', description: 'Closed-state aside icon (default Bell); desktop swaps to PanelRight when open, while mobile keeps this icon because the Drawer covers the toggle.' },
						{ name: 'class', type: 'string', default: "''", description: 'Extra classes on the header element.' }
					]
				},
				{
					name: 'SideNav',
					rows: [
						{ name: 'items', type: 'SideNavItem[]', default: '—', required: true, description: 'Rows shaped { href, label, icon?, badge?, tooltip?, children? } (Lucide IconComponent for icon; tooltip overrides the collapsed-rail label).' },
						{ name: 'active', type: 'string', default: '—', description: 'Active href override; defaults to the current SvelteKit pathname.' },
						{ name: 'collapsed', type: 'boolean', default: 'false', description: 'Render icon-only rows for a narrow rail.' },
						{ name: 'label', type: 'string', default: "'Main navigation'", description: 'Accessible label for the nav landmark.' },
						{ name: 'onNavigate', type: '() => void', default: '—', description: 'Called after a leaf row is selected.' },
						{ name: 'class', type: 'string', default: "''", description: 'Extra classes on the nav element.' }
					]
				},
				{
					name: 'PageHeader',
					rows: [
						{ name: 'title', type: 'string', default: '—', required: true, description: 'Page heading.' },
						{ name: 'description', type: 'string', default: "''", description: 'Supporting copy under the title.' },
						{ name: 'actions', type: 'Snippet', default: '—', description: 'Actions aligned right on wide screens and stacked on narrow screens.' },
						{ name: 'class', type: 'string', default: "''", description: 'Extra classes on the heading block.' }
					]
				}
			]
		}
	];

	interface CapabilityCard {
		eyebrow: string;
		title: string;
		description: string;
		href: string;
		linkLabel: string;
		image?: string;
		alt?: string;
	}

	const capabilities: CapabilityCard[] = [
		{
			eyebrow: 'Hero',
			title: 'Hero media left',
			description: 'Landing hero with the media column on the left and copy on the right.',
			href: '/landing/unical',
			linkLabel: 'Open UNICAL IDID',
			image: unicalHero,
			alt: 'UNICAL IDID hero with media on the left and copy on the right'
		},
		{
			eyebrow: 'Mobile',
			title: 'Mobile hero behavior',
			description:
				'Full-bleed mobile hero is opt-in via mobileLayout="full-bleed" on LandingHero or MediaCopy; the default is stacked copy and media. ClinIQx demonstrates the opt-in treatment.',
			href: '/landing/cliniqx',
			linkLabel: 'Open ClinIQx (mobile viewport)'
		},
		{
			eyebrow: 'Hero',
			title: 'Default hero layout',
			description:
				'Standard landing hero with copy on the left, media on the right, and carousel progress bars over the media.',
			href: '/landing/payique',
			linkLabel: 'Open PayIQue',
			image: payiqueDefaultHero,
			alt: 'PayIQue hero with copy on the left, media on the right, and carousel progress bars'
		},
		{
			eyebrow: 'Media',
			title: 'Video in media slot',
			description: 'A native HTML video inside a media snippet, with poster image and controls.',
			href: '/landing/cliniqx#feature',
			linkLabel: 'Open ClinIQx feature',
			image: cliniqxFeatureVideo,
			alt: 'ClinIQx feature split with a native video in the media slot and copy on the right'
		},
		{
			eyebrow: 'Media',
			title: 'YouTube embed',
			description: 'A YouTube iframe slide in the LandingHero carousel.',
			href: '/landing/1school#hero',
			linkLabel: 'Open 1School hero',
			image: oneSchoolYoutube,
			alt: '1School hero with a YouTube embed in the carousel'
		},
		{
			eyebrow: 'Sections',
			title: 'Inverted feature split',
			description: 'LandingFeatureSplit with media left and copy right, the inversion of the hero.',
			href: '/landing/cliniqx#feature',
			linkLabel: 'Open ClinIQx feature',
			image: cliniqxFeatureVideo,
			alt: 'ClinIQx feature split with media on the left and copy on the right'
		},
		{
			eyebrow: 'Anchors',
			title: 'Deep-link anchors',
			description: 'Section ids for hero, trust, and feature, with a nav anchor to #feature.',
			href: '/landing/cliniqx#feature',
			linkLabel: 'Open ClinIQx feature',
			image: cliniqxFeatureVideo,
			alt: 'ClinIQx feature section targeted by the #feature deep-link anchor'
		},
		{
			eyebrow: 'Hero',
			title: 'Carousel hero',
			description:
				'LandingHero carousel with per-slide copy and media: autoplay runs on all devices except prefers-reduced-motion, hover pauses on desktop, touch supports hold-to-pause and tap-toggle, the pause/play control is available wherever autoplay runs, playback pauses while a video or iframe slide is active, and tapping a progress bar jumps to that slide while drag/swipe and keyboard navigation still work.',
			href: '/landing/unical',
			linkLabel: 'Open UNICAL IDID',
			image: unicalHero,
			alt: 'UNICAL IDID hero carousel with progress bars and copy on the right'
		},
		{
			eyebrow: 'Shell',
			title: 'Props-driven dashboard shell',
			description:
				'AppShell + AppHeader + SideNav + PageHeader over ordinary SvelteKit routes, without product registration.',
			href: '/',
			linkLabel: 'Open dashboard shell demo'
		},
		{
			eyebrow: 'Docs',
			title: 'Per-route SEO meta',
			description:
				'Per-route svelte:head title, description, and Open Graph tags recipe. Not screenshot-able.',
			href: '/docs/landing-seo#route-metadata',
			linkLabel: 'Open SEO recipe'
		}
	];
</script>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section class="mb-12 flex flex-col gap-3">
		<BackNavigation parent="Overview" href="/docs" flush />
		<h1 class="text-3xl font-semibold tracking-tight text-ink">Shells</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			The Shell contract from <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-design-system/kit</code>:
			the app frame export, its props, and the registration it expects. Props for the
			Shell contract and every exported landing component are listed below.
		</p>
	</section>

	<section id="dashboard-shell" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Dashboard shell (props-driven)</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Compose the app chrome directly with snippets and a nav items array. Pages stay ordinary
			SvelteKit routes; no product registry or page registry is required.
		</p>
		<CodeBlock
			code={`<script lang="ts">\n  import { AppShell, AppHeader, SideNav, PageHeader } from 'sida-design-system/kit';\n  import { LayoutDashboard, FolderKanban } from '@lucide/svelte';\n\n  const items = [\n    { href: '/', label: 'Overview', icon: LayoutDashboard },\n    { href: '/projects', label: 'Projects', icon: FolderKanban, badge: '2' }\n  ];\n<\/script>\n\n<AppShell user={{ name: 'Ada Lovelace' }}>\n  {#snippet header()}\n    <AppHeader title="My app" />\n  {/snippet}\n  {#snippet nav()}\n    <SideNav {items} />\n  {/snippet}\n  {#snippet aside()}\n    <aside class="p-4">Product notifications and context</aside>\n  {/snippet}\n\n  <div class="p-6">\n    <PageHeader title="Overview" description="A page header block." />\n    <!-- page content -->\n  </div>\n</AppShell>`}
			label="Copy dashboard shell composition"
			class="mt-4 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			AppShell automatically renders the desktop nav-collapse toggle at the bottom of the nav rail
			(lg+) and AppHeader renders the aside toggle when the aside region exists; no wiring is
			required. The aside toggle stays visible on mobile: below xl it opens the right-side aside
			Drawer and keeps asideIcon (Bell by default) because the Drawer covers the toggle; at xl+ it
			opens and closes the desktop aside pane, swapping from asideIcon closed to PanelRight open.
			Nav and desktop aside state persists under
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida:shell:navCollapsed</code>
			and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida:shell:asideOpen</code>.
			The shell context exposes <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">asideDrawerOpen</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">openAsideDrawer()</code>, and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">closeAsideDrawer()</code>
			for the mobile aside Drawer, separate from desktop <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">asideOpen</code>.
			When the desktop rail is collapsed, SideNav automatically shows each item's label (or
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">item.tooltip</code>)
			in a catalog Tooltip on hover and focus; no extra wiring is required.
		</p>
		<h3 class="mb-3 mt-8 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">AppShell regions</h3>
		<div class="overflow-x-auto rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel">
			<table class="w-full min-w-[40rem] border-collapse text-left text-sm">
				<thead>
					<tr class="border-b border-line-subtle">
						<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Region</th>
						<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Slot</th>
						<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Behaviour</th>
					</tr>
				</thead>
				<tbody>
					<tr class="border-b border-line-subtle align-top"><td class="px-4 py-2.5 font-medium text-ink">Skip link</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">built-in</td><td class="px-4 py-2.5 text-xs text-ink-secondary">First element; href #main, visible on keyboard focus; main has id="main" tabindex="-1".</td></tr>
					<tr class="border-b border-line-subtle align-top"><td class="px-4 py-2.5 font-medium text-ink">Header</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">header</td><td class="px-4 py-2.5 text-xs text-ink-secondary">Top bar; usually AppHeader (title/brand, actions, aside toggle, mobile menu).</td></tr>
					<tr class="border-b border-line-subtle align-top"><td class="px-4 py-2.5 font-medium text-ink">Navigation</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">nav</td><td class="px-4 py-2.5 text-xs text-ink-secondary">Desktop rail (272px expanded, 72px collapsible icon rail with automatic item label tooltips) and mobile Drawer below lg.</td></tr>
					<tr class="border-b border-line-subtle align-top"><td class="px-4 py-2.5 font-medium text-ink">Rail toggle</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">built-in (desktop)</td><td class="px-4 py-2.5 text-xs text-ink-secondary">Bottom of the desktop nav rail; full-width PanelLeftClose + Collapse when expanded, centered icon-only PanelLeftOpen with Tooltip when collapsed. Toggles navCollapsed.</td></tr>
					<tr class="border-b border-line-subtle align-top"><td class="px-4 py-2.5 font-medium text-ink">Nav footer</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">navFooter</td><td class="px-4 py-2.5 text-xs text-ink-secondary">Pinned sidebar footer below the rail toggle and Drawer footer. Custom snippet overrides the auto profile row.</td></tr>
					<tr class="border-b border-line-subtle align-top"><td class="px-4 py-2.5 font-medium text-ink">Main</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">children</td><td class="px-4 py-2.5 text-xs text-ink-secondary">Independently scrolling main content; id="main".</td></tr>
					<tr class="border-b border-line-subtle align-top"><td class="px-4 py-2.5 font-medium text-ink">Right pane</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">aside</td><td class="px-4 py-2.5 text-xs text-ink-secondary">Desktop xl+ panel collapsible to width 0 via asideOpen; below xl, right-side Drawer titled by asideTitle, opened from the AppHeader aside toggle and closed on route change.</td></tr>
					<tr class="border-b border-line-subtle align-top"><td class="px-4 py-2.5 font-medium text-ink">Mobile drawer</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">nav + navFooter</td><td class="px-4 py-2.5 text-xs text-ink-secondary">Below lg; opened from AppHeader menu; auto-closes on route change; pinned footer shows profile row by default.</td></tr>
					<tr class="align-top"><td class="px-4 py-2.5 font-medium text-ink">Profile</td><td class="px-4 py-2.5 font-mono text-xs text-ink-secondary">profileSlot</td><td class="px-4 py-2.5 text-xs text-ink-secondary">Default 'navFooter' renders Avatar + name in the fixed footer; 'header' moves it to AppHeader. Custom navFooter wins over the auto row.</td></tr>
				</tbody>
			</table>
		</div>
		<p class="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Pass <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">user</code>
			to AppShell for the default nav-footer profile; set
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">profileSlot="header"</code>
			to move the same profile to AppHeader. AppShell renders it in exactly one location.
			InfoNET is product content passed through the
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">aside</code>
			snippet, not a shell feature.
		</p>
		<p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			For a brand slot example, pass a
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">brand</code>
			snippet to AppHeader; when omitted, its
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">title</code>
			fallback renders. Profile and collapse behaviour need no manual toggle wiring.
		</p>
		<div class="mt-8">
			{#each dashboardPropGroups as group (group.id)}
				<div class="mt-8">
					<h3 class="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">{group.title}</h3>
					<div class="flex flex-col gap-6">
						{#each group.components as component (component.name)}
							<div>
								<h4 class="mb-2 font-mono text-sm font-semibold text-ink">{component.name}</h4>
								<div class="overflow-x-auto rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel">
									<table class="w-full min-w-[40rem] border-collapse text-left text-sm">
										<thead>
											<tr class="border-b border-line-subtle">
												<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Name</th>
												<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Type</th>
												<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Default</th>
												<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Description</th>
											</tr>
										</thead>
										<tbody>
											{#each component.rows as row (row.name)}
												<tr class="border-b border-line-subtle align-top last:border-b-0">
													<td class="px-4 py-2.5 align-top">
														<span class="font-mono text-xs font-medium text-ink">{row.name}</span>
														{#if row.required}<span class="ml-1.5 text-[11px] font-medium text-accent-text">required</span>{/if}
													</td>
													<td class="px-4 py-2.5 align-top font-mono text-xs text-ink-secondary">{row.type}</td>
													<td class="px-4 py-2.5 align-top font-mono text-xs text-ink-secondary">{row.default}</td>
													<td class="px-4 py-2.5 align-top text-xs leading-relaxed text-ink-secondary">{row.description}</td>
												</tr>
											{/each}
										</tbody>
									</table>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section id="shell" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">The Shell export</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>
			takes a required <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">children</code>
			snippet and an optional <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">switcher</code>
			mode (<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">'auto' | 'always' | 'never'</code>).
			It owns the kit’s app chrome and responsive layout; the current view is
			passed through the children snippet. Theme and product accent scopes live
			on <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">&lt;html&gt;</code>
			as <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">theme-*</code>
			and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-product-*</code>
			classes.
		</p>
		<p class="mt-3 max-w-2xl text-sm font-medium text-warning">
			Deprecated — use AppShell/SideNav; will be removed in a future release.
		</p>
	</section>

	<section id="prerequisites" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Prerequisites</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The package ships no product data: the registry starts empty. Register at
			least one product with <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">defineProduct</code>
			+ <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerProduct</code>
			from the kit entry before mounting
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>;
			mounting it with an empty registry throws immediately instead of rendering
			an empty frame.
		</p>
		<CodeBlock
			code={`import { defineProduct, registerProduct } from 'sida-design-system/kit';\n\nregisterProduct(defineProduct({ id: 'my-product', name: 'My Product' /* ... */ }));`}
			label="Copy product registration prerequisite"
			class="mt-4 max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm font-medium text-warning">
			registerProduct is deprecated — use AppShell/SideNav; will be removed in a future release.
		</p>
	</section>

	<section id="usage" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Usage</h2>
		<CodeBlock
			code={`import { Toast } from 'sida-design-system';\nimport { Shell, CommandCentre, PageRenderer, resolve } from 'sida-design-system/kit';\n\n<Shell>\n  {#if view === 'home'}\n    <CommandCentre onresolve={resolve} />\n  {:else if def}\n    <PageRenderer page={def} />\n  {/if}\n</Shell>\n<Toast />`}
			label="Copy Shell usage snippet"
			class="max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Import Tailwind then the package stylesheet in your app CSS:
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@import 'tailwindcss';</code>
			followed by
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@import 'sida-design-system/styles.css';</code>.
		</p>
		<p class="mt-3 max-w-2xl text-sm font-medium text-warning">
			PageRenderer is deprecated — use AppShell/SideNav; will be removed in a future release.
		</p>
	</section>

	<section id="kit-props" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Landing &amp; kit props</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Props for every component exported from the kit entry, grouped by function.
			Required props are marked; snippets are typed as
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Snippet</code>.
			An optional prop with no default shows “—”.
		</p>
		<p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">LandingContent</code>
			includes optional
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">logo?: &#123; src: string; alt: string &#125;</code>;
			nav falls back to
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">monogram</code>.
			Carousel slides use
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">HeroSlideMedia = HeroImage | HeroVideo | HeroIframe</code>.
		</p>

		{#each propGroups as group (group.id)}
			<div class="mt-8">
				<h3 class="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">{group.title}</h3>
				<div class="flex flex-col gap-6">
					{#each group.components as component (component.name)}
						<div>
							<h4 class="mb-2 font-mono text-sm font-semibold text-ink">{component.name}</h4>
							<div class="overflow-x-auto rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel">
								<table class="w-full min-w-[40rem] border-collapse text-left text-sm">
									<thead>
										<tr class="border-b border-line-subtle">
											<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Name</th>
											<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Type</th>
											<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Default</th>
											<th scope="col" class="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Description</th>
										</tr>
									</thead>
									<tbody>
										{#each component.rows as row (row.name)}
											<tr class="border-b border-line-subtle align-top last:border-b-0">
												<td class="px-4 py-2.5 align-top">
													<span class="font-mono text-xs font-medium text-ink">{row.name}</span>
													{#if row.required}
														<span class="ml-1.5 text-[11px] font-medium text-accent-text">required</span>
													{/if}
												</td>
												<td class="px-4 py-2.5 align-top font-mono text-xs text-ink-secondary">{row.type}</td>
												<td class="px-4 py-2.5 align-top font-mono text-xs text-ink-secondary">{row.default}</td>
												<td class="px-4 py-2.5 align-top text-xs leading-relaxed text-ink-secondary">{row.description}</td>
											</tr>
										{/each}
									</tbody>
								</table>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/each}
	</section>

	<section id="capabilities" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">What you might miss</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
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

		<div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
			{#each capabilities as capability (capability.title)}
				<Card
				eyebrow={capability.eyebrow}
				title={capability.title}
				image={capability.image ?? ''}
				alt={capability.alt ?? ''}
				class="h-full"
			>
					{#snippet children()}
						<p class="text-sm leading-relaxed text-ink-secondary">{capability.description}</p>
						<a
							href={capability.href}
							class="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent-text underline-offset-4 transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
						>
							{capability.linkLabel}
						</a>
					{/snippet}
				</Card>
			{/each}
		</div>
	</section>

	<section id="reference" class="scroll-mt-16">
		<div class="max-w-2xl rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
			<h2 class="mb-2 text-sm font-semibold text-ink">Kit reference</h2>
			<p class="text-sm leading-relaxed text-ink-secondary">
				The <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-design-system/kit</code>
				entry also exports shell state and navigation helpers
				(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">appState</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">activeProduct</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">goToView</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">switchProduct</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">openWorkflow</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">closeWorkflow</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">resolve</code>),
				page rendering (<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">PageRenderer</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerPage</code>),
				landing content helpers, product workflows, the InfoNET store/editor, and
				product config/registration. Product shell regions, landing pages,
				workflows, InfoNET data and YOUreka-specific copy are product-owned; this
				page documents only the kit Shell contract and landing exports.
			</p>
		</div>
	</section>

	<p class="mt-6 max-w-2xl text-sm leading-relaxed text-ink-secondary">
		Landing routes, metadata, anchors, and media:
		<a
			href="/docs/landing-seo"
			class="font-medium text-accent-text underline underline-offset-4 transition hover:text-accent"
		>
			Landing deep linking &amp; SEO recipe
		</a>.
	</p>
</div>
