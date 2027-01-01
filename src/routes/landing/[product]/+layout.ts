import { error } from '@sveltejs/kit';
import { getLandingContent, registerLandingContent } from '$lib/sida/landing/content';
import { cliniqxContent } from '$demo/landing-content/cliniqx';
import { oneSchoolContent } from '$demo/landing-content/1school';
import { payiqueContent } from '$demo/landing-content/payique';
import { unicalContent } from '$demo/landing-content/unical';
import { resolveContentImages } from '../resolveHeroImages';

// Direct landing URLs hydrate before the root layout module script has
// registered demo data; seed the requested demo content if it is missing.
const demoLandingContent = {
	cliniqx: cliniqxContent,
	'1school': oneSchoolContent,
	payique: payiqueContent,
	unical: unicalContent
};

export const load = ({ params }) => {
	const slug = params.product ?? '';
	let content = getLandingContent(slug);
	if (!content) {
		const seed = demoLandingContent[slug as keyof typeof demoLandingContent];
		if (seed) {
			registerLandingContent(seed);
			content = getLandingContent(slug);
		}
	}
	// Unknown slugs 404 (branded NotFound) — never silently redirect to an
	// index that implies the product exists.
	if (!content) throw error(404, `No landing for product "${params.product ?? ''}"`);
	return { content: resolveContentImages(content) };
};
