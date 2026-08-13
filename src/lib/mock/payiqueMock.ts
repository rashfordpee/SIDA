export interface PayIQueTransaction {
	id: string;
	reference: string;
	beneficiary: string;
	counterparty: string;
	amount: string;
	currency: 'R' | 'USD' | 'EUR';
	status: 'confirmed' | 'pending' | 'failed';
	date: string;
	purpose: string;
}

export interface PayIQueBeneficiary {
	id: string;
	name: string;
	account: string;
	bank: string;
	favorite: boolean;
}

export interface FxQuote {
	from: string;
	to: string;
	rate: number;
	expiresMin: number;
}

export const payiqueTransactions: PayIQueTransaction[] = [
	{
		id: 't1',
		reference: 'YOU-48213',
		beneficiary: 'Kwanda Suppliers',
		counterparty: 'Trans 2 #48213',
		amount: '4 250.00',
		currency: 'R',
		status: 'pending',
		date: 'Today, 09:41',
		purpose: 'Supplier invoice INV-2201'
	},
	{
		id: 't2',
		reference: 'YOU-48192',
		beneficiary: 'Thandi M.',
		counterparty: 'Personal',
		amount: '850.00',
		currency: 'R',
		status: 'confirmed',
		date: 'Yesterday',
		purpose: 'Remittance'
	},
	{
		id: 't3',
		reference: 'YOU-48140',
		beneficiary: 'Novo Design Studio',
		counterparty: 'Trans 7',
		amount: '12 400.00',
		currency: 'R',
		status: 'confirmed',
		date: 'Mon, 08:05',
		purpose: 'Invoice 88-D'
	},
	{
		id: 't4',
		reference: 'YOU-48088',
		beneficiary: 'Lerato Khumalo',
		counterparty: 'Personal',
		amount: '320.00',
		currency: 'R',
		status: 'failed',
		date: 'Sun, 14:22',
		purpose: 'Refund adjustment'
	}
];

export const payBeneficiaries: PayIQueBeneficiary[] = [
	{ id: 'b1', name: 'Kwanda Suppliers', account: '••• 8241', bank: 'First Republic', favorite: true },
	{ id: 'b2', name: 'Thandiwe Mokoena', account: '••• 3390', bank: 'Aura Bank', favorite: true },
	{ id: 'b3', name: 'Novo Design Studio', account: '••• 7712', bank: 'Zenith', favorite: false },
	{ id: 'b4', name: 'Cape Coffee Collective', account: '••• 2401', bank: 'Aura Bank', favorite: false }
];

export const fxRate: FxQuote = {
	from: 'USD',
	to: 'R',
	rate: 18.72,
	expiresMin: 7
};