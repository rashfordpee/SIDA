import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';

import MediaCopy from '$lib/sida/landing/MediaCopy.svelte';
import LandingFeatureSplit from '$lib/sida/landing/LandingFeatureSplit.svelte';
import LandingHero from '$lib/sida/landing/LandingHero.svelte';
import LandingShell from '$lib/sida/landing/LandingShell.svelte';
import LandingNav from '$lib/sida/landing/LandingNav.svelte';
import LandingMobileNav from '$lib/sida/landing/LandingMobileNav.svelte';
import TrustStrip from '$lib/sida/landing/TrustStrip.svelte';
import PublicFooter from '$lib/sida/landing/PublicFooter.svelte';
import PublicPage from '$lib/sida/landing/PublicPage.svelte';
import PublicWorkspace from '$lib/sida/landing/PublicWorkspace.svelte';
import SupportFab from '$lib/sida/landing/SupportFab.svelte';
import AuthRedirectModal from '$lib/sida/landing/AuthRedirectModal.svelte';
import HeroCarousel from '$lib/sida/landing/HeroCarousel.svelte';
import HeroCopyRegion from '$lib/sida/landing/HeroCopyRegion.svelte';
import HeroMedia from '$lib/sida/landing/HeroMedia.svelte';
import type { LandingContent, HeroMedia as HeroMediaData } from '$lib/sida/landing/content/types';
import AppShell from '$lib/sida/shell/AppShell.svelte';
import AppHeader from '$lib/sida/shell/AppHeader.svelte';
import SideNav from '$lib/sida/shell/SideNav.svelte';
import PageHeader from '$lib/sida/shell/PageHeader.svelte';
import { applyProductTheme, defineProduct } from '$lib/sida/config/register';
import Tooltip from '$lib/sida/components/Tooltip.svelte';
import { smokeCases } from './catalogSmokeCases';

const html = (markup: string) => createRawSnippet(() => ({ render: () => markup }));

function makeHeroMedia(mode: 'image' | 'carousel' = 'image'): HeroMediaData {
	const image = { src: '/media/hero.jpg', alt: 'Acme hero' };
	if (mode === 'carousel') {
		return {
			mode: 'carousel',
			aspect: 'aspect-[4/3] md:aspect-[16/10]',
			slides: [
				{
					id: 'one',
					heading: 'Slide one',
					copy: 'First slide copy',
					media: image
				},
				{
					id: 'two',
					heading: 'Slide two',
					copy: 'Second slide copy',
					media: image
				}
			]
		};
	}
	return { mode: 'image', image };
}

function makeContent(mode: 'image' | 'carousel' = 'image'): LandingContent {
	return {
		product: 'acme',
		name: 'Acme',
		monogram: 'A',
		brand: 'Acme, a YOUreka product',
		byline: 'by YOUreka',
		accentClass: 'sida-product-payique',
		nav: {
			destinations: [
				{ id: 'about', label: 'About' },
				{ id: 'services', label: 'Services' }
			],
			extra: [{ label: 'Feature', href: '#feature' }],
			signIn: { label: 'Sign in', href: '/?launch=acme', variant: 'ghost' },
			getStarted: { label: 'Get started', href: '/?launch=acme', variant: 'primary' }
		},
		hero: {
			title: 'Hero title',
			description: 'Hero description',
			primaryCta: { label: 'Get started', href: '/landing/acme/start', variant: 'primary' },
			secondaryCta: { label: 'Contact', href: '#contact', variant: 'secondary' },
			media: makeHeroMedia(mode)
		},
		trust: {
			items: [{ value: '24', label: 'Teams using Acme', asOf: 'As of 2026' }]
		},
		pages: [
			{
				id: 'about',
				label: 'About',
				title: 'About Acme',
				description: 'How Acme works.',
				body: ['Acme keeps work in one place.']
			}
		],
		footer: {
			columns: [
				{
					title: 'Product',
					links: [
						{ label: 'About', href: '/landing/acme/about' },
						{ label: 'Feature', href: '/landing/acme#feature' }
					]
				}
			]
		}
	};
}

function ssr(component: any, props?: Record<string, unknown>) {
	const options: any = props ? { props } : {};
	const result = render(component, options);
	expect(typeof result.body).toBe('string');
	expect(result.body.length).toBeGreaterThan(0);
	return result;
}

