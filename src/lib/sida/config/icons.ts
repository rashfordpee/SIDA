import type { IconComponent } from './types';

// iconRegistry available to components via $lib/sida/config

import {
	House,
	CreditCard,
	SendHorizontal,
	ArrowLeftRight,
	Wallet,
	Users,
	ReceiptText,
	ChartNoAxesColumn,
	Settings,
	ScanLine,
	FileDown,
	Hourglass,
	CalendarDays,
	PersonStanding,
	HeartPulse,
	Stethoscope,
	Building2,
	ClipboardList,
	CalendarClock,
	Bug,
	Megaphone,
	ShieldAlert,
	Lock,
	ShieldCheck,
	FingerprintPattern,
	UserCheck,
	ArrowRight
} from '@lucide/svelte';

export const iconRegistry: Record<string, IconComponent> = {
	home: House,
	'credit-card': CreditCard,
	'send-horizontal': SendHorizontal,
	'arrow-left-right': ArrowLeftRight,
	wallet: Wallet,
	users: Users,
	'receipt-text': ReceiptText,
	'chart-no-axes-column': ChartNoAxesColumn,
	settings: Settings,
	'scan-line': ScanLine,
	'file-down': FileDown,
	hourglass: Hourglass,
	'calendar-days': CalendarDays,
	'person-standing': PersonStanding,
	'heart-pulse': HeartPulse,
	stethoscope: Stethoscope,
	building: Building2,
	'clipboard-list': ClipboardList,
	'calendar-clock': CalendarClock,
	bug: Bug,
	megaphone: Megaphone,
	'shield-alert': ShieldAlert,
	lock: Lock,
	'shield-check': ShieldCheck,
	fingerprint: FingerprintPattern,
	'user-check': UserCheck,
	'arrow-right': ArrowRight
};

export function iconFor(name: string): IconComponent {
	return iconRegistry[name] ?? House;
}

/** Sorted registry names for author-facing pickers (form dropdowns). */
export function iconNames(): string[] {
	return Object.keys(iconRegistry).sort();
}