import type { LandingContent } from './types';

/**
 * Live landing-content registry. Starts EMPTY — the published package ships
 * zero product-specific data. This repo's demo registers its reference
 * landings (`demo/registry.ts`); consumers register their own via
 * `registerLandingContent` before rendering their landing routes.
 */
export const landingContent: Record<string, LandingContent> = {};

export function getLandingContent(slug: string): LandingContent | undefined {
	return landingContent[slug];
}

/** Validate and insert landing content into the live registry. Overwriting
 *  an existing slug is allowed (documented) so HMR and tests can re-register. */
export function registerLandingContent(content: LandingContent): void {
	if (!content || typeof content.product !== 'string' || content.product.trim().length === 0) {
		throw new Error('[registerLandingContent] content.product must be a non-empty string slug');
	}
	if (typeof content.name !== 'string' || content.name.trim().length === 0) {
		throw new Error(
			`[registerLandingContent] content for "${content.product}" must have a non-empty name`
		);
	}
	landingContent[content.product] = content;
}