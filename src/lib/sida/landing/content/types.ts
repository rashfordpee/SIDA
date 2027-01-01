import type { LucideProps } from '@lucide/svelte';
import type { Component } from 'svelte';
import type { ContentSection } from '$lib/sida/foundation/types';

export type { ContentSection } from '$lib/sida/foundation/types';

export type CtaVariant = 'primary' | 'secondary' | 'ghost' | 'subtle' | 'danger';

export type LucideIcon = Component<LucideProps>;

export interface LandingCTA {
	label: string;
	href: string;
	variant?: CtaVariant;
}

/** Peer sub-sections of the same page rendered as underline tabs (see Tabs.svelte). */
export interface TabbedSection {
	id: string;
	label: string;
	sections: ContentSection[];
}

export interface NavDestination {
	id: string;
	label: string;
	title: string;
	description: string;
	body: string[];
	/** Optional structured sections rendered after the intro body. */
	sections?: ContentSection[];
	/** Render sections as an expandable accordion instead of static blocks. */
	accordion?: boolean;
	/** Optional peer categories rendered as underline tabs (takes precedence over sections/accordion). */
	tabs?: TabbedSection[];
}

export interface HeroImage {
	/** stable semantic key (e.g. "acme-mobile-workspace-01"), NOT an asset
	 *  import. The host resolves each key to a real image URL and passes it in
	 *  (see the demo resolver in src/routes/landing/). */
	src: string;
	alt: string;
	/** CSS object-position focal point, e.g. 'center' | 'top' | '40% 60%' */
	focal?: string;
}

export type MobileMediaPosition = 'after-copy' | 'before-copy';

/** Vertical anchor of the hero copy block. Defaults to 'center'. */
export type CopyPosition = 'center' | 'lower';

export interface HeroVideo {
	src: string;
	poster: string;
	alt: string;
}

export interface HeroIframe {
	src: string;
	title: string;
}

export type HeroSlideMedia = HeroImage | HeroVideo | HeroIframe;

export interface HeroSlide {
	id: string;
	heading: string;
	copy: string;
	cta?: LandingCTA;
	media: HeroSlideMedia;
}

export interface HeroMedia {
	mode: 'image' | 'video' | 'carousel';
	/** Responsive aspect-ratio classes applied to the media frame, e.g.
	 * 'aspect-[4/3] md:aspect-[16/10]' (mobile 4:3, desktop 16:10). */
	aspect?: string;
	image?: HeroImage;
	video?: HeroVideo;
	slides?: HeroSlide[];
}

/**
 * A single proof/metric item for the TrustStrip. Values must be verified —
 * never manufactured. Keep placeholder values ("—") until real data exists.
 */
export interface TrustItem {
	/** Verified value, e.g. "24,812", "214K+", or a clearly-marked placeholder ("—"). */
	value: string;
	/** Short label, e.g. "Active users". */
	label: string;
	/** Stable key for future dynamic wiring (backend/stats endpoints), e.g. "activeUsers". */
	metric?: string;
	/** Optional quiet provenance, e.g. "As of Aug 2026". */
	asOf?: string;
	/** Optional supporting icon (decorative; metrics items typically omit it). */
	icon?: LucideIcon;
	ariaLabel?: string;
}

export interface FooterColumn {
	title: string;
	links: { label: string; href: string }[];
}

export interface LandingContent {
	product: string;
	name: string;
	monogram: string;
	/** Optional brand logo image; LandingNav falls back to monogram when absent. */
	logo?: { src: string; alt: string };
	brand: string;
	byline: string;
	accentClass: string;
	nav: {
		destinations: { id: string; label: string }[];
		extra?: { label: string; href: string }[];
		signIn: LandingCTA;
		getStarted: LandingCTA;
	};
	hero: {
		title: string;
		description: string;
		primaryCta: LandingCTA;
		secondaryCta?: LandingCTA;
		media: HeroMedia;
		/** Mobile media placement relative to hero copy. Defaults to 'after-copy'. */
		mobileMediaPosition?: MobileMediaPosition;
		/** Vertical anchor of the copy block. Defaults to 'center'. */
		copyPosition?: CopyPosition;
	};
	/** Per-product proof layer rendered as a TrustStrip after the hero. */
	trust?: { items: TrustItem[] };
	pages: NavDestination[];
	footer: {
		columns: FooterColumn[];
	};
}