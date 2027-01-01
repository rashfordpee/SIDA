import type { LandingContent } from '$lib/sida/landing/content/types';
import payiqueMobile from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_mobile_payment_workspace_01.png';
import payiqueCounter from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_customer_counter_payment_02.png';
import payiqueReceipt from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_receipt_review_workspace_03.png';
import oneSchoolTablet from '$assets/youreka_hero_images_semantic/youreka_hero_images/1School/1school_teacher_students_tablet_hero_01.png';
import oneSchoolLaptop from '$assets/youreka_hero_images_semantic/youreka_hero_images/1School/1school_teacher_students_laptop_hero_02.png';
import oneSchoolCommunity from '$assets/youreka_hero_images_semantic/youreka_hero_images/1School/1school_school_community_learning_hero_03.png';
import cliniqxReception from '$assets/youreka_hero_images_semantic/youreka_hero_images/ClinIQx/cliniqx_care_team_at_reception_01.png';
import unicalIdentity from '$assets/youreka_hero_images_semantic/youreka_hero_images/Unical IDID/UID 1.png';
import unicalCampus from '$assets/youreka_hero_images_semantic/youreka_hero_images/Unical IDID/UID 2.png';
import unicalEverywhere from '$assets/youreka_hero_images_semantic/youreka_hero_images/Unical IDID/UID 3.png';

/**
 * DEMO-ONLY key→URL resolver. The published landing content carries semantic
 * image KEYS, not asset imports (see content/types.ts). This local module maps
 * each key to its bundled URL so the demo can actually display hero photography.
 * It lives in src/routes/landing/ and is never published. A real consumer
 * supplies their own key→URL mapping (their own asset pipeline / CMS).
 */
const IMAGE_URLS: Record<string, string> = {
	'payique-mobile-workspace-01': payiqueMobile,
	'payique-customer-counter-02': payiqueCounter,
	'payique-receipt-review-03': payiqueReceipt,
	'1school-teacher-students-tablet-01': oneSchoolTablet,
	'1school-teacher-students-laptop-02': oneSchoolLaptop,
	'1school-community-learning-03': oneSchoolCommunity,
	'cliniqx-care-team-reception-01': cliniqxReception,
	'unical-idid-identity': unicalIdentity,
	'unical-idid-campus': unicalCampus,
	'unical-idid-everywhere': unicalEverywhere
};

/** Deep-resolve the hero media image keys on a shallow-cloned content object.
 *  `src` values are semantic keys, not URLs: the host supplies the key→URL
 *  map (their own asset pipeline / CMS). Unknown keys pass through unchanged,
 *  so a raw URL also works as an escape hatch. Defaults to this demo's map. */
export function resolveContentImages(
	content: LandingContent,
	imageUrls: Record<string, string> = IMAGE_URLS
): LandingContent {
	const media = content.hero.media;
	const resolved: LandingContent = { ...content, hero: { ...content.hero, media: { ...media } } };
	if (media.image) {
		resolved.hero.media.image = {
			...media.image,
			src: imageUrls[media.image.src] ?? media.image.src
		};
	}
	if (media.slides) {
		resolved.hero.media.slides = media.slides.map((s) => {
			if ('poster' in s.media) {
				return {
					...s,
					media: {
						...s.media,
						poster: imageUrls[s.media.poster] ?? s.media.poster
					}
				};
			}
			if ('title' in s.media) {
				return { ...s };
			}
			return {
				...s,
				media: { ...s.media, src: imageUrls[s.media.src] ?? s.media.src }
			};
		});
	}
	return resolved;
}