import { describe, expect, it } from 'vitest';
import {
	resolveMenuHorizontal,
	resolveMenuPlacement
} from '$lib/sida/foundation/menuPlacement';

describe('menuPlacement', () => {
	it('opens down when the panel fits below the trigger', () => {
		const placement = resolveMenuPlacement({
			triggerTop: 100,
			triggerBottom: 144,
			viewportHeight: 800,
			panelHeight: 200,
			maxHeight: 320
		});
		expect(placement).toEqual({ openUp: false, maxHeight: 320 });
	});

	it('flips up when below has too little room and above has more', () => {
		const placement = resolveMenuPlacement({
			triggerTop: 500,
			triggerBottom: 544,
			viewportHeight: 600,
			panelHeight: 200,
			maxHeight: 320
		});
		expect(placement.openUp).toBe(true);
		expect(placement.maxHeight).toBe(320);
	});

	it('caps max-height to the chosen side and respects an explicit direction', () => {
		const capped = resolveMenuPlacement({
			triggerTop: 100,
			triggerBottom: 144,
			viewportHeight: 300,
			panelHeight: 400,
			maxHeight: 500
		});
		expect(capped.openUp).toBe(false);
		expect(capped.maxHeight).toBe(152);

		const forced = resolveMenuPlacement({
			direction: 'up',
			triggerTop: 500,
			triggerBottom: 544,
			viewportHeight: 600,
			panelHeight: 100,
			maxHeight: 320
		});
		expect(forced).toEqual({ openUp: true, maxHeight: 320 });
	});

	it('clamps left and right aligned panels inside the 8px viewport margin', () => {
		const rightNearLeft = resolveMenuHorizontal({
			align: 'right',
			triggerLeft: 0,
			triggerRight: 44,
			viewportWidth: 390,
			panelWidth: 224
		});
		expect(rightNearLeft).toEqual({ left: 8, width: 224 });

		const leftNearRight = resolveMenuHorizontal({
			align: 'left',
			triggerLeft: 350,
			triggerRight: 394,
			viewportWidth: 390,
			panelWidth: 224
		});
		expect(leftNearRight).toEqual({ left: 158, width: 224 });

		const comfortable = resolveMenuHorizontal({
			align: 'right',
			triggerLeft: 250,
			triggerRight: 294,
			viewportWidth: 390,
			panelWidth: 224
		});
		expect(comfortable).toEqual({ left: 70, width: 224 });
	});

	it('narrows the panel on a viewport narrower than the preferred width', () => {
		const narrow = resolveMenuHorizontal({
			align: 'right',
			triggerLeft: 100,
			triggerRight: 140,
			viewportWidth: 200,
			panelWidth: 224
		});
		expect(narrow).toEqual({ left: 8, width: 184 });
	});
});


describe('menuPlacement tooltip extensions', () => {
	it('supports a preferred up placement and flips down when above lacks room', () => {
		const preferredUp = resolveMenuPlacement({
			prefer: 'up',
			triggerTop: 500,
			triggerBottom: 544,
			viewportHeight: 600,
			panelHeight: 100,
			maxHeight: 320
		});
		expect(preferredUp.openUp).toBe(true);
		const flipDown = resolveMenuPlacement({
			prefer: 'up',
			triggerTop: 30,
			triggerBottom: 74,
			viewportHeight: 600,
			panelHeight: 100,
			maxHeight: 320
		});
		expect(flipDown.openUp).toBe(false);
	});

	it('clamps a centre-aligned panel inside the viewport margin', () => {
		const clamped = resolveMenuHorizontal({
			align: 'center',
			triggerLeft: 370,
			triggerRight: 430,
			viewportWidth: 390,
			panelWidth: 200
		});
		expect(clamped).toEqual({ left: 182, width: 200 });
	});

	it('preserves width and clamps position only when preserveWidth is set', () => {
		const preserved = resolveMenuHorizontal({
			align: 'center',
			triggerLeft: 60,
			triggerRight: 100,
			viewportWidth: 120,
			panelWidth: 200,
			preserveWidth: true
		});
		expect(preserved).toEqual({ left: 8, width: 200 });
		const narrowed = resolveMenuHorizontal({
			align: 'center',
			triggerLeft: 60,
			triggerRight: 100,
			viewportWidth: 120,
			panelWidth: 200
		});
		expect(narrowed).toEqual({ left: 8, width: 104 });
	});
});
