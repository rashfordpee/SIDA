import type { ContentSection } from './types';

/**
 * Shared FAQ entries reused verbatim across product FAQs so the same
 * explanation never drifts between products. Only products that redirect to
 * YOUreka Auth include these.
 */
export const authRedirectFaq: ContentSection = {
	heading: 'Why am I redirected to YOUreka Auth?',
	body: [
		'YOUreka Auth is the shared authentication service used across YOUreka products. Account creation and sign-in happen there so you can use the same YOUreka identity across supported products. After authentication, you’re returned to the product you started from.'
	]
};
