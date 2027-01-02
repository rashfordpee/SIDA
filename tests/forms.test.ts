import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, waitFor } from '@testing-library/svelte';

import Checkbox from '$lib/sida/components/Checkbox.svelte';
import CommandComposer from '$lib/sida/components/CommandComposer.svelte';
import FloatingInput from '$lib/sida/components/FloatingInput.svelte';
import Radio from '$lib/sida/components/Radio.svelte';
import SearchField from '$lib/sida/components/SearchField.svelte';
import SegmentedControl from '$lib/sida/components/SegmentedControl.svelte';
import Select from '$lib/sida/components/Select.svelte';
import Slider from '$lib/sida/components/Slider.svelte';
import TextArea from '$lib/sida/components/TextArea.svelte';
import Toggle from '$lib/sida/components/Toggle.svelte';
import Tooltip from '$lib/sida/components/Tooltip.svelte';
import { snippet } from './helpers';

describe('Checkbox', () => {
	it('renders label, helper, error, required, size and toggles/onchange', async () => {
		const onchange = vi.fn();
		const { container, rerender } = render(Checkbox, {
			props: { label: 'Accept', checked: false, helper: 'Help', required: true, size: 'sm', onchange, class: 'cb' }
		});
		const input = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
		expect(container.textContent).toContain('Accept');
		expect(container.textContent).toContain('Help');
		expect(input.required).toBe(true);
		expect(container.querySelector('label')?.className).toContain('cb');
		await fireEvent.click(input);
		expect(input.checked).toBe(true);
		expect(onchange).toHaveBeenCalledWith(true);

		await rerender({ label: 'Accept', error: 'Required', indeterminate: true, disabled: true });
		expect(container.textContent).toContain('Required');
		expect(input.getAttribute('aria-invalid')).toBe('true');
		expect(input.getAttribute('aria-checked')).toBe('mixed');
		expect(input.indeterminate).toBe(true);
		expect(input.disabled).toBe(true);
	});

	it('supports bare mode and rich children snippet without toggling from nested button', async () => {
		const bare = render(Checkbox, { props: { 'aria-label': 'Select row' } });
		expect(bare.container.querySelector('input')?.getAttribute('aria-label')).toBe('Select row');

		const onchange = vi.fn();
		const rich = render(Checkbox, {
			props: {
				checked: false,
				onchange,
				children: snippet('<button type="button" data-testid="inside">Info</button>')
			}
		});
		const input = rich.container.querySelector('input') as HTMLInputElement;
		await fireEvent.click(rich.container.querySelector('[data-testid="inside"]')!);
		expect(onchange).not.toHaveBeenCalled();
		expect(input.checked).toBe(false);
	});
});

describe('CommandComposer', () => {
	it('renders placeholder, value, maxHeight style, disabled/submitting and submits via Enter/click', async () => {
		const onsubmit = vi.fn();
		const { container, rerender } = render(CommandComposer, {
			props: {
				placeholder: 'Say something',
				value: 'Hello',
				maxHeight: 300,
				attachmentLabel: 'Attach',
				onsubmit,
				class: 'composer'
			}
		});
		const textarea = container.querySelector('textarea') as HTMLTextAreaElement;
		expect(textarea.placeholder).toBe('Say something');
		expect(textarea.value).toBe('Hello');
		expect(textarea.style.maxHeight).toBe('300px');
		expect(container.querySelector('button[aria-label="Attach"]')).toBeTruthy();
		expect(container.querySelector('form')?.className).toContain('composer');

		await fireEvent.keyDown(textarea, { key: 'Enter' });
		expect(onsubmit).toHaveBeenCalledWith('Hello');
		expect(textarea.value).toBe('');

		await fireEvent.input(textarea, { target: { value: '  Second  ' } });
		await fireEvent.click(container.querySelector('button[type="submit"]')!);
		expect(onsubmit).toHaveBeenCalledWith('Second');

		await rerender({ disabled: true });
		expect((container.querySelector('textarea') as HTMLTextAreaElement).disabled).toBe(true);
		await rerender({ disabled: false, submitting: true, value: 'Text' });
		expect((container.querySelector('button[type="submit"]') as HTMLButtonElement).disabled).toBe(true);
	});

	it('reads a selected file and fires onFiles', async () => {
		const onFiles = vi.fn();
		const { container } = render(CommandComposer, { props: { onFiles } });
		const input = container.querySelector('input[type="file"]') as HTMLInputElement;
		const file = new File(['hello'], 'note.txt', { type: 'text/plain' });
		await fireEvent.change(input, { target: { files: [file] } });
		await waitFor(() => expect(onFiles).toHaveBeenCalled(), { timeout: 2000 });
		const files = onFiles.mock.calls[0][0];
		expect(files[0].name).toBe('note.txt');
		expect(files[0].kind).toBe('doc');
	});
});

