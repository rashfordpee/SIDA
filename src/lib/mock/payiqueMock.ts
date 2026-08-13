export interface PayIQueTransaction {
	id: string;
	reference: string;
	beneficiary: string;
	counterparty: string;
	amount: number;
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
		beneficiary: 'Lagos Industrial Suppliers',
		counterparty: 'Trans 2 #48213',
		amount: 4250,
		status: 'pending',
		date: 'Today, 09:41',
		purpose: 'Supplier invoice INV-2201'
	},
	{
		id: 't2',
		reference: 'YOU-48192',
		beneficiary: 'Adebayo O.',
		counterparty: 'Personal',
		amount: 850,
		status: 'confirmed',
		date: 'Yesterday',
		purpose: 'Remittance'
	},
	{
		id: 't3',
		reference: 'YOU-48140',
		beneficiary: 'Lekki Design Studio',
		counterparty: 'Trans 7',
		amount: 12400,
		status: 'confirmed',
		date: 'Mon, 08:05',
		purpose: 'Invoice 88-D'
	},
	{
		id: 't4',
		reference: 'YOU-48088',
		beneficiary: 'Ngozi Okonkwo',
		counterparty: 'Personal',
		amount: 320,
		status: 'failed',
		date: 'Sun, 14:22',
		purpose: 'Refund adjustment'
	}
];

export const payBeneficiaries: PayIQueBeneficiary[] = [
	{ id: 'b1', name: 'Lagos Industrial Suppliers', account: '••• 8241', bank: 'Zenith', favorite: true },
	{ id: 'b2', name: 'Adebayo Osho', account: '••• 3390', bank: 'GTBank', favorite: true },
	{ id: 'b3', name: 'Lekki Design Studio', account: '••• 7712', bank: 'First Bank', favorite: false },
	{ id: 'b4', name: 'Abuja Food Mart', account: '••• 2401', bank: 'Access Bank', favorite: false }
];

export const fxRate: FxQuote = {
	from: 'USD',
	to: 'NGN',
	rate: 1500,
	expiresMin: 7
};