describe('landing component SSR renders', () => {
	it('MediaCopy renders on the server', () => {
		const { body } = ssr(MediaCopy, {
			id: 'media-copy',
			mediaPosition: 'left',
			copy: html('<p>Copy region</p>'),
			media: html('<img src="/x.jpg" alt="Media region" />')
		});
		expect(body).toContain('data-media-position="left"');
		expect(body).toContain('Copy region');
		expect(body).toContain('Media region');
	});

	it('LandingFeatureSplit renders media snippet on the server without recursion', () => {
		const { body } = ssr(LandingFeatureSplit, {
			id: 'feature',
			eyebrow: 'Why Acme',
			title: 'One place for every task',
			body: 'Plan and finish work without switching tools.',
			bullets: ['Shared workspace', 'Trusted status'],
			action: { label: 'Explore services', href: '/landing/acme/services' },
			media: html('<img src="/feature.jpg" alt="Feature visual" />')
		});
		expect(body).toContain('id="feature"');
		expect(body).toContain('data-media-position="left"');
		expect(body).toContain('Why Acme');
		expect(body).toContain('Feature visual');
		expect(body).toContain('Explore services');
	});

	it('LandingFeatureSplit renders without a media snippet on the server', () => {
		const { body } = ssr(LandingFeatureSplit, { title: 'Feature only' });
		expect(body).toContain('Feature only');
	});

	it('LandingHero image variant renders on the server', () => {
		const { body } = ssr(LandingHero, {
			content: makeContent('image'),
			id: 'hero',
			mediaPosition: 'left'
		});
		expect(body).toContain('id="hero"');
		expect(body).toContain('data-media-position="left"');
		expect(body).toContain('Hero title');
	});

	it('LandingHero carousel variant renders on the server', () => {
		const { body } = ssr(LandingHero, {
			content: makeContent('carousel'),
			id: 'hero-carousel'
		});
		expect(body).toContain('id="hero-carousel"');
		expect(body).toContain('Slide one');
	});

	it('LandingShell renders children and footer on the server', () => {
		const { body } = ssr(LandingShell, {
			content: makeContent(),
			children: html('<p id="page">Short page</p>')
		});
		expect(body).toContain('data-landing-shell');
		expect(body).toContain('Short page');
		expect(body).toContain('<footer');
	});

	it('LandingNav renders route and anchor links on the server', () => {
		const { body } = ssr(LandingNav, { content: makeContent() });
		expect(body).toContain('href="/landing/acme/about"');
		expect(body).toContain('href="#feature"');
		const logo = ssr(LandingNav, {
			content: { ...makeContent(), logo: { src: '/acme-logo.svg', alt: 'Acme logo' } }
		});
		expect(logo.body).toContain('src="/acme-logo.svg"');
		expect(logo.body).toContain('alt="Acme logo"');
	});

	it('LandingMobileNav renders on the server', () => {
		const { body } = ssr(LandingMobileNav, { content: makeContent(), open: true });
		expect(body).toContain('About');
		const logo = ssr(LandingMobileNav, {
			content: { ...makeContent(), logo: { src: '/acme-logo.svg', alt: 'Acme logo' } },
			open: true
		});
		expect(logo.body).toContain('src="/acme-logo.svg"');
		expect(logo.body).toContain('alt="Acme logo"');
	});

	it('TrustStrip renders id and metrics on the server', () => {
		const { body } = ssr(TrustStrip, {
			id: 'trust',
			product: 'Acme',
			items: [{ value: '24', label: 'Teams using Acme' }]
		});
		expect(body).toContain('id="trust"');
		expect(body).toContain('24');
	});

	it('PublicFooter renders links on the server', () => {
		const { body } = ssr(PublicFooter, { content: makeContent() });
		expect(body).toContain('<footer');
		expect(body).toContain('href="/landing/acme#feature"');
	});

	it('HeroMedia structured media renders on the server', () => {
		const { body } = ssr(HeroMedia, {
			media: { mode: 'image', image: { src: '/hero.jpg', alt: 'Hero alt' } }
		});
		expect(body).toContain('Hero alt');
	});

	it('HeroMedia arbitrary children snippet renders on the server', () => {
		const { body } = ssr(HeroMedia, {
			children: html('<iframe src="https://example.com/embed" title="Tour"></iframe>')
		});
		expect(body).toContain('https://example.com/embed');
	});

	it('HeroCarousel renders on the server', () => {
		const { body } = ssr(HeroCarousel, { media: makeHeroMedia('carousel') });
		expect(body).toContain('Product highlights');
		const mixed = ssr(HeroCarousel, {
			media: {
				mode: 'carousel',
				aspect: 'aspect-video',
				slides: [
					{
						id: 'image',
						heading: 'Image slide',
						copy: 'Image copy',
						media: { src: '/image.jpg', alt: 'Image alt' }
					},
					{
						id: 'video',
						heading: 'Video slide',
						copy: 'Video copy',
						media: { src: '/video.mp4', poster: '/poster.jpg', alt: 'Video alt' }
					},
					{
						id: 'iframe',
						heading: 'Iframe slide',
						copy: 'Iframe copy',
						media: {
							src: 'https://www.youtube-nocookie.com/embed/abc',
							title: 'Video embed'
						}
					}
				]
			}
		});
		expect(mixed.body).toContain('<img');
		expect(mixed.body).toContain('src="/image.jpg"');
		expect(mixed.body).toContain('<video');
		expect(mixed.body).toContain('poster="/poster.jpg"');
		expect(mixed.body).toContain('<iframe');
		expect(mixed.body).toContain('title="Video embed"');
	});

	it('HeroCopyRegion renders on the server', () => {
		const { body } = ssr(HeroCopyRegion, {
			heading: 'Hero heading',
			description: 'Hero description',
			primaryCta: { label: 'Start', href: '/start', variant: 'primary' }
		});
		expect(body).toContain('Hero heading');
	});

	it('PublicPage renders on the server', () => {
		const { body } = ssr(PublicPage, { page: makeContent().pages[0] });
		expect(body).toContain('About Acme');
	});

	it('PublicWorkspace renders on the server', () => {
		const { body } = ssr(PublicWorkspace, {
			title: 'Workspace',
			description: 'Description',
			children: html('<p>Workspace body</p>')
		});
		expect(body).toContain('Workspace body');
	});

	it('SupportFab renders on the server', () => {
		const { body } = ssr(SupportFab, { name: 'Acme' });
		expect(body).toContain('Open support');
	});

	it('AuthRedirectModal renders without throwing on the server', () => {
		expect(() => render(AuthRedirectModal, { props: { content: makeContent() } })).not.toThrow();
	});
});