describe('FloatingInput', () => {
	it('renders value, label requirements, helper/error/hint, prefix/suffix, maxlength count and attributes', async () => {
		const oninput = vi.fn();
		const { container, rerender } = render(FloatingInput, {
			props: {
				label: 'Amount',
				value: '12',
				numeric: true,
				step: '0.5',
				name: 'amount',
				autocomplete: 'off',
				required: true,
				prefix: '$',
				suffix: 'USD',
				maxlength: 5,
				showCount: true,
				hint: 'Helpful',
				type: 'number',
				oninput,
				class: 'field'
			}
		});
		const input = container.querySelector('input') as HTMLInputElement;
		expect(input.type).toBe('number');
		expect(input.value).toBe('12');
		expect(input.getAttribute('step')).toBe('0.5');
		expect(input.name).toBe('amount');
		expect(input.autocomplete).toBe('off');
		expect(container.textContent).toContain('*');
		expect(container.textContent).toContain('$');
		expect(container.textContent).toContain('USD');
		expect(container.textContent).toContain('2 / 5');
		expect(container.querySelector('.field')).toBeTruthy();
		await fireEvent.input(input, { target: { value: '3.5' } });
		expect(oninput).toHaveBeenCalledTimes(1);

		await rerender({ label: 'Amount', error: 'Bad', optional: true, disabled: true, emphasis: 'strong' });
		expect(container.textContent).toContain('Bad');
		expect(input.getAttribute('aria-invalid')).toBe('true');
		expect(input.disabled).toBe(true);
	});

	it('shows number placeholder but not text placeholder', async () => {
		const number = render(FloatingInput, { props: { label: 'Qty', type: 'number', placeholder: '0.00' } });
		expect((number.container.querySelector('input') as HTMLInputElement).placeholder).toBe('0.00');
		const text = render(FloatingInput, { props: { label: 'Name', placeholder: 'Type here' } });
		expect((text.container.querySelector('input') as HTMLInputElement).placeholder).toBe('');
	});
});

describe('Radio', () => {
	const options = [
		{ value: 'a', label: 'Alpha', helper: 'First' },
		{ value: 'b', label: 'Beta', disabled: true }
	];

	it('renders options, helper, checked state, disabled and updates value', async () => {
		const { container, rerender } = render(Radio, { props: { label: 'Choose', options, value: 'a', class: 'rd' } });
		const inputs = container.querySelectorAll('input[type="radio"]');
		expect(inputs).toHaveLength(2);
		expect((inputs[0] as HTMLInputElement).checked).toBe(true);
		expect(container.textContent).toContain('First');
		expect((inputs[1] as HTMLInputElement).disabled).toBe(true);
		expect(container.querySelector('fieldset')?.className).toContain('rd');
		await fireEvent.click(inputs[0]);
		expect((inputs[0] as HTMLInputElement).checked).toBe(true);

		await rerender({ label: 'Choose', options, disabled: true });
		expect((container.querySelector('fieldset') as HTMLFieldSetElement).disabled).toBe(true);
	});
});

describe('SearchField', () => {
	it('fires onSearch on Enter and form submit, onclear on clear, and supports disabled/class/rest', async () => {
		const onSearch = vi.fn();
		const onclear = vi.fn();
		const { container, rerender } = render(SearchField, {
			props: { label: 'Find', value: 'term', placeholder: 'Search stuff', onSearch, onclear, class: 'sf', 'data-testid': 'search-input' }
		});
		const input = container.querySelector('input') as HTMLInputElement;
		expect(input.getAttribute('aria-label')).toBe('Find');
		expect(input.placeholder).toBe('Search stuff');
		expect(input.getAttribute('data-testid')).toBe('search-input');
		expect(container.querySelector('form')?.className).toContain('sf');
		await fireEvent.keyDown(input, { key: 'Enter' });
		expect(onSearch).toHaveBeenCalledWith('term');
		await fireEvent.submit(container.querySelector('form')!);
		expect(onSearch).toHaveBeenCalledTimes(2);

		await fireEvent.click(container.querySelector('[aria-label="Clear search"]')!);
		expect(onclear).toHaveBeenCalledTimes(1);
		expect(container.querySelector('[aria-label="Clear search"]')).toBeNull();

		await rerender({ disabled: true });
		expect((container.querySelector('input') as HTMLInputElement).disabled).toBe(true);
	});

	it('does not show clear button when empty and fires onSearch with empty value', async () => {
		const onSearch = vi.fn();
		const { container } = render(SearchField, { props: { onSearch } });
		expect(container.querySelector('[aria-label="Clear search"]')).toBeNull();
		const input = container.querySelector('input')!;
		await fireEvent.keyDown(input, { key: 'Enter' });
		expect(onSearch).toHaveBeenCalledWith('');
	});
});

