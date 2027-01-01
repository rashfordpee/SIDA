import cliniqxConsultation from '$assets/youreka_hero_images_semantic/youreka_hero_images/ClinIQx/cliniqx_doctor_patient_consultation_02.png';

// DEMO PLACEHOLDER: public CC0 sample clip, not ClinIQx footage.
const CLINIQX_SAMPLE_VIDEO_URL =
	'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

// DEMO PLACEHOLDER: public YouTube sample embed, not 1School footage.
const ONESCHOOL_SAMPLE_YOUTUBE_EMBED = 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ';

/**
 * DEMO-ONLY landing capability config. LandingContent stays unchanged;
 * the demo landing route reads this data to show feature splits, hero
 * media overrides, and hero media positions.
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
	bullets: string[];
	action: { label: string; href: string };
	media: DemoFeatureSplitMedia;
}

export interface DemoHeroEmbed {
	src: string;
	title: string;
}

export const demoFeatureSplits: Record<string, DemoFeatureSplit> = {
	cliniqx: {
		eyebrow: 'Built for the whole care team',
		title: 'One shared view of every appointment and record.',
		body: 'Book appointments, find patients, and keep billing on track from one command centre, so the care team spends less time chasing updates and more time with patients.',
		bullets: [
			'Book and adjust appointments in a few steps.',
			'Find patient records before the visit begins.',
			'Keep billing and claims on track from one place.'
		],
		action: { label: 'Explore services', href: '/landing/cliniqx/services' },
		media: {
			kind: 'video',
			src: CLINIQX_SAMPLE_VIDEO_URL,
			poster: cliniqxConsultation,
			alt: 'ClinIQx sample feature video'
		}
	}
};

export const demoHeroEmbeds: Record<string, DemoHeroEmbed> = {
	'1school': {
		src: ONESCHOOL_SAMPLE_YOUTUBE_EMBED,
		title: 'Sample YouTube embed'
	}
};

export const demoHeroPositions: Record<string, 'left' | 'right'> = {
	unical: 'left'
};
