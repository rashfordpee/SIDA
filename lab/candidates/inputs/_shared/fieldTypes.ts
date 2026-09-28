export type FieldKind =
	| 'text'
	| 'textarea'
	| 'password'
	| 'search'
	| 'number'
	| 'select'
	| 'combobox'
	| 'date'
	| 'pin'
	| 'file';

export type FieldVariant = 'floating-restrained' | 'floating-strong' | 'external' | 'filled';

export interface FieldOption {
	value: string;
	label: string;
	disabled?: boolean;
}

export interface FieldProps {
	variant: FieldVariant;
	kind?: FieldKind;
	label: string;
	value?: string;
	placeholder?: string;
	helper?: string;
	error?: string;
	/** short explainer shown in an Info tooltip beside the label; unset = no visual change */
	hint?: string;
	optional?: boolean;
	required?: boolean;
	disabled?: boolean;
	prefix?: string;
	suffix?: string;
	options?: FieldOption[];
	rows?: number;
	class?: string;
	/** lab demo control: force the floating/focused presentation */
	showFocus?: boolean;
	/** fired when the inner control loses focus (validation hook) */
	onBlur?: () => void;
	/** lab demo control: expose the inner control element (bind a ref for imperative focus) */
	elementRef?: (el: HTMLElement | null) => void;
}

export const textFieldKinds: FieldKind[] = [
	'text',
	'textarea',
	'password',
	'search',
	'number',
	'select',
	'combobox',
	'date',
	'pin',
	'file'
];