describe('SegmentedControl', () => {
	it('renders options, active state, click/onchange, disabled and keyboard navigation', async () => {
		const onchange = vi.fn();
		const { container } = render(SegmentedControl, {
			props: {
				options: [
					{ id: 'list', label: 'List' },
					{ id: 'grid', label: 'Grid' },
					{ id: 'board', label: 'Board', disabled: true }
				],
				value: 'list',
				label: 'View',
				onchange,
				overflow: 'scroll',
				class: 'seg'
			}
		});
		const group = container.querySelector('[role="radiogroup"]')!;
		expect(group.getAttribute('aria-label')).toBe('View');
		expect(group.className).toContain('overflow-x-auto');
		expect(group.className).toContain('seg');
		const buttons = container.querySelectorAll('[role="radio"]');
		expect(buttons[0].getAttribute('aria-checked')).toBe('true');
		expect((buttons[2] as HTMLButtonElement).disabled).toBe(true);
		await fireEvent.click(buttons[1]);
		expect(buttons[1].getAttribute('aria-checked')).toBe('true');
		expect(onchange).toHaveBeenCalledWith('grid');
		await fireEvent.keyDown(group, { key: 'ArrowLeft' });
		expect(buttons[0].getAttribute('aria-checked')).toBe('true');
	});
});

describe('Select', () => {
	const options = [
		{ value: 'ng', label: 'Nigeria' },
		{ value: 'ke', label: 'Kenya', disabled: true }
	];

	it('opens listbox, selects an option, fires onchange, shows label/error/helper/size and closes on Escape', async () => {
		const onchange = vi.fn();
		const { container, rerender } = render(Select, {
			props: { label: 'Country', options, value: '', placeholder: 'Pick', required: true, size: 'sm', onchange, class: 'sel' }
		});
		const trigger = container.querySelector('button')!;
		expect(container.textContent).toContain('Country');
		expect(trigger.className).toContain('h-12');
		expect(container.querySelector('.sel')).toBeTruthy();
		await fireEvent.click(trigger);
		expect(trigger.getAttribute('aria-expanded')).toBe('true');
		const opts = container.querySelectorAll('[role="option"]');
		expect(opts).toHaveLength(2);
		expect(opts[1].getAttribute('aria-disabled')).toBe('true');
		await fireEvent.click(opts[0]);
		expect(onchange).toHaveBeenCalledWith('ng');
		expect(trigger.textContent).toContain('Nigeria');
		expect(trigger.getAttribute('aria-expanded')).toBe('false');
		await fireEvent.click(trigger);
		await fireEvent.keyDown(trigger, { key: 'Escape' });
		expect(trigger.getAttribute('aria-expanded')).toBe('false');

		await rerender({ label: 'Country', options, error: 'Required', disabled: true, optional: true });
		expect(container.textContent).toContain('Required');
		expect((container.querySelector('button') as HTMLButtonElement).disabled).toBe(true);
	});

	it('supports keyboard selection and empty options', async () => {
		const onchange = vi.fn();
		const { container } = render(Select, { props: { label: 'X', options, onchange } });
		const trigger = container.querySelector('button')!;
		await fireEvent.keyDown(trigger, { key: 'ArrowDown' });
		expect(trigger.getAttribute('aria-expanded')).toBe('true');
		await fireEvent.keyDown(trigger, { key: 'Enter' });
		expect(onchange).toHaveBeenCalledWith('ng');

		const empty = render(Select, { props: { label: 'None', options: [] } });
		await fireEvent.click(empty.container.querySelector('button')!);
		expect(empty.container.textContent).toContain('No options');
	});
});

describe('Slider', () => {
	it('renders label/value/unit, min/max/step, helper, disabled and updates value', async () => {
		const { container, rerender } = render(Slider, {
			props: { label: 'Volume', value: 65, min: 10, max: 90, step: 5, unit: '%', helper: 'Adjust', class: 'sl' }
		});
		const input = container.querySelector('input[type="range"]') as HTMLInputElement;
		expect(container.textContent).toContain('Volume');
		expect(container.textContent).toContain('65%');
		expect(container.textContent).toContain('Adjust');
		expect(input.min).toBe('10');
		expect(input.max).toBe('90');
		expect(input.step).toBe('5');
		expect(container.querySelector('.sl')).toBeTruthy();
		await fireEvent.input(input, { target: { value: '40' } });
		expect(container.textContent).toContain('40%');
		await rerender({ label: 'Volume', value: 40, disabled: true });
		expect((container.querySelector('input') as HTMLInputElement).disabled).toBe(true);
	});

	it('handles min===max and missing label', () => {
		const { container } = render(Slider, { props: { value: 5, min: 5, max: 5 } });
		expect(container.querySelector('input')?.getAttribute('aria-label')).toBe('');
		expect(container.textContent).toContain('5');
	});
});

