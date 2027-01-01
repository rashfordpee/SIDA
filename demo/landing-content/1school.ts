import type { LandingContent } from '$lib/sida/landing/content/types';
import { authRedirectFaq } from '$lib/sida/landing/content/shared';

const base = '/landing/1school';

// DEMO PLACEHOLDER: public YouTube sample embed, not 1School footage.
const SAMPLE_YOUTUBE_EMBED = 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ';

// 1School is a YOUreka product. It is scaffolded minimally in the authenticated
// shell (home + governance, no hot actions) so the shared redirect-to-YOUreka-Auth
// flow works uniformly with the other products.
export const oneSchoolContent: LandingContent = {
	product: '1school',
	name: '1School',
	monogram: '1',
	brand: '1School, a YOUreka product',
	byline: 'by YOUreka',
	accentClass: 'sida-product-1school',
	nav: {
		destinations: [
			{ id: 'about', label: 'About' },
			{ id: 'features', label: 'Features' },
			{ id: 'impact', label: 'Impact' }
		],
		signIn: { label: 'Sign in', href: '/?launch=1school', variant: 'ghost' },
		getStarted: { label: 'Get started', href: '/?launch=1school', variant: 'primary' }
	},
	hero: {
		title: 'Building the future of education for every child.',
		description:
			'A unified, intelligent education ecosystem designed to help every child learn, every teacher thrive, and every school excel.',
		primaryCta: { label: 'Get started', href: '/?launch=1school', variant: 'primary' },
		media: {
			mode: 'carousel',
			aspect: 'aspect-[4/3] md:aspect-[16/10]',
			slides: [
				{
					id: 'tour',
					heading: 'See 1School in action.',
					copy: 'A quick look at how 1School brings learning, teaching and school management together in one connected place.',
					cta: { label: 'Explore features', href: `${base}/features`, variant: 'secondary' },
					media: {
						src: SAMPLE_YOUTUBE_EMBED,
						title: 'Sample 1School YouTube embed'
					}
				},
				{
					id: 'future',
					heading: 'Building the future of education for every child.',
					copy: 'A unified, intelligent education ecosystem designed to help every child learn, every teacher thrive, and every school excel.',
					cta: { label: 'Get started', href: '/?launch=1school', variant: 'primary' },
					media: {
						src: '1school-teacher-students-tablet-01',
						alt: 'Teacher guiding primary-school students as they learn together on a tablet in a real classroom'
					}
				},
				{
					id: 'smart-learning',
					heading: 'Smart learning. Stronger schools.',
					copy: 'Bring smart learning, teacher support, school management and data together in one connected education experience.',
					cta: { label: 'Explore features', href: `${base}/features`, variant: 'secondary' },
					media: {
						src: '1school-teacher-students-laptop-02',
						alt: 'Teacher working with students using a laptop in a school environment'
					}
				},
				{
					id: 'trusted-inclusive',
					heading: 'Trusted, intelligent and inclusive education.',
					copy: 'Equip every child, teacher and school with the tools of tomorrow, today—built on identity, powered by intelligence and driven by impact.',
					cta: { label: 'Explore impact', href: `${base}/impact`, variant: 'secondary' },
					media: {
						src: '1school-community-learning-03',
						alt: 'Students, teacher and school leadership together in a real school-community learning environment'
					}
				}
			]
		},
		mobileMediaPosition: 'before-copy',
	},
	trust: {
		items: [
			{ value: '—', label: 'Active schools', metric: 'activeSchools' },
			{ value: '—', label: 'Students represented', metric: 'students' },
			{ value: '—', label: 'Teachers and admins active', metric: 'staffActive' },
			{ value: '—', label: 'States/LGAs represented', metric: 'regions' }
		]
	},
	pages: [
		{
			id: 'about',
			label: 'About',
			title: 'About 1School',
			description: 'A unified, intelligent education ecosystem for every child, teacher and school.',
			body: [
				'1School is a unified, intelligent education ecosystem designed to help every child learn, every teacher thrive, and every school excel.',
				'Built on one YOUreka identity and powered by intelligence, it brings learning, teacher support, school management and data together in one connected education experience.'
			]
		},
		{
			id: 'features',
			label: 'Features',
			title: '1School features',
			description: 'The capabilities that make up the 1School education ecosystem.',
			body: [
				'1School brings the essentials of a modern school together — from the classroom to the school office — in one connected experience.'
			],
			sections: [
				{
					heading: 'Smart Learning',
					body: [
						'Technology-assisted learning that adapts to each child, so every learner can progress at their own pace.'
					]
				},
				{
					heading: 'Teacher Support',
					body: [
						'Tools and support that help every teacher plan lessons, follow each learner’s progress and focus on the children in front of them.'
					]
				},
				{
					heading: 'School Management',
					body: [
						'Classes, timetables, results, fees and attendance brought together for teachers and administrators in one place.'
					]
				},
				{
					heading: 'Data & Analytics',
					body: [
						'A clear, trustworthy view of learning and school performance, so leaders can make informed decisions.'
					]
				},
				{
					heading: 'Inclusive Access',
					body: [
						'An education ecosystem designed so every school and every community can take part.'
					]
				}
			]
		},
		{
			id: 'impact',
			label: 'Impact',
			title: 'Impact',
			description: 'Why 1School exists and the outcomes it is built to support.',
			body: [
				'1School is built on identity, powered by intelligence and driven by impact. These are the outcomes it exists to support.'
			],
			sections: [
				{
					heading: 'Every child learns',
					body: [
						'1School exists so that every child — whatever their background — can learn, grow and reach their potential.'
					]
				},
				{
					heading: 'Every teacher thrives',
					body: [
						'Teachers are supported with the tools and insight they need to do their best work.'
					]
				},
				{
					heading: 'Every school excels',
					body: [
						'Schools gain a connected, manageable view of learning and operations, so they can keep getting better.'
					]
				},
				{
					heading: 'Inclusive access',
					body: [
						'The ecosystem is built to widen access, including learners and communities that have too often been left out.'
					]
				},
				{
					heading: 'Universal Basic Education',
					body: [
						'1School supports the goal of Universal Basic Education — inclusive access to quality basic education across schools and communities.'
					]
				},
				{
					heading: 'Education outcomes',
					body: [
						'Progress is measured by learning and school outcomes, not technology for its own sake. 1School is driven by impact.'
					]
				}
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
				'Find answers to the questions we hear most often about learning, teacher support, school management and data.'
			],
			sections: [
				{
					heading: 'How do I sign in?',
					body: [
						'Sign in once with your YOUreka identity. The day’s classes, results and fees are then ready in one place for parents, teachers and admin.'
					]
				},
				authRedirectFaq,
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
