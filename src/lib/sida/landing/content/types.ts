export type CtaVariant = 'primary' | 'secondary' | 'ghost' | 'subtle' | 'danger';

export interface LandingCTA {
	label: string;
	href: string;
	variant?: CtaVariant;
}

export interface ContentSection {
	heading: string;
	body: string[];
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
}

export interface HeroImage {
	src: string;
	alt: string;
	/** CSS object-position focal point, e.g. 'center' | 'top' | '40% 60%' */
	focal?: string;
}

export type MobileMediaPosition = 'after-copy' | 'before-copy';

export interface HeroSlide {
	id: string;
	heading: string;
	copy: string;
	cta?: LandingCTA;
	media: HeroImage;
}

export interface HeroVideo {
	src: string;
	poster: string;
	alt: string;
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

export interface FooterColumn {
	title: string;
	links: { label: string; href: string }[];
}

export interface LandingContent {
	product: string;
	name: string;
	monogram: string;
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
	};
	pages: NavDestination[];
	footer: {
		columns: FooterColumn[];
	};
}