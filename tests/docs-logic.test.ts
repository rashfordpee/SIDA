import { describe, expect, it } from 'vitest';
import { componentBadges } from '../src/routes/docs/componentBadges';
import { demoUsageSource } from '../docs/demoRegistry';

describe('docs component badges', () => {
	it('maps beta, recent since, and updated metadata to Pill badges', () => {
		expect(componentBadges({ status: 'beta', since: '0.7.0', updated: '0.7.0' })).toEqual([
			{ label: 'Beta', tone: 'warning' },
			{ label: 'New', tone: 'success' },
			{ label: 'Updated', tone: 'information' }
		]);
	});

	it('leaves older or unmarked components without badges', () => {
		expect(componentBadges({ since: '0.3.0' })).toEqual([]);
		expect(componentBadges({})).toEqual([]);
	});
});

describe('docs demo usage source', () => {
	it('builds a copyable Svelte usage snippet for prop-driven demos', () => {
		const source = demoUsageSource('Toggle', { label: 'Dark mode', checked: true });
		expect(source).toContain("import { Toggle } from 'sida-design-system';");
		expect(source).toContain('<Toggle');
		expect(source).toContain('\tlabel={"Dark mode"}');
		expect(source).toContain('\tchecked={true}');
		expect(source).toContain('/>');
	});

	it('renders callback props as callable expressions and handles empty props', () => {
		const source = demoUsageSource('BackNavigation', {
			parent: 'Components',
			onclick: () => {}
		});
		expect(source).toContain('parent={"Components"}');
		expect(source).toContain('onclick={() => {}}');
		expect(demoUsageSource('LoadingState', {})).toContain('<LoadingState />');
	});
});
