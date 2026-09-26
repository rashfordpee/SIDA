import payiqueWorkspace from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_mobile_payment_workspace_01.png';
import payiqueCounter from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_customer_counter_payment_02.png';
import payiqueReceipt from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_receipt_review_workspace_03.png';

/**
 * One shared fixture for every carousel candidate. All treatments use the SAME
 * slides so the only thing changing is the component treatment.
 */
export interface CarouselFixtureSlide {
	id: string;
	src: string;
	alt: string;
	caption: string;
}

export const carouselFixture: CarouselFixtureSlide[] = [
	{
		id: 'workspace',
		src: payiqueWorkspace,
		alt: 'PayIQue payment workspace on a mobile device',
		caption: 'Command centre'
	},
	{
		id: 'counter',
		src: payiqueCounter,
		alt: 'PayIQue payment at a customer counter',
		caption: 'Point of sale'
	},
	{
		id: 'receipt',
		src: payiqueReceipt,
		alt: 'PayIQue receipt review workspace',
		caption: 'Receipts'
	}
];
