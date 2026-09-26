import payiqueMobile from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_mobile_payment_workspace_01.png';
import payiqueCounter from '$assets/youreka_hero_images_semantic/youreka_hero_images/PayIQue/payique_customer_counter_payment_02.png';
import cliniqxCareTeam from '$assets/youreka_hero_images_semantic/youreka_hero_images/ClinIQx/cliniqx_care_team_at_reception_01.png';
import cliniqxConsult from '$assets/youreka_hero_images_semantic/youreka_hero_images/ClinIQx/cliniqx_doctor_patient_consultation_02.png';
import unicalIdentity from '$assets/youreka_hero_images_semantic/youreka_hero_images/Unical IDID/UID 1.png';
import unicalCampus from '$assets/youreka_hero_images_semantic/youreka_hero_images/Unical IDID/UID 2.png';
import oneSchoolTablet from '$assets/youreka_hero_images_semantic/youreka_hero_images/1School/1school_teacher_students_tablet_hero_01.png';
import oneSchoolCommunity from '$assets/youreka_hero_images_semantic/youreka_hero_images/1School/1school_school_community_learning_hero_03.png';

/**
 * Shared masonry fixture: one disciplined set of content-discovery items so the
 * three masonry candidates differ only in card treatment, never in source data.
 * Aspect ratios are drawn from a small ladder (16/9, 4/3, 1/1, 4/5, 3/4) so the
 * wall reads structured, not Pinterest-random.
 */

export interface MasonryImageItem {
	kind: 'image';
	id: string;
	image: string;
	alt: string;
	title: string;
	category: string;
	meta: string;
	aspect: string;
}

export interface MasonryTextItem {
	kind: 'text';
	id: string;
	category: string;
	title: string;
	body: string;
	meta: string;
}

export interface MasonryQuoteItem {
	kind: 'quote';
	id: string;
	quote: string;
	attribution: string;
}

export interface MasonryStatItem {
	kind: 'stat';
	id: string;
	value: string;
	label: string;
	meta: string;
}

export type MasonryItem = MasonryImageItem | MasonryTextItem | MasonryQuoteItem | MasonryStatItem;

const imageItems: MasonryImageItem[] = [
	{
		kind: 'image',
		id: 'm1',
		image: payiqueMobile,
		alt: 'PayIQue payment workspace on a mobile device',
		title: 'Lagos Industrial Suppliers',
		category: 'Hall of Fame',
		meta: 'Payroll, settled every week',
		aspect: 'aspect-[4/5]'
	},
	{
		kind: 'image',
		id: 'm2',
		image: cliniqxCareTeam,
		alt: 'ClinIQx care team at reception',
		title: 'A day on the front desk',
		category: 'Story',
		meta: 'Riverside Clinic · 6 min',
		aspect: 'aspect-[16/9]'
	},
	{
		kind: 'image',
		id: 'm3',
		image: unicalIdentity,
		alt: 'UNICAL IDID digital identity',
		title: 'One ID across campus',
		category: 'Update',
		meta: 'Enrolment week',
		aspect: 'aspect-[4/5]'
	},
	{
		kind: 'image',
		id: 'm4',
		image: payiqueCounter,
		alt: 'PayIQue customer counter payment',
		title: 'Market-day payments',
		category: 'Hall of Fame',
		meta: 'Customer counter, Lagos',
		aspect: 'aspect-[1/1]'
	},
	{
		kind: 'image',
		id: 'm5',
		image: oneSchoolTablet,
		alt: 'Teacher and students learning with a tablet',
		title: 'Learning together',
		category: 'Story',
		meta: 'Primary school · 4 min',
		aspect: 'aspect-[16/9]'
	},
	{
		kind: 'image',
		id: 'm6',
		image: cliniqxConsult,
		alt: 'Doctor and patient in consultation',
		title: 'Care, in conversation',
		category: 'Story',
		meta: 'St Andrew’s Hospital',
		aspect: 'aspect-[3/4]'
	},
	{
		kind: 'image',
		id: 'm7',
		image: unicalCampus,
		alt: 'UNICAL IDID campus services',
		title: 'Services, connected',
		category: 'Featured',
		meta: 'Campus rollout',
		aspect: 'aspect-[4/3]'
	},
	{
		kind: 'image',
		id: 'm8',
		image: oneSchoolCommunity,
		alt: 'Students and teachers in a school community',
		title: 'The whole school, connected',
		category: 'Featured',
		meta: 'Community day',
		aspect: 'aspect-[16/9]'
	}
];

export const masonryImages: MasonryImageItem[] = imageItems;

export const masonryItems: MasonryItem[] = [
	imageItems[0],
	{
		kind: 'quote',
		id: 'q1',
		quote: 'Every child deserves to learn in a system that keeps up with them.',
		attribution: 'Head teacher, Uniontown'
	},
	imageItems[1],
	{
		kind: 'text',
		id: 't1',
		category: 'Essay',
		title: 'Why one identity matters',
		body: 'A single YOUreka identity removes the friction of signing in everywhere — so learning, care and payments can focus on the person, not the password.',
		meta: '4 min read'
	},
	imageItems[2],
	imageItems[3],
	{
		kind: 'stat',
		id: 's1',
		value: '4',
		label: 'YOUreka products',
		meta: 'One identity, everywhere'
	},
	imageItems[4],
	imageItems[5],
	{
		kind: 'quote',
		id: 'q2',
		quote: 'The clinic runs smoother when the whole care team shares one view of the day.',
		attribution: 'Practice manager, Riverside Clinic'
	},
	imageItems[6],
	imageItems[7]
];
