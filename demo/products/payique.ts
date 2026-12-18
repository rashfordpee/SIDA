import { WandSparkles } from '@lucide/svelte';
import type { ProductConfig, NavGroup, HotAction, InfoNetItem } from '$lib/sida/config/types';

export const payiqueNav: NavGroup[] = [
	{
		id: 'payique-overview',
		label: 'Overview',
		items: [{ id: 'home', label: 'Home', icon: 'home' }]
	},
	{
		id: 'payique-money',
		label: 'Money',
		items: [
			{ id: 'Payments', label: 'Payments', icon: 'send-horizontal', badge: 1 },
			{ id: 'payment-requests', label: 'Payment Requests', icon: 'arrow-left-right' },
			{ id: 'transactions', label: 'Transactions', icon: 'wallet', pageId: 'transactions' }
		]
	},
	{
		id: 'payique-accounts',
		label: 'Accounts',
		items: [
			{ id: 'wallet', label: 'Wallet', icon: 'credit-card' },
			{ id: 'beneficiaries', label: 'Beneficiaries', icon: 'users' },
			{ id: 'receipts', label: 'Receipts', icon: 'receipt-text' }
		]
	},
	{
		id: 'payique-insight',
		label: 'Insight',
		items: [
			{ id: 'reports', label: 'Reports', icon: 'chart-no-axes-column' },
			{ id: 'administration', label: 'Administration', icon: 'settings' }
		]
	}
];

export const payiqueHotActions: HotAction[] = [
	{
		id: 'make-payment',
		label: 'Make payment',
		icon: 'send-horizontal',
		command: 'Make a payment'
	},
	{
		id: 'request-payment',
		label: 'Request payment',
		icon: 'arrow-left-right',
		command: 'Request a payment'
	},
	{
		id: 'scan-payment',
		label: 'Scan payment code',
		icon: 'scan-line',
		command: 'Scan a payment code'
	},
	{
		id: 'pending-transactions',
		label: 'Pending transactions',
		icon: 'hourglass',
		command: 'Show pending payments'
	}
];

export const payiqueInfoNet: ProductConfig['infoNet'] = {
	items: [
		{
			id: 'pay-001',
			kind: 'notice',
			headline: 'Scheduled maintenance',
			summary: 'Payments will be briefly unavailable Sunday 02:00–03:00 UTC for scheduled maintenance.',
			timestamp: 'In 2 days',
			priority: true,
			read: false
		},
		{
			id: 'pay-002',
			kind: 'alert',
			headline: 'Verify your device',
			summary: 'A new device signed in to your account. If this was not you, reset your password.',
			timestamp: '2h ago',
			priority: true,
			read: false,
			actionLabel: 'Review',
			action: 'Show pending payments'
		},
		{
			id: 'pay-003',
			kind: 'notice',
			headline: 'Receipt ready for download',
			summary: 'Your payment reference #YOU-48213 receipt is now available.',
			timestamp: 'Yesterday',
			actionLabel: 'Download receipt',
			action: 'Download a receipt'
		},
		{
			id: 'pay-004',
			kind: 'news',
			headline: 'New transfer limits available',
			summary: 'Daily transfer limits were expanded for verified members.',
			timestamp: 'Yesterday',
			read: true
		}
	],
	counts: { news: 1, notice: 2, alert: 1 }
};

export const payiqueConfig: ProductConfig = {
	id: 'payique',
	name: 'PayIQue',
	monogram: 'P',
	accentLabel: 'Green accent',
	accent: {
		accent: '#0d7c43',
		accentHover: '#0b6b3a',
		accentActive: '#095b31',
		accentSubtle: '#e4f5ec',
		accentBorder: '#a9ddc0',
		accentText: '#0c7742',
		accentContrast: '#ffffff',
		accentSubtle40: 'rgba(228, 245, 236, 0.4)',
		dark: {
			subtle: '#11331f',
			border: '#1f5a38',
			text: '#5fd38f',
			subtle40: 'rgba(17, 51, 31, 0.4)'
		}
	},
	brand: 'PayIQue, a YOUreka product',
	tagline: 'Payments and financial services',
	members: 12840,
	logo: WandSparkles,
	navigation: payiqueNav,
	hotActions: payiqueHotActions,
	infoNet: payiqueInfoNet
};