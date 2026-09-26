import payiqueWorkspace from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_mobile_payment_workspace_01.png';

/**
 * One shared fixture for every card candidate. Variants within a family must
 * use the SAME content so the only thing changing is the component treatment.
 */
export interface CardFixture {
	image: string;
	alt: string;
	eyebrow: string;
	title: string;
	description: string;
	meta: string;
	actionLabel: string;
}

export const cardFixture: CardFixture = {
	image: payiqueWorkspace,
	alt: 'PayIQue payment workspace on a mobile device',
	eyebrow: 'Hall of Fame',
	title: 'Lagos Industrial Suppliers',
	description: 'Consistent weekly payroll and supplier settlements routed through PayIQue for over a year.',
	meta: '4.2k transactions',
	actionLabel: 'View story'
};