describe('TextArea', () => {
	it('applies rows, placeholder, value, error/helper/hint, maxlength/count, disabled and size', async () => {
		const { container, rerender } = render(TextArea, {
			props: {
				label: 'Notes',
				value: 'hello',
				rows: 6,
				placeholder: 'Write here',
				maxlength: 10,
				showCount: true,
				required: true,
				size: 'sm',
				class: 'ta'
			}
		});
		const textarea = container.querySelector('textarea') as HTMLTextAreaElement;
		expect(textarea.rows).toBe(6);
		expect(textarea.placeholder).toBe('Write here');
		expect(textarea.value).toBe('hello');
		expect(textarea.maxLength).toBe(10);
		expect(container.textContent).toContain('5 / 10');
		expect(container.querySelector('.ta')).toBeTruthy();
		expect(container.textContent).toContain('*');

		await fireEvent.input(textarea, { target: { value: 'abcdefghijk' } });
		expect(container.textContent).toContain('11 / 10');
		await rerender({ label: 'Notes', error: 'Too long', disabled: true, optional: true, hint: 'Help' });
		expect(container.textContent).toContain('Too long');
		expect((container.querySelector('textarea') as HTMLTextAreaElement).disabled).toBe(true);
		expect(container.querySelector('[aria-label="More information"]')).toBeTruthy();
	});

	it('defaults rows to 3 and allows empty placeholder', () => {
		const { container } = render(TextArea, { props: { label: 'Default' } });
		const textarea = container.querySelector('textarea') as HTMLTextAreaElement;
		expect(textarea.rows).toBe(3);
		expect(textarea.placeholder).toBe('');
	});

	it('shows the placeholder only once the floating label moves out of the field', async () => {
		const { container } = render(TextArea, {
			props: { label: 'Message', placeholder: 'Type your message…' }
		});
		const textarea = container.querySelector('textarea') as HTMLTextAreaElement;
		expect(textarea.placeholder).toBe('');
		await fireEvent.focus(textarea);
		expect(textarea.placeholder).toBe('Type your message…');
		await fireEvent.blur(textarea);
		expect(textarea.placeholder).toBe('');
	});
});

describe('Toggle', () => {
	it('renders switch label/helper, toggles checked, supports disabled/class', async () => {
		const { container, rerender } = render(Toggle, {
			props: { label: 'Enable', helper: 'Hint', checked: false, class: 'tg' }
		});
		const btn = container.querySelector('button') as HTMLButtonElement;
		expect(btn.getAttribute('role')).toBe('switch');
		expect(btn.getAttribute('aria-checked')).toBe('false');
		expect(container.textContent).toContain('Enable');
		expect(container.textContent).toContain('Hint');
		const labelId = btn.getAttribute('aria-labelledby');
		expect(labelId).toBeTruthy();
		expect(container.querySelector(`#${labelId}`)?.textContent).toBe('Enable');
		expect(btn.className).toContain('tg');
		await fireEvent.click(btn);
		expect(btn.getAttribute('aria-checked')).toBe('true');
		await rerender({ label: 'Enable', checked: true, disabled: true });
		expect(btn.disabled).toBe(true);
	});

	it('leaves a label-less toggle unchanged and without a label association', () => {
		const { container } = render(Toggle, { props: { checked: true } });
		const btn = container.querySelector('button') as HTMLButtonElement;
		expect(btn.getAttribute('role')).toBe('switch');
		expect(btn.getAttribute('aria-checked')).toBe('true');
		expect(btn.getAttribute('aria-labelledby')).toBeNull();
		expect(btn.getAttribute('aria-label')).toBeNull();
		expect(container.textContent?.trim()).toBe('');
	});
});

