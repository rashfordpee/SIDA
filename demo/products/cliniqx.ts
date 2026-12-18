import { HeartPulse } from '@lucide/svelte';
import type { ProductConfig, NavGroup, HotAction, InfoNetItem } from '$lib/sida/config/types';

export const cliniqxNav: NavGroup[] = [
	{
		id: 'cliniqx-overview',
		label: 'Overview',
		items: [{ id: 'home', label: 'Home', icon: 'home' }]
	},
	{
		id: 'cliniqx-care',
		label: 'Care',
		items: [
			{ id: 'appointments', label: 'Appointments', icon: 'calendar-days', pageId: 'appointments', badge: 1 },
			{ id: 'patients', label: 'Patients', icon: 'person-standing', pageId: 'patients' },
			{ id: 'health-records', label: 'Health Records', icon: 'heart-pulse' }
		]
	},
	{
		id: 'cliniqx-services',
		label: 'Services',
		items: [
			{ id: 'services', label: 'Services', icon: 'stethoscope' },
			{ id: 'facilities', label: 'Facilities', icon: 'building' }
		]
	},
	{
		id: 'cliniqx-operations',
		label: 'Operations',
		items: [
			{ id: 'billing', label: 'Billing', icon: 'receipt-text' },
			{ id: 'reports', label: 'Reports', icon: 'chart-no-axes-column' },
			{ id: 'administration', label: 'Administration', icon: 'settings' }
		]
	}
];

export const cliniqxHotActions: HotAction[] = [
	{
		id: 'book-appointment',
		label: 'Book appointment',
		icon: 'calendar-days',
		command: 'Book an appointment'
	},
	{
		id: 'find-patient',
		label: 'Find a patient',
		icon: 'person-standing',
		command: 'Find a patient'
	},
	{
		id: 'todays-appointments',
		label: "Today's appointments",
		icon: 'calendar-clock',
		command: "What appointments do I have today?"
	},
	{
		id: 'register-patient',
		label: 'Register a patient',
		icon: 'clipboard-list',
		command: 'Register a patient'
	}
];

export const cliniqxInfoNet: ProductConfig['infoNet'] = {
	items: [
		{
			id: 'cli-001',
			kind: 'news',
			headline: 'Service availability updated',
			summary: 'Radiology at Riverside Clinic now includes weekend slots.',
			timestamp: '30m ago',
			actionLabel: 'View services',
			action: 'Book an appointment'
		},
		{
			id: 'cli-002',
			kind: 'alert',
			headline: 'Pending approval: 4 requests',
			summary: 'Four patient appointment requests are awaiting your review.',
			timestamp: '1h ago',
			priority: true,
			read: false,
			actionLabel: 'Review requests',
			action: 'Review pending requests'
		},
		{
			id: 'cli-003',
			kind: 'notice',
			headline: 'Appointment reminder window',
			summary: 'Send reminders to the 6 patients booked for tomorrow.',
			timestamp: 'Today',
			actionLabel: 'View appointments',
			action: "What appointments do I have today?"
		},
		{
			id: 'cli-004',
			kind: 'notice',
			headline: 'Platform notice — system check',
			summary: 'Scheduled system health check Friday 23:00. No action needed.',
			timestamp: 'Today',
			read: true
		}
	],
	counts: { news: 1, notice: 2, alert: 1 }
};

export const cliniqxConfig: ProductConfig = {
	id: 'cliniqx',
	name: 'ClinIQx',
	monogram: 'C',
	accentLabel: 'Cyan accent',
	accent: {
		accent: '#1479b6',
		accentHover: '#126fa7',
		accentActive: '#0e5c8b',
		accentSubtle: '#e3f2fb',
		accentBorder: '#a8d4ee',
		accentText: '#12639c',
		accentContrast: '#ffffff',
		accentSubtle40: 'rgba(227, 242, 251, 0.4)',
		dark: {
			subtle: '#10293a',
			border: '#1b5575',
			text: '#62bdf0',
			subtle40: 'rgba(16, 41, 58, 0.4)'
		}
	},
	brand: 'ClinIQx, a YOUreka product',
	tagline: 'Health and clinical services',
	members: 3560,
	logo: HeartPulse,
	navigation: cliniqxNav,
	hotActions: cliniqxHotActions,
	infoNet: cliniqxInfoNet,
	profileFields: [
		{ label: 'Marital status', value: 'Single' },
		{ label: 'Blood group', value: 'O+' }
	]
};