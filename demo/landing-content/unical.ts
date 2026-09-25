import type { LandingContent } from '$lib/sida/landing/content/types';
import { authRedirectFaq } from '$lib/sida/landing/content/shared';

const base = '/landing/unical';

export const unicalContent: LandingContent = {
	product: 'unical',
	name: 'UNICAL IDID',
	monogram: 'U',
	brand: 'UNICAL IDID, a YOUreka product',
	byline: 'by YOUreka',
	accentClass: 'sida-product-unical',
	nav: {
		destinations: [
			{ id: 'about', label: 'About' },
			{ id: 'services', label: 'Services' },
			{ id: 'hall-of-fame', label: 'Hall of Fame' },
			{ id: 'info', label: 'Info' }
		],
		signIn: { label: 'Sign in', href: '/?launch=unical', variant: 'ghost' },
		getStarted: { label: 'Get started', href: '/?launch=unical', variant: 'primary' }
	},
	hero: {
		title: 'One UNICAL ID. Everything connected.',
		description:
			'Access academic services, campus resources and everyday university services through one shared UNICAL IDID experience.',
		primaryCta: { label: 'Get started', href: '/?launch=unical', variant: 'primary' },
		secondaryCta: { label: 'Explore services', href: `${base}/services`, variant: 'secondary' },
		media: {
			mode: 'carousel',
			aspect: 'aspect-[4/3] md:aspect-[16/10]',
			slides: [
				{
					id: 'identity',
					heading: 'One UNICAL ID. Everything connected.',
					copy: 'Access academic services, campus resources and everyday university services through one shared UNICAL IDID experience.',
					cta: { label: 'Get started', href: '/?launch=unical', variant: 'primary' },
					media: {
						src: 'unical-idid-identity',
						alt: 'UNICAL IDID one identity connecting academic and campus services'
					}
				},
				{
					id: 'campus',
					heading: 'Your UNICAL life, in one place.',
					copy: 'Connect to the services, information and resources you need across the University of Calabar with one shared digital identity.',
					cta: { label: 'Explore services', href: `${base}/services`, variant: 'secondary' },
					media: {
						src: 'unical-idid-campus',
						alt: 'UNICAL IDID bringing university life together in one place'
					}
				},
				{
					id: 'everywhere',
					heading: 'One identity. Every UNICAL service.',
					copy: 'Move between academic, administrative and campus services without starting over each time.',
					cta: { label: 'Explore services', href: `${base}/services`, variant: 'secondary' },
					media: {
						src: 'unical-idid-everywhere',
						alt: 'UNICAL IDID one identity across every university service'
					}
				}
			]
		},
		mobileMediaPosition: 'before-copy',
	},
	trust: {
		items: [
			{ value: '—', label: 'Verified profiles', metric: 'verifiedProfiles' },
			{ value: '—', label: 'User categories', metric: 'userCategories' },
			{ value: '—', label: 'Service clusters', metric: 'serviceClusters' },
			{ value: '—', label: 'Active users', metric: 'activeUsers' }
		]
	},
	pages: [
		{
			id: 'about',
			label: 'About',
			title: 'About UNICAL IDID',
			description: 'The University of Calabar digital identity, built on one YOUreka identity.',
			body: [
				'UNICAL IDID connects the services, information and resources across the University of Calabar through one shared digital identity.',
				'Every product shares the same YOUreka identity and design language, so what you learn in UNICAL IDID carries across every YOUreka product.'
			]
		},
		{
			id: 'services',
			label: 'Services',
			title: 'UNICAL IDID services',
			description: 'Large, focused service areas instead of a long list of small features.',
			body: [
				'Sign in once and move between academic, administrative and everyday campus services without starting over each time.'
			],
			tabs: [
				{
					id: 'academic',
					label: 'Academic Services',
					sections: [
						{
							heading: 'Course Registration',
							body: [
								'Register for courses under one identity, without repeating your details for every faculty or department.'
							]
						},
						{
							heading: 'Timetable',
							body: ['Access your course timetable across classes, rooms and lecturers in one place.']
						},
						{
							heading: 'Results',
							body: ['See published results attached to your identity, with your record kept in one place.']
						},
						{
							heading: 'Transcript Requests',
							body: ['Request and track transcript requests without starting over at each point.']
						},
						{
							heading: 'Learning Resources',
							body: ['Connect to the learning resources available to you across the university.']
						}
					]
				},
				{
					id: 'non-academic',
					label: 'Non-Academic Services',
					sections: [
						{
							heading: 'Payments',
							body: ['Pay university fees and charges through a connected payment experience.']
						},
						{
							heading: 'Health Services',
							body: ['Reach campus health services with your identity already recognised.']
						},
						{
							heading: 'Events',
							body: ['Find and join campus events, from academic talks to student activities.']
						},
						{
							heading: 'Campus Business',
							body: ['Connect with businesses and services operating on and around campus.']
						},
						{
							heading: 'Help Desk',
							body: ['Raise and track requests for help with your account or any connected service.']
						},
						{
							heading: 'Emergency Support',
							body: ['Reach the university’s emergency support channels when you need them.']
						}
					]
				}
			]
		},
		{
			id: 'hall-of-fame',
			label: 'Hall of Fame',
			title: 'UNICAL IDID Hall of Fame',
			description: 'A place for recognised members of the UNICAL community.',
			body: [
				'The Hall of Fame celebrates members recognised for contributions to the university community.',
				'Recognised members will be listed here as the community grows.'
			]
		},
		{
			id: 'info',
			label: 'Info',
			title: 'How UNICAL IDID works',
			description: 'One digital identity for everything at the University of Calabar.',
			body: [
				'Sign in once with your YOUreka identity and the services, information and resources you need are ready in one place.',
				'Your data stays yours — you choose what each service may access.'
			]
		},
		{
			id: 'contact',
			label: 'Contact',
			title: 'Contact UNICAL IDID',
			description: 'We are happy to help.',
			body: [
				'Reach the UNICAL IDID support team for help with your digital identity or any connected service.',
				'Support is available through the help centre.'
			]
		},
		{
			id: 'faq',
			label: 'FAQ',
			title: 'Frequently asked questions',
			description: 'Quick answers about using UNICAL IDID.',
			accordion: true,
			body: [
				'Find answers to the questions we hear most often about signing in, connecting services and how your identity works.'
			],
			sections: [
				{
					heading: 'How do I sign in?',
					body: [
						'Sign in once with your YOUreka identity. Your UNICAL IDID profile and the services connected to it are then ready in one place.'
					]
				},
				authRedirectFaq,
				{
					heading: 'What can I access with my identity?',
					body: [
						'Your identity connects the academic, administrative and everyday campus services you use at the University of Calabar, without signing in again each time.'
					]
				},
				{
					heading: 'Is my identity data protected?',
					body: [
						'Your data stays yours. UNICAL IDID is built on one YOUreka identity, and you choose what each connected service may access.'
					]
				},
				{
					heading: 'How do I connect a service?',
					body: [
						'Choose what a service may access from your identity, and change that choice at any time. Each service shows the data it needs before you connect.'
					]
				},
				{
					heading: 'Where can I get help?',
					body: [
						'Most questions are answered in the FAQ, and the support team is available through the help centre.'
					]
				}
			]
		},
		{
			id: 'help-centre',
			label: 'Help Centre',
			title: 'Help Centre',
			description: 'Support for UNICAL IDID, whenever you need it.',
			body: [
				'Reach the UNICAL IDID support team for help with your identity or any connected service. Most questions are answered in the FAQ, and the team is available through the help centre.'
			],
			sections: [
				{
					heading: 'Getting started',
					body: [
						'Sign in with your YOUreka identity and the services, information and resources you need are ready in one place. Start by connecting the services you use.'
					]
				},
				{
					heading: 'Account & sign-in',
					body: [
						'Manage your YOUreka identity once and it applies across every product. If you have trouble signing in, check your identity details before contacting support.'
					]
				},
				{
					heading: 'Services & access',
					body: [
						'Move between academic, administrative and everyday campus services without starting over each time. You control what each service may access.'
					]
				},
				{
					heading: 'Contact support',
					body: [
						'The support team is available through the help centre. Include the service or account details so we can resolve your question faster.'
					]
				}
			]
		},
		{
			id: 'privacy',
			label: 'Privacy',
			title: 'Privacy',
			description: 'How UNICAL IDID handles your data.',
			body: [
				'Your data stays yours. UNICAL IDID is built on one YOUreka identity, and you choose what each connected service may access.'
			],
			sections: [
				{
					heading: 'What we collect',
					body: [
						'UNICAL IDID works with the identity profile and service connections attached to your YOUreka account. We only ask for the data needed to run the service.'
					]
				},
				{
					heading: 'How data is used',
					body: [
						'Your data is used to recognise you across services, keep your connections working and run the service. Only the data you approve is shared with a connected service.'
					]
				},
				{
					heading: 'Your control',
					body: [
						'You choose what each service may access from your identity, and you can change that choice at any time.'
					]
				},
				{
					heading: 'Retention',
					body: [
						'Identity and service data is kept while your account is active. You can ask for a copy of your data or request deletion through the help centre.'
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
			description: 'The terms that apply when you use UNICAL IDID.',
			body: [
				'By using UNICAL IDID you agree to these terms. They are written in plain language so it is clear what to expect from the service and from you.'
			],
			sections: [
				{
					heading: 'Using the service',
					body: [
						'UNICAL IDID lets you sign in once and connect the academic, administrative and everyday campus services you use at the University of Calabar.'
					]
				},
				{
					heading: 'Your responsibilities',
					body: [
						'Keep your YOUreka identity secure and only use it for your own account. You decide which services may access your identity data.'
					]
				},
				{
					heading: 'Our service',
					body: [
						'We work to keep the service available and accurate, but connected services are provided by the university and its partners.'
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
			description: 'What is and is not acceptable when using UNICAL IDID.',
			body: [
				'This policy keeps UNICAL IDID safe for everyone. It explains the acceptable use of the service and what happens when those rules are not followed.'
			],
			sections: [
				{
					heading: 'Permitted use',
					body: [
						'Use UNICAL IDID for your own identity and for the services you are entitled to as a member of the university community.'
					]
				},
				{
					heading: 'Prohibited use',
					body: [
						'Do not use the service to impersonate another member, to access a service you are not entitled to, or for any unlawful purpose.'
					]
				},
				{
					heading: 'Monitoring',
					body: ['Identity and service activity is monitored to detect misuse. Anything unusual may be paused pending review.']
				},
				{
					heading: 'Enforcement',
					body: [
						'Breaches of this policy may lead to restricted access or account closure, and may be reported to the university or relevant authorities.'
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
