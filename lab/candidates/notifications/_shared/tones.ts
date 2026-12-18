import { Check, Info, TriangleAlert, CircleAlert } from '@lucide/svelte';

export type LabToastTone = 'success' | 'information' | 'warning' | 'danger' | 'neutral';

export interface ToastToneSpec {
	text: string;
	bg: string;
	bar: string;
	border: string;
	Icon: any;
}

export const labToastTones: Record<LabToastTone, ToastToneSpec> = {
	success: {
		text: 'text-success',
		bg: 'bg-success-subtle',
		bar: 'bg-success',
		border: 'border-success',
		Icon: Check
	},
	information: {
		text: 'text-information',
		bg: 'bg-information-subtle',
		bar: 'bg-information',
		border: 'border-information',
		Icon: Info
	},
	warning: {
		text: 'text-warning',
		bg: 'bg-warning-subtle',
		bar: 'bg-warning',
		border: 'border-warning',
		Icon: TriangleAlert
	},
	danger: {
		text: 'text-danger',
		bg: 'bg-danger-subtle',
		bar: 'bg-danger',
		border: 'border-danger',
		Icon: CircleAlert
	},
	neutral: {
		text: 'text-ink-tertiary',
		bg: 'bg-elevated',
		bar: 'bg-ink-tertiary',
		border: 'border-line-default',
		Icon: Info
	}
};