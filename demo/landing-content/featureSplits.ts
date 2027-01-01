import cliniqxConsultation from '$assets/youreka_hero_images_semantic/youreka_hero_images/ClinIQx/cliniqx_doctor_patient_consultation_02.png';

// DEMO PLACEHOLDER: public CC0 sample clip, not ClinIQx footage.
const CLINIQX_SAMPLE_VIDEO_URL =
	'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

/**
 * DEMO-ONLY landing capability config. LandingContent stays unchanged;
 * the demo landing route reads this data to show feature splits, hero
 * mobile layout, hero ids, and hero media positions.
 */
export interface DemoFeatureSplitMedia {
	kind: 'image' | 'video';
	src: string;
	alt: string;
	poster?: string;
}

export interface DemoFeatureSplit {
	eyebrow: string;
	title: string;
	body: string;
	bullets?: string[];
	action: { label: string; href: string };
	media: DemoFeatureSplitMedia;
}

export const demoFeatureSplits: Record<string, DemoFeatureSplit> = {
	cliniqx: {
		eyebrow: 'Built for the whole care team',
		title: 'One shared view of every appointment and record.',
		body: 'Book appointments, find patients, and keep billing on track from one command centre, so the care team spends less time chasing updates and more time with patients.',
		action: { label: 'Explore services', href: '/landing/cliniqx/services' },
		media: {
			kind: 'video',
			src: CLINIQX_SAMPLE_VIDEO_URL,
			poster: cliniqxConsultation,
			alt: 'ClinIQx sample feature video'
		}
	}
};

export const demoHeroPositions: Record<string, 'left' | 'right'> = {
	unical: 'left'
};

export const demoHeroMobileLayouts: Record<string, 'stacked' | 'full-bleed'> = {
	cliniqx: 'full-bleed'
};

export const demoHeroIds: Record<string, string> = {
	cliniqx: 'hero',
	'1school': 'hero'
};