describe('Tooltip SSR', () => {
	it('renders the trigger without a portal or tooltip element on the server', () => {
		const result = render(Tooltip, {
			props: {
				content: 'Server hint',
				tooltipId: 'ssr-tip',
				children: html('<button>Trigger</button>')
			}
		});
		expect(result.body).toContain('Trigger');
		expect(result.body).not.toContain('role="tooltip"');
		expect(result.body).not.toContain('ssr-tip');
	});
});

describe('catalog component SSR smoke', () => {
	for (const [name, Component, props] of smokeCases) {
		it(`${name} SSR renders with default/minimal props`, () => {
			const result = render(Component, props ? { props } : {});
			expect(typeof result.body).toBe('string');
			expect(result.body.length).toBeGreaterThan(0);
		});
	}
});


describe('props-driven shell SSR', () => {
	it('AppShell renders regions, skip link, aside and profile footer on the server', () => {
		const { body } = ssr(AppShell, {
			header: html('<span>App header</span>'),
			nav: html('<nav>App nav</nav>'),
			aside: html('<div>Aside panel</div>'),
			user: { name: 'Ada Lovelace' },
			children: html('<p>App body</p>')
		});
		expect(body).toContain('href="#main"');
		expect(body).toContain('Skip to content');
		expect(body).toContain('id="main"');
		expect(body).toContain('App header');
		expect(body).toContain('App nav');
		expect(body).toContain('Aside panel');
		expect(body).toContain('App body');
		expect(body).toContain('Ada Lovelace');
	});

	it('AppHeader renders title, user and actions on the server', () => {
		const { body } = ssr(AppHeader, {
			title: 'Acme',
			user: { name: 'Ada Lovelace' },
			actions: html('<span>Action</span>')
		});
		expect(body).toContain('Acme');
		expect(body).toContain('Ada Lovelace');
		expect(body).toContain('Action');
	});

	it('SideNav renders items, active link and groups on the server', () => {
		const { body } = ssr(SideNav, {
			active: '/projects',
			items: [
				{ href: '/', label: 'Overview' },
				{ href: '/projects', label: 'Projects', badge: '2' },
				{
					href: '/reports',
					label: 'Workspace',
					children: [{ href: '/reports', label: 'Reports' }]
				}
			]
		});
		expect(body).toContain('Main navigation');
		expect(body).toContain('href="/projects"');
		expect(body).toContain('aria-current="page"');
		expect(body).toContain('Workspace');
		expect(body).toContain('2');
	});

	it('PageHeader renders title, description and actions on the server', () => {
		const { body } = ssr(PageHeader, {
			title: 'Projects',
			description: 'Workspace projects.',
			actions: html('<button>New</button>')
		});
		expect(body).toContain('Projects');
		expect(body).toContain('Workspace projects.');
		expect(body).toContain('New');
	});

	it('applyProductTheme is SSR-safe and identity definition works on the server', () => {
		const identity = defineProduct({ name: 'Acme' });
		expect(identity.name).toBe('Acme');
		expect(() => applyProductTheme(identity)).not.toThrow();
	});
});
