import { beforeEach, describe, expect, it } from 'vitest';
import { render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';

import MediaCopy from '$lib/sida/landing/MediaCopy.svelte';
import LandingHero from '$lib/sida/landing/LandingHero.svelte';
import LandingFeatureSplit from '$lib/sida/landing/LandingFeatureSplit.svelte';
import LandingNav from '$lib/sida/landing/LandingNav.svelte';
import LandingMobileNav from '$lib/sida/landing/LandingMobileNav.svelte';
import LandingShell from '$lib/sida/landing/LandingShell.svelte';
import PublicFooter from '$lib/sida/landing/PublicFooter.svelte';
import TrustStrip from '$lib/sida/landing/TrustStrip.svelte';
import HeroMedia from '$lib/sida/landing/HeroMedia.svelte';
import HeroCarousel from '$lib/sida/landing/HeroCarousel.svelte';
import type { LandingContent } from '$lib/sida/landing/content/types';
import { page } from '$app/state';
import { snippet } from './helpers';

function makeContent(overrides: Partial<LandingContent> = {}): LandingContent {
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
			extra: [{ label: 'Feature', href: '/landing/acme#feature' }],
			signIn: { label: 'Sign in', href: '/?launch=acme', variant: 'ghost' },
			getStarted: { label: 'Get started', href: '/?launch=acme', variant: 'primary' }
		},
		hero: {
			title: 'Hero title',
			description: 'Hero description',
			primaryCta: { label: 'Get started', href: '/landing/acme/start', variant: 'primary' },
			secondaryCta: { label: 'Contact', href: '#contact', variant: 'secondary' },
			media: {
				mode: 'image',
				image: { src: '/media/hero.jpg', alt: 'Acme hero' }
			}
		},
		trust: {
			items: [{ value: '24', label: 'Teams using Acme', asOf: 'As of 2026' }]
		},
		pages: [],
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
		},
		...overrides
	};
}

const content = () => makeContent();

beforeEach(() => {
	page.url.pathname = '/landing/acme';
});

describe('MediaCopy', () => {
	it('defaults mediaPosition to right and accepts id/class', () => {
		const { container } = render(MediaCopy, {
			props: {
				id: 'media-copy',
				class: 'extra-class',
				copy: snippet('<p>Copy region</p>'),
				media: snippet('<img src="/x.jpg" alt="Media region" />')
			}
		});

		const root = container.querySelector('section')!;
		expect(root.getAttribute('data-media-position')).toBe('right');
		expect(root.getAttribute('data-mobile-layout')).toBe('stacked');
		expect(root.className).not.toContain('hero-media-copy');
		expect(root.id).toBe('media-copy');
		expect(root.className).toContain('extra-class');
		expect(container.textContent).toContain('Copy region');
		expect(container.querySelector('img')?.getAttribute('alt')).toBe('Media region');
	});

	it('inverts when mediaPosition is left', () => {
		const { container } = render(MediaCopy, {
			props: {
				mediaPosition: 'left',
				copy: snippet('<p>Copy</p>'),
				media: snippet('<div>Media</div>')
			}
		});

		const root = container.querySelector('section')!;
		expect(root.getAttribute('data-media-position')).toBe('left');
		expect(container.textContent).toContain('Media');
	});

	it('uses stacked mobile layout by default and full-bleed opt-in', () => {
		const stacked = render(MediaCopy, {
			props: {
				copy: snippet('<p>Copy</p>'),
				media: snippet('<img src="/x.jpg" alt="Media" />')
			}
		});
		expect(stacked.container.querySelector('section')?.getAttribute('data-mobile-layout')).toBe('stacked');
		expect(stacked.container.querySelector('section')?.className).not.toContain('hero-media-copy');

		const fullBleed = render(MediaCopy, {
			props: {
				mobileLayout: 'full-bleed',
				copy: snippet('<p>Copy</p>'),
				media: snippet('<img src="/x.jpg" alt="Media" />')
			}
		});
		const root = fullBleed.container.querySelector('section')!;
		expect(root.getAttribute('data-mobile-layout')).toBe('full-bleed');
		expect(root.className).toContain('hero-media-copy');
	});
});

