import type { IconComponent } from './types';

// iconRegistry available to components via $lib/sida/config

import {
	Home,
	CreditCard,
	SendHorizonal,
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
	Fingerprint,
	UserCheck,
	ArrowRight
} from 'lucide-svelte';

export const iconRegistry: Record<string, IconComponent> = {
	home: Home,
	'credit-card': CreditCard,
	'send-horizonal': SendHorizonal,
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
	fingerprint: Fingerprint,
	'user-check': UserCheck,
	'arrow-right': ArrowRight
};

export function iconFor(name: string): IconComponent {
	return iconRegistry[name] ?? Home;
}