describe('Tooltip', () => {
	it('shows on hover/focus and hides on leave/blur; respects show, content, placement, size, id and class', async () => {
		const { container, rerender } = render(Tooltip, {
			props: {
				content: 'Hint text',
				placement: 'right',
				direction: 'bottom',
				size: 'md',
				tooltipId: 'tip-1',
				class: 'tip-wrap',
				children: snippet('<button>Trigger</button>')
			}
		});
		const trigger = container.querySelector('button')!;
		expect(container.querySelector('.tip-wrap')).toBeTruthy();
		await fireEvent.mouseEnter(container.querySelector('.group')!);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		expect(tip).toBeTruthy();
		expect(tip.id).toBe('tip-1');
		expect(tip.textContent).toContain('Hint text');
		expect(tip.className).toContain('text-sm');
		expect(tip.getAttribute('data-direction')).toBe('bottom');
		await fireEvent.mouseLeave(container.querySelector('.group')!);
		expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy();
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull(), {
			timeout: 500
		});

		await fireEvent.focusIn(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		await fireEvent.focusOut(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull());

		await rerender({ content: 'Hidden', show: false, children: snippet('<button>Trigger</button>') });
		await fireEvent.mouseEnter(container.querySelector('.group')!);
		expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
	});

	it('portals the tooltip to document.body with fixed positioning', async () => {
		const { container } = render(Tooltip, {
			props: {
				content: 'Portal hint',
				tooltipId: 'portal-tip',
				children: snippet('<button>Trigger</button>')
			}
		});
		await fireEvent.mouseEnter(container.querySelector('.group')!);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		expect(tip.id).toBe('portal-tip');
		expect(tip.parentElement).toBe(document.body);
		expect(container.querySelector('[role="tooltip"]')).toBeNull();
		expect(tip.className).toContain('fixed');
		expect(tip.className).not.toContain('absolute');
		await waitFor(() => expect(tip.className).toContain('opacity-100'));
		expect(tip.className).not.toContain('invisible');
	});

	it('flips above when preferred bottom placement has no viewport room', async () => {
		const originalRect = HTMLElement.prototype.getBoundingClientRect;
		const originalWidth = window.innerWidth;
		const originalHeight = window.innerHeight;
		const rect = (left: number, top: number, width: number, height: number) =>
			({
				left,
				top,
				width,
				height,
				right: left + width,
				bottom: top + height,
				x: left,
				y: top,
				toJSON() {
					return this;
				}
			}) as DOMRect;
		try {
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: 400 });
			HTMLElement.prototype.getBoundingClientRect = function () {
				if (this.matches?.('.group')) return rect(100, 330, 120, 40);
				if (this.getAttribute?.('role') === 'tooltip') return rect(0, 0, 180, 100);
				return originalRect.call(this);
			};
			const { container } = render(Tooltip, {
				props: {
					content: 'Near bottom',
					direction: 'bottom',
					children: snippet('<button>Trigger</button>')
				}
			});
			await fireEvent.mouseEnter(container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.getAttribute('data-direction')).toBe('top');
			});
			const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(tip.style.top).toBe('222px');
			expect(tip.style.left).toBe('70px');
		} finally {
			HTMLElement.prototype.getBoundingClientRect = originalRect;
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: originalHeight });
		}
	});

	it('keeps preferred placement with room and clamps horizontally inside viewport edges', async () => {
		const originalRect = HTMLElement.prototype.getBoundingClientRect;
		const originalWidth = window.innerWidth;
		const rect = (left: number, top: number, width: number, height: number) =>
			({
				left,
				top,
				width,
				height,
				right: left + width,
				bottom: top + height,
				x: left,
				y: top,
				toJSON() {
					return this;
				}
			}) as DOMRect;
		try {
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
			HTMLElement.prototype.getBoundingClientRect = function () {
				if (this.matches?.('.group')) return rect(320, 100, 60, 40);
				if (this.getAttribute?.('role') === 'tooltip') return rect(0, 0, 200, 60);
				return originalRect.call(this);
			};
			const right = render(Tooltip, {
				props: {
					content: 'Near right',
					direction: 'bottom',
					children: snippet('<button>Trigger</button>')
				}
			});
			await fireEvent.mouseEnter(right.container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.style.left).toBe('182px');
			});
			const rightTip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(rightTip.getAttribute('data-direction')).toBe('bottom');
			expect(rightTip.style.left).toBe('182px');
			expect(rightTip.style.top).toBe('148px');
			right.unmount();

			HTMLElement.prototype.getBoundingClientRect = function () {
				if (this.matches?.('.group')) return rect(10, 100, 60, 40);
				if (this.getAttribute?.('role') === 'tooltip') return rect(0, 0, 200, 60);
				return originalRect.call(this);
			};
			const left = render(Tooltip, {
				props: {
					content: 'Near left',
					direction: 'bottom',
					children: snippet('<button>Trigger</button>')
				}
			});
			await fireEvent.mouseEnter(left.container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.style.left).toBe('8px');
			});
			const leftTip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(leftTip.style.top).toBe('148px');
		} finally {
			HTMLElement.prototype.getBoundingClientRect = originalRect;
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth });
		}
	});

	it('does not apply scroll offsets to fixed viewport coordinates', async () => {
		const originalRect = HTMLElement.prototype.getBoundingClientRect;
		const originalWidth = window.innerWidth;
		const originalHeight = window.innerHeight;
		const rect = (left: number, top: number, width: number, height: number) =>
			({
				left,
				top,
				width,
				height,
				right: left + width,
				bottom: top + height,
				x: left,
				y: top,
				toJSON() {
					return this;
				}
			}) as DOMRect;
		try {
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: 800 });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 });
			Object.defineProperty(window, 'scrollX', { configurable: true, value: 300 });
			Object.defineProperty(window, 'scrollY', { configurable: true, value: 500 });
			HTMLElement.prototype.getBoundingClientRect = function () {
				if (this.matches?.('.group')) return rect(100, 100, 80, 40);
				if (this.getAttribute?.('role') === 'tooltip') return rect(0, 0, 120, 40);
				return originalRect.call(this);
			};
			const { container } = render(Tooltip, {
				props: {
					content: 'No scroll offset',
					direction: 'bottom',
					children: snippet('<button>Trigger</button>')
				}
			});
			await fireEvent.mouseEnter(container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.style.top).toBe('148px');
			});
			const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(tip.style.left).toBe('80px');
			expect(tip.style.top).toBe('148px');
		} finally {
			HTMLElement.prototype.getBoundingClientRect = originalRect;
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: originalHeight });
			Object.defineProperty(window, 'scrollX', { configurable: true, value: 0 });
			Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
		}
	});

	it('repositions the fixed tooltip on scroll and resize while open', async () => {
		const originalRect = HTMLElement.prototype.getBoundingClientRect;
		const originalWidth = window.innerWidth;
		const originalHeight = window.innerHeight;
		let triggerTop = 100;
		const rect = (left: number, top: number, width: number, height: number) =>
			({
				left,
				top,
				width,
				height,
				right: left + width,
				bottom: top + height,
				x: left,
				y: top,
				toJSON() {
					return this;
				}
			}) as DOMRect;
		try {
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: 400 });
			HTMLElement.prototype.getBoundingClientRect = function () {
				if (this.matches?.('.group')) return rect(100, triggerTop, 120, 40);
				if (this.getAttribute?.('role') === 'tooltip') return rect(0, 0, 180, 60);
				return originalRect.call(this);
			};
			const { container } = render(Tooltip, {
				props: {
					content: 'Repositioned',
					direction: 'bottom',
					children: snippet('<button>Trigger</button>')
				}
			});
			await fireEvent.mouseEnter(container.querySelector('.group')!);
			const tip = await waitFor(() => {
				const node = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(node?.style.top).toBe('148px');
				return node!;
			});
			triggerTop = 150;
			await fireEvent.scroll(window);
			await waitFor(() => expect(tip.style.top).toBe('198px'));
			triggerTop = 60;
			await fireEvent.resize(window);
			await waitFor(() => expect(tip.style.top).toBe('108px'));
		} finally {
			HTMLElement.prototype.getBoundingClientRect = originalRect;
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: originalHeight });
		}
	});

	it('stays hoverable and persistent when the pointer moves onto the portaled tooltip', async () => {
		const { container } = render(Tooltip, {
			props: { content: 'Hoverable', children: snippet('<button>Trigger</button>') }
		});
		const wrapper = container.querySelector('.group')!;
		await fireEvent.mouseEnter(wrapper);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		expect(tip.parentElement).toBe(document.body);
		await fireEvent.mouseLeave(wrapper);
		expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy();
		await fireEvent.mouseEnter(tip);
		await new Promise((resolve) => setTimeout(resolve, 220));
		expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy();
		await fireEvent.mouseLeave(tip);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull(), {
			timeout: 500
		});
	});

	it('stays open while the pointer remains on the trigger with no auto-hide timer', async () => {
		const { container } = render(Tooltip, {
			props: { content: 'Persistent', children: snippet('<button>Trigger</button>') }
		});
		await fireEvent.mouseEnter(container.querySelector('.group')!);
		await new Promise((resolve) => setTimeout(resolve, 300));
		expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy();
	});

	it('dismisses with Escape while keeping focus on the trigger', async () => {
		const { container } = render(Tooltip, {
			props: { content: 'Dismissible', children: snippet('<button>Trigger</button>') }
		});
		const trigger = container.querySelector('button') as HTMLButtonElement;
		trigger.focus();
		await fireEvent.focusIn(trigger);
		expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy();
		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
		expect(document.activeElement).toBe(trigger);
	});

	it('opens on touch tap, ignores taps inside the tooltip, and closes on tap-outside or second tap', async () => {
		const { container } = render(Tooltip, {
			props: { content: 'Touch hint', children: snippet('<button>Trigger</button>') }
		});
		const trigger = container.querySelector('button')!;
		const pointerDown = (target: EventTarget) => {
			const event = new Event('pointerdown', { bubbles: true, cancelable: true });
			Object.defineProperty(event, 'pointerType', { value: 'touch' });
			target.dispatchEvent(event);
		};
		const touchTap = async (target: Element) => {
			pointerDown(target);
			await fireEvent.click(target);
		};
		await touchTap(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		pointerDown(tip);
		await new Promise((resolve) => setTimeout(resolve, 20));
		expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy();
		pointerDown(document.body);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull());
		await touchTap(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		await touchTap(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull());
	});

	it('removes the portaled tooltip when the component unmounts while open', async () => {
		const { container, unmount } = render(Tooltip, {
			props: { content: 'Cleanup hint', children: snippet('<button>Trigger</button>') }
		});
		await fireEvent.mouseEnter(container.querySelector('.group')!);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		await unmount();
		expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
	});

	it('delays hover opening by enterDelayMs, cancels on early leave, and opens immediately on focus', async () => {
		const { container } = render(Tooltip, {
			props: {
				content: 'Delayed',
				enterDelayMs: 250,
				children: snippet('<button>Trigger</button>')
			}
		});
		const wrapper = container.querySelector('.group')!;
		const trigger = container.querySelector('button')!;
		await fireEvent.mouseEnter(wrapper);
		await new Promise((resolve) => setTimeout(resolve, 40));
		expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
		await fireEvent.mouseLeave(wrapper);
		await new Promise((resolve) => setTimeout(resolve, 300));
		expect(document.body.querySelector('[role="tooltip"]')).toBeNull();

		await fireEvent.mouseEnter(wrapper);
		await new Promise((resolve) => setTimeout(resolve, 40));
		expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy(), {
			timeout: 600
		});
		await fireEvent.mouseLeave(wrapper);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull(), {
			timeout: 500
		});

		await fireEvent.focusIn(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy(), {
			timeout: 120
		});
		await fireEvent.focusOut(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull());
	});

	it('does not open on mouse focus, but opens on keyboard focus', async () => {
		const { container } = render(Tooltip, {
			props: {
				content: 'Focus by mouse',
				enterDelayMs: 250,
				children: snippet('<button>Trigger</button>')
			}
		});
		const trigger = container.querySelector('button')!;
		await fireEvent.mouseDown(trigger, { button: 0 });
		await fireEvent.focusIn(trigger);
		await new Promise((resolve) => setTimeout(resolve, 30));
		expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
		await fireEvent.focusOut(trigger);

		await fireEvent.focusIn(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy(), {
			timeout: 120
		});
		await fireEvent.focusOut(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull());
	});

	it('closes on capture-phase Escape, stops propagation, ignores IME, and keeps focus', async () => {
		const { container } = render(Tooltip, {
			props: { content: 'Escape', children: snippet('<button>Trigger</button>') }
		});
		const trigger = container.querySelector('button') as HTMLButtonElement;
		const parentListener = vi.fn();
		document.addEventListener('keydown', parentListener);
		try {
			trigger.focus();
			await fireEvent.focusIn(trigger);
			await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
			const ime = new KeyboardEvent('keydown', {
				key: 'Escape',
				bubbles: true,
				cancelable: true,
				isComposing: true
			});
			document.body.dispatchEvent(ime);
			expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy();
			expect(parentListener).toHaveBeenCalledTimes(1);

			await fireEvent.keyDown(document.body, { key: 'Escape' });
			expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
			expect(parentListener).toHaveBeenCalledTimes(1);
			expect(document.activeElement).toBe(trigger);

			await fireEvent.keyDown(document.body, { key: 'Escape' });
			expect(parentListener).toHaveBeenCalledTimes(2);
		} finally {
			document.removeEventListener('keydown', parentListener);
		}
	});

	it('auto-generates an id and wires aria-describedby and aria-expanded while open', async () => {
		const { container } = render(Tooltip, {
			props: { content: 'Auto id', children: snippet('<button>Trigger</button>') }
		});
		const trigger = container.querySelector('button') as HTMLButtonElement;
		await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'));
		await fireEvent.focusIn(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		expect(tip.id).toMatch(/^sida-tooltip-/);
		expect(trigger.getAttribute('aria-describedby')).toBe(tip.id);
		expect(trigger.getAttribute('aria-expanded')).toBe('true');
		await fireEvent.focusOut(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull());
		expect(trigger.getAttribute('aria-describedby')).toBeNull();
		expect(trigger.getAttribute('aria-expanded')).toBe('false');
	});

	it('merges consumer aria-describedby and preserves a custom tooltipId', async () => {
		const { container } = render(Tooltip, {
			props: {
				content: 'Merged',
				tooltipId: 'custom-tip',
				children: snippet('<button aria-describedby="consumer-hint" aria-expanded="true">Trigger</button>')
			}
		});
		const trigger = container.querySelector('button') as HTMLButtonElement;
		await fireEvent.focusIn(trigger);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		expect(tip.id).toBe('custom-tip');
		expect(trigger.getAttribute('aria-describedby')).toBe('consumer-hint custom-tip');
		expect(trigger.getAttribute('aria-expanded')).toBe('true');
		await fireEvent.keyDown(document.body, { key: 'Escape' });
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull());
		expect(trigger.getAttribute('aria-describedby')).toBe('consumer-hint');
		expect(trigger.getAttribute('aria-expanded')).toBe('true');
	});

	it('shifts the caret to keep pointing at a horizontally clamped trigger', async () => {
		const originalRect = HTMLElement.prototype.getBoundingClientRect;
		const originalWidth = window.innerWidth;
		const rect = (left: number, top: number, width: number, height: number) =>
			({
				left,
				top,
				width,
				height,
				right: left + width,
				bottom: top + height,
				x: left,
				y: top,
				toJSON() {
					return this;
				}
			}) as DOMRect;
		try {
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
			HTMLElement.prototype.getBoundingClientRect = function () {
				if (this.matches?.('.group')) return rect(320, 100, 60, 40);
				if (this.getAttribute?.('role') === 'tooltip') return rect(0, 0, 200, 60);
				return originalRect.call(this);
			};
			const { container } = render(Tooltip, {
				props: {
					content: 'Caret shift',
					direction: 'bottom',
					children: snippet('<button>Trigger</button>')
				}
			});
			await fireEvent.mouseEnter(container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.style.left).toBe('182px');
			});
			const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			const caret = tip.querySelector('span[aria-hidden="true"]') as HTMLElement;
			expect(caret.style.left).toBe('164px');
		} finally {
			HTMLElement.prototype.getBoundingClientRect = originalRect;
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth });
		}
	});

	it('flips side tooltips and falls back below or above when neither side fits', async () => {
		const originalRect = HTMLElement.prototype.getBoundingClientRect;
		const originalWidth = window.innerWidth;
		const originalHeight = window.innerHeight;
		const rect = (left: number, top: number, width: number, height: number) =>
			({
				left,
				top,
				width,
				height,
				right: left + width,
				bottom: top + height,
				x: left,
				y: top,
				toJSON() {
					return this;
				}
			}) as DOMRect;
		let triggerRect = rect(0, 0, 0, 0);
		let tipRect = rect(0, 0, 0, 0);
		try {
			HTMLElement.prototype.getBoundingClientRect = function () {
				if (this.matches?.('.group')) return triggerRect;
				if (this.getAttribute?.('role') === 'tooltip') return tipRect;
				return originalRect.call(this);
			};

			// Preferred left near left edge flips right.
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: 800 });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 });
			triggerRect = rect(20, 300, 40, 40);
			tipRect = rect(0, 0, 120, 40);
			const flipRight = render(Tooltip, {
				props: { content: 'Flip right', direction: 'left', children: snippet('<button>Trigger</button>') }
			});
			await fireEvent.mouseEnter(flipRight.container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.getAttribute('data-direction')).toBe('right');
			});
			let tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(tip.style.left).toBe('70px');
			flipRight.unmount();

			// Preferred right near right edge flips left.
			triggerRect = rect(700, 300, 40, 40);
			const flipLeft = render(Tooltip, {
				props: { content: 'Flip left', direction: 'right', children: snippet('<button>Trigger</button>') }
			});
			await fireEvent.mouseEnter(flipLeft.container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.getAttribute('data-direction')).toBe('left');
			});
			tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(tip.style.left).toBe('570px');
			flipLeft.unmount();

			// Neither side fits near the top: falls back below.
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: 300 });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: 400 });
			triggerRect = rect(80, 100, 140, 40);
			tipRect = rect(0, 0, 140, 40);
			const fallBelow = render(Tooltip, {
				props: { content: 'Fall below', direction: 'right', children: snippet('<button>Trigger</button>') }
			});
			await fireEvent.mouseEnter(fallBelow.container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.getAttribute('data-direction')).toBe('bottom');
			});
			tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(tip.style.top).toBe('148px');
			expect(tip.style.left).toBe('80px');
			fallBelow.unmount();

			// No side room near bottom: falls back above.
			triggerRect = rect(80, 340, 140, 40);
			const fallAbove = render(Tooltip, {
				props: { content: 'Fall above', direction: 'right', children: snippet('<button>Trigger</button>') }
			});
			await fireEvent.mouseEnter(fallAbove.container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.getAttribute('data-direction')).toBe('top');
			});
			tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(tip.style.top).toBe('292px');
			expect(tip.style.left).toBe('80px');
		} finally {
			HTMLElement.prototype.getBoundingClientRect = originalRect;
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth });
			Object.defineProperty(window, 'innerHeight', { configurable: true, value: originalHeight });
		}
	});

	it('uses max-content width and clamps position without narrowing the bubble', async () => {
		const originalRect = HTMLElement.prototype.getBoundingClientRect;
		const originalWidth = window.innerWidth;
		const rect = (left: number, top: number, width: number, height: number) =>
			({
				left,
				top,
				width,
				height,
				right: left + width,
				bottom: top + height,
				x: left,
				y: top,
				toJSON() {
					return this;
				}
			}) as DOMRect;
		try {
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: 120 });
			HTMLElement.prototype.getBoundingClientRect = function () {
				if (this.matches?.('.group')) return rect(60, 100, 40, 40);
				if (this.getAttribute?.('role') === 'tooltip') return rect(0, 0, 200, 40);
				return originalRect.call(this);
			};
			const { container } = render(Tooltip, {
				props: {
					content: 'A long max content tooltip label',
					direction: 'bottom',
					children: snippet('<button>Trigger</button>')
				}
			});
			await fireEvent.mouseEnter(container.querySelector('.group')!);
			await waitFor(() => {
				const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement | null;
				expect(tip?.style.left).toBe('8px');
			});
			const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
			expect(tip.className).toContain('w-max');
			expect(tip.style.width).toBe('');
		} finally {
			HTMLElement.prototype.getBoundingClientRect = originalRect;
			Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth });
		}
	});
});
