import type { LandingContent } from '$lib/sida/landing/content/types';
import { authRedirectFaq } from '$lib/sida/landing/content/shared';

const base = '/landing/cliniqx';

export const cliniqxContent: LandingContent = {
	product: 'cliniqx',
	name: 'ClinIQx',
	monogram: 'C',
	brand: 'ClinIQx, a YOUreka product',
	byline: 'by YOUreka',
	accentClass: 'sida-product-cliniqx',
	nav: {
		destinations: [
			{ id: 'about', label: 'About' },
			{ id: 'services', label: 'Services' },
			{ id: 'info', label: 'Info' }
		],
		extra: [{ label: 'Feature', href: '#feature' }],
		signIn: { label: 'Sign in', href: '/?launch=cliniqx', variant: 'ghost' },
		getStarted: { label: 'Get started', href: '/?launch=cliniqx', variant: 'primary' }
	},
	hero: {
		title: 'Care coordination, simplified.',
		description:
			'Book appointments, find patients, and manage records from one shared YOUreka command centre, so the whole care team always works from the same view of the day.',
		copyPosition: 'lower',
		primaryCta: { label: 'Get started', href: '/?launch=cliniqx', variant: 'primary' },
		secondaryCta: { label: 'Contact us', href: `${base}/contact`, variant: 'secondary' },
		media: {
			mode: 'image',
			aspect: 'aspect-[4/3] md:aspect-[16/10]',
			image: {
				src: 'cliniqx-care-team-reception-01',
				alt: 'ClinIQx care team together at reception'
			}
		},
		mobileMediaPosition: 'before-copy',
	},
	trust: {
		items: [
			{ value: '20', label: 'Active facilities', metric: 'activeFacilities' },
			{ value: '69', label: 'Care professionals', metric: 'careProfessionals' },
			{ value: '400', label: 'Patient encounters handled', metric: 'encounters' },
			{ value: '15', label: 'Locations served', metric: 'locations' }
		]
	},
	pages: [
		{
			id: 'about',
			label: 'About',
			title: 'About ClinIQx',
			description: 'Health and clinical services, built on one YOUreka identity.',
			body: [
				'ClinIQx keeps appointments, patients and records together in one shared command centre, so the care team always works from the same view.',
				'Every product shares the same YOUreka identity and design language, so what you learn in ClinIQx carries across every YOUreka product.'
			]
		},
		{
			id: 'services',
			label: 'Services',
			title: 'ClinIQx services',
			description: 'Large, focused workflows instead of a long list of small features.',
			body: [
				'Book appointments — choose a service and a time, and the command centre turns your request into a booking.',
				'See the whole day at a glance, find patient records before the visit begins, and keep billing and claims on track from one place.'
			]
		},
		{
			id: 'info',
			label: 'Info',
			title: 'How ClinIQx works',
			description: 'One command centre for the whole care team.',
			body: [
				'Sign in once with your YOUreka identity and the day, schedule and records are ready in one place.',
				'Clinical data is handled with care — you choose who in the care team may see a record.'
			]
		},
		{
			id: 'contact',
			label: 'Contact',
			title: 'Contact ClinIQx',
			description: 'We are happy to help.',
			body: [
				'Reach the ClinIQx support team for help with appointments, records or billing.',
				'Support is available through the help centre.'
			]
		},
		{
			id: 'faq',
			label: 'FAQ',
			title: 'Frequently asked questions',
			description: 'Quick answers about using ClinIQx.',
			accordion: true,
			body: [
				'Find answers to the questions we hear most often about records, bookings and how the care team works together.'
			],
			sections: [
				{
					heading: 'How do I sign in?',
					body: [
						'Sign in once with your YOUreka identity. The day, schedule and records are then ready in one place for the whole care team.'
					]
				},
				authRedirectFaq,
				{
					heading: 'Who can see a patient record?',
					body: [
						'You choose who in the care team may see a record. Access is granted deliberately, and clinical data is handled with care.'
					]
				},
				{
					heading: 'How do I book an appointment?',
					body: [
						'Choose a service and a time, and the command centre turns your request into a booking for the whole team to see.'
					]
				},
				{
					heading: 'Are records protected?',
					body: [
						'Clinical data stays in your control under strict privacy standards, and only the people you choose can access a record.'
					]
				}
			]
		},
		{
			id: 'help-centre',
			label: 'Help Centre',
			title: 'Help Centre',
			description: 'Support for ClinIQx, whenever you need it.',
			body: [
				'Reach the ClinIQx support team for help with appointments, records or billing. Most questions are answered in the FAQ, and the team is available through the help centre.'
			],
			sections: [
				{
					heading: 'Getting started',
					body: [
						'Sign in with your YOUreka identity and the day, schedule and records are ready in one place. Start by booking an appointment or checking the day at a glance.'
					]
				},
				{
					heading: 'Account & sign-in',
					body: [
						'Manage your YOUreka identity once and it applies across every product. If you have trouble signing in, check your identity details before contacting support.'
					]
				},
				{
					heading: 'Records & bookings',
					body: [
						'Find patient records before the visit begins, and see the whole day at a glance. Billing and claims stay on track from one place.'
					]
				},
				{
					heading: 'Contact support',
					body: [
						'The support team is available through the help centre. Include the patient reference or booking date so we can resolve your question faster.'
					]
				}
			]
		},
		{
			id: 'privacy',
			label: 'Privacy',
			title: 'Privacy',
			description: 'How ClinIQx handles your data.',
			body: [
				'Patient and clinical data stays in your control. ClinIQx is built on one YOUreka identity, and you choose who in the care team may see a record.'
			],
			sections: [
				{
					heading: 'What we collect',
					body: [
						'ClinIQx works with the appointments, patient records and billing information attached to your YOUreka profile. We only ask for the data needed to run the service.'
					]
				},
				{
					heading: 'How data is used',
					body: [
						'Your data is used to coordinate care, keep records current and run the service. Clinical data is handled under strict privacy standards.'
					]
				},
				{
					heading: 'Your control',
					body: [
						'You choose who in the care team may see a record, and you can change that choice at any time.'
					]
				},
				{
					heading: 'Retention',
					body: [
						'Records are kept while your account is active and as long as clinical standards require. You can ask for a copy of your data or request deletion through the help centre.'
					]
				},
				{
					heading: 'Questions',
					body: ['If you have questions about your data, reach the support team through the help centre.']
				}
			]
		},
		{
			id: 'terms',
			label: 'Terms',
			title: 'Terms of use',
			description: 'The terms that apply when you use ClinIQx.',
			body: [
				'By using ClinIQx you agree to these terms. They are written in plain language so it is clear what to expect from the service and from you.'
			],
			sections: [
				{
					heading: 'Using the service',
					body: [
						'ClinIQx lets the care team book appointments, find patients and manage records from one command centre. Use it only for legitimate care coordination.'
					]
				},
				{
					heading: 'Your responsibilities',
					body: [
						'Keep your YOUreka identity secure and respect the privacy of every patient. Only access records you are authorised to see.'
					]
				},
				{
					heading: 'Our service',
					body: [
						'We work to keep the service available and accurate, but care decisions remain the responsibility of the care team.'
					]
				},
				{
					heading: 'Changes',
					body: [
						'We may update these terms from time to time. Continued use of the service after a change means you accept the updated terms.'
					]
				},
				{
					heading: 'Contact',
					body: ['Questions about these terms can be sent through the help centre.']
				}
			]
		},
		{
			id: 'usage-policy',
			label: 'Usage Policy',
			title: 'Usage Policy',
			description: 'What is and is not acceptable when using ClinIQx.',
			body: [
				'This policy keeps ClinIQx safe for everyone. It explains the acceptable use of the service and what happens when those rules are not followed.'
			],
			sections: [
				{
					heading: 'Permitted use',
					body: [
						'Use ClinIQx for legitimate care coordination — booking appointments, finding patients and managing records for the people you care for.'
					]
				},
				{
					heading: 'Prohibited use',
					body: [
						'Do not access records you are not authorised to see, share clinical data without permission, or use the service for anything unlawful.'
					]
				},
				{
					heading: 'Monitoring',
					body: ['Access to records is monitored to detect misuse. Anything unusual may be paused pending review.']
				},
				{
					heading: 'Enforcement',
					body: [
						'Breaches of this policy may lead to restricted access or account closure, and may be reported to the relevant authorities.'
					]
				}
			]
		}
	],
	footer: {
		columns: [
			{
				title: 'Help',
				links: [
					{ label: 'FAQ', href: `${base}/faq` },
					{ label: 'Help Centre', href: `${base}/help-centre` }
				]
			},
			{
				title: 'Legal',
				links: [
					{ label: 'Privacy', href: `${base}/privacy` },
					{ label: 'Terms', href: `${base}/terms` },
					{ label: 'Usage Policy', href: `${base}/usage-policy` }
				]
			}
		]
	}
};