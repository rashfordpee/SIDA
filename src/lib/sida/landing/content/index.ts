import type { LandingContent } from './types';
import { payiqueContent } from './payique';
import { cliniqxContent } from './cliniqx';
import { oneSchoolContent } from './1school';

export const landingContent: Record<string, LandingContent> = {
	payique: payiqueContent,
	cliniqx: cliniqxContent,
	'1school': oneSchoolContent
};

export function getLandingContent(slug: string): LandingContent | undefined {
	return landingContent[slug];
}