describe('LandingHero', () => {
	it('renders default copy-left/media-right with headline, sub, and CTAs', () => {
		const { container } = render(LandingHero, { props: { content: content() } });

		const root = container.querySelector('[data-media-position]')!;
		expect(root.getAttribute('data-media-position')).toBe('right');
		expect(root.id).toBe('top');
		expect(container.querySelector('h1')?.textContent).toBe('Hero title');
		expect(container.textContent).toContain('Hero description');
		expect(container.textContent).toContain('Get started');
		expect(container.textContent).toContain('Contact');
		expect(container.querySelector('img')?.getAttribute('alt')).toBe('Acme hero');
	});

	it('uses stacked mobile layout by default and full-bleed opt-in', () => {
		const stacked = render(LandingHero, { props: { content: content() } });
		const stackedRoot = stacked.container.querySelector('[data-media-position]')!;
		expect(stackedRoot.getAttribute('data-mobile-layout')).toBe('stacked');
		expect(stackedRoot.className).not.toContain('hero-media-copy');

		const fullBleed = render(LandingHero, {
			props: { content: content(), mobileLayout: 'full-bleed', id: 'hero' }
		});
		const fullRoot = fullBleed.container.querySelector('[data-media-position]')!;
		expect(fullRoot.getAttribute('data-mobile-layout')).toBe('full-bleed');
		expect(fullRoot.className).toContain('hero-media-copy');
		expect(fullRoot.id).toBe('hero');
	});

	it('supports mediaPosition left and a custom id', () => {
		const { container } = render(LandingHero, {
			props: { content: content(), mediaPosition: 'left', id: 'hero' }
		});

		const root = container.querySelector('[data-media-position]')!;
		expect(root.getAttribute('data-media-position')).toBe('left');
		expect(root.id).toBe('hero');
	});
});

describe('LandingFeatureSplit', () => {
	it('renders content, action, media, default left position, and id', () => {
		const media = createRawSnippet(() => ({
			render: () => '<img src="/feature.jpg" alt="Feature visual" />'
		}));
		const { container } = render(LandingFeatureSplit, {
			props: {
				id: 'feature',
				eyebrow: 'Why Acme',
				title: 'One place for every task',
				body: 'Plan and finish work without switching tools.',
				bullets: ['Shared workspace', 'Trusted status'],
				action: { label: 'Explore services', href: '/landing/acme/services' },
				media
			}
		});

		const root = container.querySelector('[data-media-position]')!;
		expect(root.getAttribute('data-media-position')).toBe('left');
		expect(root.id).toBe('feature');
		expect(container.textContent).toContain('Why Acme');
		expect(container.querySelector('h2')?.textContent).toBe('One place for every task');
		expect(container.textContent).toContain('Plan and finish work without switching tools.');
		expect(container.querySelectorAll('ul li').length).toBe(2);
		const action = container.querySelector('a[href="/landing/acme/services"]');
		expect(action?.textContent).toContain('Explore services');
		expect(container.querySelector('img')?.getAttribute('alt')).toBe('Feature visual');
	});

	it('can place media on the right', () => {
		const { container } = render(LandingFeatureSplit, {
			props: { title: 'Feature', mediaPosition: 'right', media: snippet('<div>Media</div>') }
		});
		expect(container.querySelector('section')?.getAttribute('data-media-position')).toBe('right');
	});
});

describe('TrustStrip', () => {
	it('renders optional root id and legible metric/sub-copy classes', () => {
		const { container } = render(TrustStrip, {
			props: {
				id: 'trust',
				product: 'Acme',
				items: [{ value: '24', label: 'Teams using Acme', asOf: 'As of 2026' }]
			}
		});

		const root = container.querySelector('[data-trust-strip]')!;
		expect(root.id).toBe('trust');
		expect(container.textContent).toContain('24');
		expect(container.querySelector('.text-xl')?.textContent).toBe('24');
		expect(container.querySelector('.font-bold')).toBeTruthy();
		expect(container.querySelector('.text-ink-secondary')).toBeTruthy();
	});
});

