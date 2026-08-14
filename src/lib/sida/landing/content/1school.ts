import type { LandingContent } from './types';
import { heroPlaceholder } from './assets';

const base = '/landing/1school';

// 1School is a future YOUreka product, scaffolded here as a landing-local
// product (not yet part of the authenticated shell registry).
export const oneSchoolContent: LandingContent = {
	product: '1school',
	name: '1School',
	monogram: '1',
	brand: '1School, a YOUreka product',
	byline: 'by YOUreka',
	accentClass: 'product-1school',
	nav: {
		destinations: [
			{ id: 'about', label: 'About' },
			{ id: 'services', label: 'Services' },
			{ id: 'info', label: 'Info' }
		],
		signIn: { label: 'Sign in', href: '/', variant: 'ghost' },
		getStarted: { label: 'Get started', href: base, variant: 'primary' }
	},
	hero: {
		title: 'School, in one place.',
		description:
			'Classes, results, fees and attendance for parents, teachers and admin, from one shared YOUreka command centre that keeps everyone on the same page.',
		primaryCta: { label: 'Get started', href: base, variant: 'primary' },
		secondaryCta: { label: 'See how it works', href: `${base}/info`, variant: 'secondary' },
		media: {
			mode: 'image',
			aspect: 'aspect-[4/3] md:aspect-[16/10]',
			image: {
				src: heroPlaceholder,
				alt: '1School school operations overview'
			}
		},
		mobileMediaPosition: 'before-copy',
	},
	pages: [
		{
			id: 'about',
			label: 'About',
			title: 'About 1School',
			description: 'Learning and school operations, built on one YOUreka identity.',
			body: [
				'1School brings classes, results, fees and attendance together in one shared command centre for parents, teachers and admin.',
				'Every product shares the same YOUreka identity and design language, so what you learn in 1School carries across every YOUreka product.'
			]
		},
		{
			id: 'services',
			label: 'Services',
			title: '1School services',
			description: 'Large, focused workflows instead of a long list of small features.',
			body: [
				'Follow today’s timetable — classes, teachers and rooms for every student and class.',
				'See term results and comments published to parents, and pay tuition and levies with receipts for every term.'
			]
		},
		{
			id: 'info',
			label: 'Info',
			title: 'How 1School works',
			description: 'One command centre for parents, teachers and admin.',
			body: [
				'Sign in once with your YOUreka identity and the day’s classes, results and fees are ready in one place.',
				'Student data is handled with care — parents choose what a school may see.'
			]
		},
		{
			id: 'contact',
			label: 'Contact',
			title: 'Contact 1School',
			description: 'We are happy to help.',
			body: [
				'Reach the 1School support team for help with classes, results or fees.',
				'Support is available through the help centre.'
			]
		},
		{
			id: 'faq',
			label: 'FAQ',
			title: 'Frequently asked questions',
			description: 'Quick answers about using 1School.',
			accordion: true,
			body: [
				'Find answers to the questions we hear most often about classes, results, fees and attendance.'
			],
			sections: [
				{
					heading: 'How do I sign in?',
					body: [
						'Sign in once with your YOUreka identity. The day’s classes, results and fees are then ready in one place for parents, teachers and admin.'
					]
				},
				{
					heading: 'Who can see student data?',
					body: [
						'Student data is handled with care — parents choose what a school may see, and access is granted deliberately.'
					]
				},
				{
					heading: 'How do I follow today’s timetable?',
					body: [
						'Classes, teachers and rooms are shown for every student and class, so everyone is on the same page for the day.'
					]
				},
				{
					heading: 'How are results shared?',
					body: [
						'Term results and comments are published to parents as they are ready, and fees and levies can be paid with receipts for every term.'
					]
				}
			]
		},
		{
			id: 'help-centre',
			label: 'Help Centre',
			title: 'Help Centre',
			description: 'Support for 1School, whenever you need it.',
			body: [
				'Reach the 1School support team for help with classes, results or fees. Most questions are answered in the FAQ, and the team is available through the help centre.'
			],
			sections: [
				{
					heading: 'Getting started',
					body: [
						'Sign in with your YOUreka identity and the day’s classes, results and fees are ready in one place. Teachers and admin can follow the timetable from the command centre.'
					]
				},
				{
					heading: 'Account & sign-in',
					body: [
						'Manage your YOUreka identity once and it applies across every product. If you have trouble signing in, check your identity details before contacting support.'
					]
				},
				{
					heading: 'Classes & fees',
					body: [
						'Follow today’s timetable, see term results published to parents, and pay tuition and levies with receipts for every term.'
					]
				},
				{
					heading: 'Contact support',
					body: [
						'The support team is available through the help centre. Include the class or student reference so we can resolve your question faster.'
					]
				}
			]
		},
		{
			id: 'privacy',
			label: 'Privacy',
			title: 'Privacy',
			description: 'How 1School handles your data.',
			body: [
				'Student data is handled with care. 1School is built on one YOUreka identity, and parents choose what a school may see.'
			],
			sections: [
				{
					heading: 'What we collect',
					body: [
						'1School works with the classes, results, fees and attendance attached to your YOUreka profile. We only ask for the data needed to run the service.'
					]
				},
				{
					heading: 'How data is used',
					body: [
						'Your data is used to keep classes, results and fees on track and to run the service. Student data is handled with care and only shared as parents allow.'
					]
				},
				{
					heading: 'Your control',
					body: [
						'Parents choose what a school may see, and you can change that choice at any time.'
					]
				},
				{
					heading: 'Retention',
					body: [
						'Records are kept while your account is active and as long as school standards require. You can ask for a copy of your data or request deletion through the help centre.'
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
			description: 'The terms that apply when you use 1School.',
			body: [
				'By using 1School you agree to these terms. They are written in plain language so it is clear what to expect from the service and from you.'
			],
			sections: [
				{
					heading: 'Using the service',
					body: [
						'1School keeps classes, results, fees and attendance together in one shared command centre for parents, teachers and admin.'
					]
				},
				{
					heading: 'Your responsibilities',
					body: [
						'Keep your YOUreka identity secure and respect the privacy of every student. Only access the data you are authorised to see.'
					]
				},
				{
					heading: 'Our service',
					body: [
						'We work to keep the service available and accurate, but teaching and care decisions remain the responsibility of the school.'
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
			description: 'What is and is not acceptable when using 1School.',
			body: [
				'This policy keeps 1School safe for everyone. It explains the acceptable use of the service and what happens when those rules are not followed.'
			],
			sections: [
				{
					heading: 'Permitted use',
					body: [
						'Use 1School for legitimate school operations — following classes, sharing results and paying fees for the students you are responsible for.'
					]
				},
				{
					heading: 'Prohibited use',
					body: [
						'Do not access student data you are not authorised to see, share records without permission, or use the service for anything unlawful.'
					]
				},
				{
					heading: 'Monitoring',
					body: ['Access to student data is monitored to detect misuse. Anything unusual may be paused pending review.']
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