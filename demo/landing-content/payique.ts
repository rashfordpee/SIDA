import type { LandingContent } from '$lib/sida/landing/content/types';
import { authRedirectFaq } from '$lib/sida/landing/content/shared';

const base = '/landing/payique';

export const payiqueContent: LandingContent = {
	product: 'payique',
	name: 'PayIQue',
	monogram: 'P',
	brand: 'PayIQue, a YOUreka product',
	byline: 'by YOUreka',
	accentClass: 'sida-product-payique',
	nav: {
		destinations: [
			{ id: 'about', label: 'About' },
			{ id: 'services', label: 'Services' },
			{ id: 'info', label: 'Info' }
		],
		signIn: { label: 'Sign in', href: '/?launch=payique', variant: 'ghost' },
		getStarted: { label: 'Get started', href: '/?launch=payique', variant: 'primary' }
	},
	hero: {
		title: 'Payments, made simple.',
		description:
			'Send money, request payments, and manage your wallet from one shared YOUreka command centre, with every step tracked and every payment recorded.',
		primaryCta: { label: 'Get started', href: '/?launch=payique', variant: 'primary' },
		secondaryCta: { label: 'Contact us', href: `${base}/contact`, variant: 'secondary' },
		media: {
			mode: 'carousel',
			aspect: 'aspect-[4/3] md:aspect-[16/10]',
			slides: [
				{
					id: 'send',
					heading: 'Payments, made simple.',
					copy: 'Send money to a beneficiary or raise a request in a few steps, without switching tools or waiting on follow-ups.',
					cta: { label: 'Get started', href: '/?launch=payique', variant: 'primary' },
					media: {
						src: 'payique-mobile-workspace-01',
						alt: 'PayIQue mobile payment workspace'
					}
				},
				{
					id: 'track',
					heading: 'Track every request.',
					copy: 'Follow each payment from initiation to completion, and approve anything that needs your sign-off with one action.',
					cta: { label: 'Explore services', href: `${base}/services`, variant: 'secondary' },
					media: {
						src: 'payique-customer-counter-02',
						alt: 'PayIQue payment request tracking'
					}
				},
				{
					id: 'history',
					heading: 'A clear transaction history.',
					copy: 'Every payment is recorded automatically with its reference, date and status, so the record stays accurate and easy to search.',
					cta: { label: 'About PayIQue', href: `${base}/about`, variant: 'secondary' },
					media: {
						src: 'payique-receipt-review-03',
						alt: 'PayIQue receipt and transaction history'
					}
				}
			]
		},
		mobileMediaPosition: 'before-copy',
	},
	trust: {
		items: [
			{ value: '—', label: 'Active users', metric: 'activeUsers' },
			{ value: '—', label: 'Transactions completed', metric: 'transactionsCompleted' },
			{ value: '—', label: 'Transaction value processed', metric: 'transactionValue' },
			{ value: '—', label: 'Institutions using PayIQue', metric: 'institutions' }
		]
	},
	pages: [
		{
			id: 'about',
			label: 'About',
			title: 'About PayIQue',
			description: 'Payments and financial services, built on one YOUreka identity.',
			body: [
				'PayIQue brings payments and financial services together in one shared command centre. Send money, request payments, and manage your wallet without switching between tools.',
				'Every product shares the same YOUreka identity and design language, so what you learn in PayIQue carries across every YOUreka product.'
			]
		},
		{
			id: 'services',
			label: 'Services',
			title: 'PayIQue services',
			description: 'Large, focused workflows instead of a long list of small features.',
			body: [
				'Make and request payments — send money to a beneficiary or raise a request in a few steps, and the command centre finds the right workflow.',
				'Track payment requests and approve them with a single action, then keep a clear transaction history with receipts ready to re-download.'
			]
		},
		{
			id: 'info',
			label: 'Info',
			title: 'How PayIQue works',
			description: 'One command centre for all your payments.',
			body: [
				'Sign in once with your YOUreka identity and your balances, accounts and history are ready in one place.',
				'Your data stays yours — you choose what each product may access.'
			]
		},
		{
			id: 'contact',
			label: 'Contact',
			title: 'Contact PayIQue',
			description: 'We are happy to help.',
			body: [
				'Reach the PayIQue support team for help with payments, requests or your account.',
				'Support is available through the help centre.'
			]
		},
		{
			id: 'faq',
			label: 'FAQ',
			title: 'Frequently asked questions',
			description: 'Quick answers about using PayIQue.',
			accordion: true,
			body: [
				'Find answers to the questions we hear most often about signing in, sending money and managing your wallet.'
			],
			sections: [
				{
					heading: 'How do I sign in?',
					body: [
						'Sign in once with your YOUreka identity. Your balances, accounts and history are then ready in one place, and the same sign-in works across every YOUreka product.'
					]
				},
				authRedirectFaq,
				{
					heading: 'Are my payments encrypted?',
					body: [
						'Payments and your wallet are protected with end-to-end encryption, so transaction details stay private as they move between you and the person you are paying.'
					]
				},
				{
					heading: 'How do I send money or request a payment?',
					body: [
						'Choose a beneficiary or raise a request from the command centre. The right workflow opens automatically, and every step is tracked until the payment is complete.'
					]
				},
				{
					heading: 'Where can I find receipts?',
					body: [
						'Every payment is recorded automatically with its reference, date and status. Receipts are kept in your transaction history and are ready to re-download at any time.'
					]
				}
			]
		},
		{
			id: 'help-centre',
			label: 'Help Centre',
			title: 'Help Centre',
			description: 'Support for PayIQue, whenever you need it.',
			body: [
				'Reach the PayIQue support team for help with payments, requests or your account. Most questions are answered in the FAQ, and the team is available through the help centre.'
			],
			sections: [
				{
					heading: 'Getting started',
					body: [
						'Sign in with your YOUreka identity and your balances, accounts and history are ready in one place. Choose Send money or Request payment from the command centre to begin.'
					]
				},
				{
					heading: 'Account & sign-in',
					body: [
						'Manage your YOUreka identity once and it applies across every product. If you have trouble signing in, check your identity details before contacting support.'
					]
				},
				{
					heading: 'Payments & receipts',
					body: [
						'Follow each payment from initiation to completion, and approve anything that needs your sign-off with one action. Receipts are available from your transaction history.'
					]
				},
				{
					heading: 'Contact support',
					body: [
						'The support team is available through the help centre. Include the payment reference and date so we can resolve your question faster.'
					]
				}
			]
		},
		{
			id: 'privacy',
			label: 'Privacy',
			title: 'Privacy',
			description: 'How PayIQue handles your data.',
			body: [
				'Your data stays yours. PayIQue is built on one YOUreka identity, and you choose what each product may access.'
			],
			sections: [
				{
					heading: 'What we collect',
					body: [
						'PayIQue works with the identity, balances, accounts and payment history attached to your YOUreka profile. We only ask for the data needed to run the service.'
					]
				},
				{
					heading: 'How data is used',
					body: [
						'Your data is used to complete payments, maintain your history and keep the service running. Payments are encrypted end to end so transaction details stay private.'
					]
				},
				{
					heading: 'Your control',
					body: [
						'You choose what PayIQue may access from your YOUreka profile, and you can change that choice at any time.'
					]
				},
				{
					heading: 'Retention',
					body: [
						'Transaction history is kept while your account is active. You can ask for a copy of your data or request deletion through the help centre.'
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
			description: 'The terms that apply when you use PayIQue.',
			body: [
				'By using PayIQue you agree to these terms. They are written in plain language so it is clear what to expect from the service and from you.'
			],
			sections: [
				{
					heading: 'Using the service',
					body: [
						'PayIQue lets you send money, request payments and manage your wallet from one command centre. Use it only for lawful transactions and only with funds you are authorised to move.'
					]
				},
				{
					heading: 'Your responsibilities',
					body: [
						'Keep your YOUreka identity secure and only act on your own account. You are responsible for the payments you send and the requests you approve.'
					]
				},
				{
					heading: 'Our service',
					body: [
						'We work to keep the service available and accurate, but payment execution depends on the receiving bank or provider. We are not responsible for delays outside our control.'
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
			description: 'What is and is not acceptable when using PayIQue.',
			body: [
				'This policy keeps PayIQue safe for everyone. It explains the acceptable use of the service and what happens when those rules are not followed.'
			],
			sections: [
				{
					heading: 'Permitted use',
					body: [
						'Use PayIQue for your own lawful payments, requests and wallet management, and for payments you are authorised to make on behalf of your organisation.'
					]
				},
				{
					heading: 'Prohibited use',
					body: [
						'Do not use the service for fraud, money laundering or any unlawful purpose. Do not attempt to access another account, or to tamper with payment records.'
					]
				},
				{
					heading: 'Monitoring',
					body: ['Payment activity is monitored to detect suspicious behaviour. Anything unusual may be paused pending review.']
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