describe('LandingNav and PublicFooter links', () => {
	it('renders route and anchor hrefs as real anchors in LandingNav', () => {
		const { container } = render(LandingNav, { props: { content: content() } });

		const route = container.querySelector('a[href="/landing/acme/about"]');
		const anchor = container.querySelector('a[href="/landing/acme#feature"]');
		expect(route?.tagName).toBe('A');
		expect(anchor?.tagName).toBe('A');
		expect(route?.className).toContain('rounded-[var(--sida-radius-xs)]');
	});

	it('renders route and anchor hrefs as real anchors in PublicFooter with dividers and hover underline', () => {
		const { container } = render(PublicFooter, { props: { content: content() } });

		const footer = container.querySelector('footer')!;
		expect(footer.className).not.toContain('sticky');
		expect(footer.className).not.toContain('fixed');
		const route = footer.querySelector('a[href="/landing/acme/about"]');
		const anchor = footer.querySelector('a[href="/landing/acme#feature"]');
		expect(route?.tagName).toBe('A');
		expect(anchor?.tagName).toBe('A');
		expect(route?.className).toContain('hover:underline');
		expect(footer.querySelectorAll('ul li span[aria-hidden="true"]').length).toBe(1);
	});
});

describe('LandingNav and LandingMobileNav logos', () => {
	it('renders the logo image when content.logo is present and monogram otherwise', () => {
		const withLogo = render(LandingNav, {
			props: {
				content: makeContent({ logo: { src: '/acme-logo.svg', alt: 'Acme logo' } })
			}
		});
		const img = withLogo.container.querySelector('a[aria-label="Acme home"] img');
		expect(img?.getAttribute('src')).toBe('/acme-logo.svg');
		expect(img?.getAttribute('alt')).toBe('Acme logo');

		const withoutLogo = render(LandingNav, { props: { content: content() } });
		expect(withoutLogo.container.querySelector('a[aria-label="Acme home"] img')).toBeNull();
		expect(withoutLogo.container.querySelector('a[aria-label="Acme home"]')?.textContent).toContain('A');
	});

	it('renders the logo image or monogram in LandingMobileNav', () => {
		const withLogo = render(LandingMobileNav, {
			props: {
				content: makeContent({ logo: { src: '/acme-logo.svg', alt: 'Acme logo' } }),
				open: true
			}
		});
		const img = withLogo.container.querySelector('img[src="/acme-logo.svg"]');
		expect(img?.getAttribute('alt')).toBe('Acme logo');

		const withoutLogo = render(LandingMobileNav, { props: { content: content(), open: true } });
		expect(withoutLogo.container.querySelector('img')).toBeNull();
		expect(withoutLogo.container.querySelector('.font-bold')?.textContent?.trim()).toBe('A');
	});
});

describe('HeroCarousel mixed media', () => {
	it('renders image, video, and iframe slides', () => {
		const { container } = render(HeroCarousel, {
			props: {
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
							media: { src: 'https://www.youtube-nocookie.com/embed/abc', title: 'Video embed' }
						}
					]
				}
			}
		});

		expect(container.querySelector('img[alt="Image alt"]')?.getAttribute('src')).toBe('/image.jpg');
		const video = container.querySelector('video');
		expect(video?.getAttribute('src')).toBe('/video.mp4');
		expect(video?.getAttribute('poster')).toBe('/poster.jpg');
		expect(video?.getAttribute('aria-label')).toBe('Video alt');
		const iframe = container.querySelector('iframe');
		expect(iframe?.getAttribute('src')).toContain('youtube-nocookie.com/embed/abc');
		expect(iframe?.getAttribute('title')).toBe('Video embed');
	});
});

describe('LandingShell', () => {
	it('uses a min-height flex column with main growing and footer last in normal flow', () => {
		const { container } = render(LandingShell, {
			props: {
				content: content(),
				children: snippet('<p>Short page content</p>')
			}
		});

		const shell = container.querySelector('[data-landing-shell]')!;
		expect(shell.className).toContain('min-h-screen');
		expect(shell.className).toContain('flex');
		expect(shell.className).toContain('flex-col');
		expect(shell.className).not.toContain('overflow-hidden');

		const main = shell.querySelector('main')!;
		const footer = shell.querySelector('footer')!;
		expect(main.className).toContain('flex-1');
		expect(
			Boolean(main.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING)
		).toBe(true);
		expect(footer.className).not.toContain('fixed');
		expect(footer.className).not.toContain('sticky');
	});
});

describe('HeroMedia', () => {
	it('accepts arbitrary media through the children snippet', () => {
		const { container } = render(HeroMedia, {
			props: {
				children: snippet(
					'<iframe src="https://www.youtube-nocookie.com/embed/abc" title="Product tour"></iframe>'
				)
			}
		});

		const iframe = container.querySelector('iframe');
		expect(iframe?.getAttribute('src')).toContain('youtube-nocookie.com');
		expect(iframe?.getAttribute('title')).toBe('Product tour');
	});
});
