export interface ClinicAppointment {
	id: string;
	patient: string;
	service: string;
	facility: string;
	date: string;
	time: string;
	status: 'confirmed' | 'tentative' | 'completed';
}

export interface CliniQxPatient {
	id: string;
	name: string;
	idNumber: string;
	careGiver: string;
	lastVisit: string;
	record: string;
}

export const cliniqxAppointments: ClinicAppointment[] = [
	{
		id: 'a1',
		patient: 'Naledi Dlamini',
		service: 'General consultation',
		facility: 'Riverside Clinic',
		date: 'Today',
		time: '14:30',
		status: 'confirmed'
	},
	{
		id: 'a2',
		patient: 'Sipho Nkosi',
		service: 'Follow-up',
		facility: 'Riverside Clinic',
		date: 'Today',
		time: '16:00',
		status: 'confirmed'
	},
	{
		id: 'a3',
		patient: 'Amara Obi',
		service: 'Radiology — chest X-ray',
		facility: 'St Andrew’s Hospital',
		date: 'Tomorrow',
		time: '09:15',
		status: 'tentative'
	},
	{
		id: 'a4',
		patient: 'Kgotso Mokoena',
		service: 'Physiotherapy',
		facility: 'Riverside Clinic',
		date: 'Yesterday',
		time: '11:00',
		status: 'completed'
	}
];

export const cliniqxPatients: CliniQxPatient[] = [
	{
		id: 'p1',
		name: 'Naledi Dlamini',
		idNumber: '2005-1132 7201',
		careGiver: 'Dr A. van der Berg',
		lastVisit: '12 Jul 2026',
		record: 'Outpatient'
	},
	{
		id: 'p2',
		name: 'Sipho Nkosi',
		idNumber: '1998-0410 1189',
		careGiver: 'Dr R. Mahlangu',
		lastVisit: '03 Jun 2026',
		record: 'Outpatient'
	},
	{
		id: 'p3',
		name: 'Amara Obi',
		idNumber: '2001-0823 0075',
		careGiver: 'Dr L. Ferreira',
		lastVisit: '19 Jul 2026',
		record: 'Referred'
	}
];

export const facilities = [
	'Riverside Clinic',
	'St Andrew’s Hospital',
	'Highlands Health Centre',
	'Uniontown Medical'
];

export const clinicalServices = [
	'General consultation',
	'Follow-up',
	'Radiology — chest X-ray',
	'Physiotherapy',
	'Diabetes review',
	'Child health check'
];