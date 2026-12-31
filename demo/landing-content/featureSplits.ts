import cliniqxConsultation from '$assets/youreka_hero_images_semantic/youreka_hero_images/ClinIQx/cliniqx_doctor_patient_consultation_02.png';

/**
 * DEMO-ONLY landing feature-split content. LandingContent stays unchanged;
 * the demo landing route reads this map to show the inverted Z-pattern
 * section below the hero and trust strip.
 */
export interface DemoFeatureSplit {
	eyebrow: string;
	title: string;
	body: string;
	bullets: string[];
	action: { label: string; href: string };
	media: { src: string; alt: string };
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
			src: cliniqxConsultation,
			alt: 'ClinIQx doctor talking with a patient during a consultation'
		}
	}
};
