const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });

export function formatNaira(amount: number): string {
	return naira.format(amount);
}
