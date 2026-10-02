import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	toc: [
		{ id: 'token-driven', label: 'Token-driven, never raw' },
		{ id: 'progressive-disclosure', label: 'Progressive disclosure' },
		{ id: 'two-actions', label: 'Two actions max' },
		{ id: 'delete', label: 'Delete means confirm' },
		{ id: 'one-shell', label: 'One shell' },
		{ id: 'hybrid-law', label: 'Hybrid law' },
		{ id: 'allowlist', label: 'Allowlist, don’t escape' },
		{ id: 'canonical-ids', label: 'Canonical ids' },
		{ id: 'touch-first', label: 'Touch-first' },
		{ id: 'declared', label: 'Stubs are declared' },
		{ id: 'lucide-icons', label: 'Lucide icons only' },
		{ id: 'icon-text', label: 'Icon + text center' },
		{ id: 'structure', label: 'Structure serves content' },
		{ id: 'containers', label: 'Related content in containers' },
		{ id: 'caveats', label: 'Honest caveats' }
	]
});
