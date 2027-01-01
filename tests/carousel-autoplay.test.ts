import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, waitFor } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';

import Carousel from '$lib/sida/components/Carousel.svelte';

const originalMatchMedia = window.matchMedia;

function mockMatchMedia({ reduced = false, hover = true } = {}) {
	window.matchMedia = vi.fn((query: string) => ({
		matches:
			query === '(prefers-reduced-motion: reduce)'
				? reduced
				: query === '(hover: hover)'
					? hover
					: false,
		media: query,
		onchange: null,
		addListener: vi.fn(),
		removeListener: vi.fn(),
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
		dispatchEvent: vi.fn()
	})) as unknown as typeof window.matchMedia;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function mediaSnippet() {
	return createRawSnippet((slide: () => { id: string }) => ({
		render: () => {
			const id = slide().id;
			if (id.startsWith('iframe')) {
				return '<iframe title="Sample embed" src="https://example.com/embed"></iframe>';
			}
			if (id.startsWith('video')) {
				return '<video controls muted></video>';
			}
			if (id === 'link') return '<a href="/learn-more">Learn more</a>';
			if (id === 'button') return '<button type="button">Action</button>';
			return `<img alt="${id}" src="/${id}.jpg" />`;
		}
	}));
}

const ids = (...values: string[]) => values.map((id) => ({ id }));

function renderCarousel(props: Record<string, unknown> = {}) {
	return render(Carousel, {
		props: {
			slides: ids('one', 'two', 'three'),
			intervalMs: 60,
			children: mediaSnippet(),
			...props
		}
	});
}

const slideViewport = (container: HTMLElement) =>
	container.querySelector('[role="group"][aria-roledescription="slide"]')!;
const slideLabel = (container: HTMLElement) =>
	slideViewport(container).getAttribute('aria-label')!;
const region = (container: HTMLElement) =>
	container.querySelector('[role="region"]')! as HTMLElement;
const control = (container: HTMLElement) =>
	container.querySelector('[data-carousel-playback-control] button') as HTMLButtonElement | null;
const indicators = (container: HTMLElement) =>
	Array.from(container.querySelectorAll('.z-20 > button')) as HTMLButtonElement[];

async function dispatchPointer(
	target: Element,
	type: string,
	props: Record<string, unknown> = {}
) {
	const event = new Event(type, { bubbles: true, cancelable: true });
	Object.assign(event, {
		pointerId: 1,
		pointerType: 'touch',
		clientX: 100,
		clientY: 100,
		...props
	});
	await fireEvent(target, event);
}

afterEach(() => {
	window.matchMedia = originalMatchMedia;
	vi.restoreAllMocks();
});

describe('Carousel autoplay and controls', () => {
	it('does not autoplay and hides the control under reduced motion', async () => {
		mockMatchMedia({ reduced: true });
		const { container } = renderCarousel({ intervalMs: 40 });
		await wait(140);
		expect(region(container).getAttribute('data-autoplay')).toBe('paused');
		expect(slideLabel(container)).toBe('Slide 1 of 3');
		expect(control(container)).toBeNull();
		expect(container.querySelectorAll('.z-20 > button').length).toBe(3);
	});

	it('autoplays on touch (hover false) and renders the control', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 80 });
		expect(control(container)).toBeTruthy();
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
		await waitFor(() => expect(slideLabel(container)).not.toBe('Slide 1 of 3'), {
			timeout: 800
		});
	});

	it('keeps the clickable progress bar buttons on touch and desktop queries', () => {
		for (const hover of [false, true]) {
			mockMatchMedia({ hover, reduced: false });
			const view = renderCarousel({ intervalMs: 5000 });
			const bars = view.container.querySelector('.z-20')!;
			expect(bars.getAttribute('aria-hidden')).toBeNull();
			expect(bars.className).toContain('pointer-events-none');
			expect(view.container.querySelectorAll('.z-20 > button').length).toBe(3);
			for (const button of indicators(view.container)) {
				expect(button.className).toContain('pointer-events-auto');
			}
			view.unmount();
		}
	});

	it('renders progress bars as labeled buttons with active aria-current and 24px hit area', () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 5000 });
		const buttons = indicators(container);
		expect(buttons.length).toBe(3);
		buttons.forEach((button, i) => {
			expect(button.type).toBe('button');
			expect(button.getAttribute('aria-label')).toBe(`Go to slide ${i + 1} of 3`);
			expect(button.className).toContain('pointer-events-auto');
			expect(button.className).toContain('h-6');
			expect(button.querySelector('.h-0\\.5')).toBeTruthy();
		});
		expect(buttons[0].getAttribute('aria-current')).toBe('true');
		expect(buttons[1].getAttribute('aria-current')).toBeNull();
		expect(buttons[2].getAttribute('aria-current')).toBeNull();
	});

	it('clicking a bar jumps to that slide, resets the timer, and keeps autoplay running', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 400 });
		await wait(220);
		await fireEvent.click(indicators(container)[1]);
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		expect(indicators(container)[1].getAttribute('aria-current')).toBe('true');
		expect(indicators(container)[0].getAttribute('aria-current')).toBeNull();
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
		expect(region(container).getAttribute('data-autoplay')).toBe('running');

		await fireEvent.focusIn(indicators(container)[1]);
		expect(region(container).getAttribute('data-autoplay')).toBe('running');
		await wait(170);
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		await waitFor(() => expect(slideLabel(container)).toBe('Slide 3 of 3'), {
			timeout: 900
		});
	});

	it('activates indicator buttons with Enter and Space', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 5000 });
		const buttons = indicators(container);
		buttons[2].focus();
		await fireEvent.keyDown(buttons[2], { key: 'Enter' });
		expect(slideLabel(container)).toBe('Slide 3 of 3');
		expect(indicators(container)[2].getAttribute('aria-current')).toBe('true');

		await fireEvent.keyUp(indicators(container)[0], { key: ' ' });
		expect(slideLabel(container)).toBe('Slide 1 of 3');
		expect(indicators(container)[0].getAttribute('aria-current')).toBe('true');
	});

	it('pointerdown on a bar does not start drag or hold, and bar click does not toggle pause', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 5000 });
		const bar = indicators(container)[1];
		await dispatchPointer(bar, 'pointerdown', { pointerType: 'touch', clientX: 120 });
		await wait(310);
		expect(region(container).getAttribute('data-autoplay')).toBe('running');
		expect(slideLabel(container)).toBe('Slide 1 of 3');
		await dispatchPointer(bar, 'pointerup', { pointerType: 'touch', clientX: 120 });
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
		expect(slideLabel(container)).toBe('Slide 1 of 3');

		await fireEvent.click(bar);
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
		expect(region(container).getAttribute('data-autoplay')).toBe('running');
	});

	it('toggles manual pause with the control and updates its label', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 150 });
		const button = control(container)!;
		expect(button.className).toContain('size-11');
		expect(button.getAttribute('aria-label')).toBe('Pause slideshow');

		await fireEvent.click(button);
		expect(control(container)!.getAttribute('aria-label')).toBe('Play slideshow');
		await wait(320);
		expect(slideLabel(container)).toBe('Slide 1 of 3');

		await fireEvent.click(control(container)!);
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
		await waitFor(() => expect(slideLabel(container)).not.toBe('Slide 1 of 3'), {
			timeout: 900
		});
	});

	it('hold-to-pause pauses while held and resumes on release', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 400 });
		const viewport = slideViewport(container);

		await dispatchPointer(viewport, 'pointerdown', { pointerType: 'touch', clientX: 120 });
		await wait(310);
		expect(region(container).getAttribute('data-autoplay')).toBe('paused');
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');

		await wait(180);
		expect(slideLabel(container)).toBe('Slide 1 of 3');

		await dispatchPointer(viewport, 'pointerup', { pointerType: 'touch', clientX: 120 });
		expect(region(container).getAttribute('data-autoplay')).toBe('running');
		await waitFor(() => expect(slideLabel(container)).not.toBe('Slide 1 of 3'), {
			timeout: 900
		});
	});

	it('hold release does not override a manual pause', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 150 });
		await fireEvent.click(control(container)!);
		expect(control(container)!.getAttribute('aria-label')).toBe('Play slideshow');
		const viewport = slideViewport(container);
		await dispatchPointer(viewport, 'pointerdown', { pointerType: 'touch' });
		await wait(310);
		await dispatchPointer(viewport, 'pointerup', { pointerType: 'touch' });
		await wait(220);
		expect(slideLabel(container)).toBe('Slide 1 of 3');
		expect(control(container)!.getAttribute('aria-label')).toBe('Play slideshow');
	});

	it('moving past the drag threshold cancels hold and navigates', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 5000 });
		const viewport = slideViewport(container);
		await dispatchPointer(viewport, 'pointerdown', {
			pointerType: 'touch',
			clientX: 200
		});
		await dispatchPointer(viewport, 'pointermove', {
			pointerType: 'touch',
			clientX: 130
		});
		expect(region(container).getAttribute('data-autoplay')).toBe('paused');
		await wait(310);
		await dispatchPointer(viewport, 'pointerup', {
			pointerType: 'touch',
			clientX: 130
		});
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
	});

	it('tap toggles manualPaused and persists across hover-out and slide change', async () => {
		mockMatchMedia({ hover: true, reduced: false });
		const { container } = renderCarousel({ intervalMs: 150 });
		const viewport = slideViewport(container);
		await dispatchPointer(viewport, 'pointerdown', { pointerType: 'touch', clientX: 120 });
		await dispatchPointer(viewport, 'pointerup', { pointerType: 'touch', clientX: 120 });
		expect(control(container)!.getAttribute('aria-label')).toBe('Play slideshow');
		await wait(240);
		expect(slideLabel(container)).toBe('Slide 1 of 3');

		await fireEvent.mouseEnter(region(container));
		await fireEvent.mouseLeave(region(container));
		expect(control(container)!.getAttribute('aria-label')).toBe('Play slideshow');

		control(container)!.focus();
		await fireEvent.keyDown(window, { key: 'ArrowRight' });
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		expect(control(container)!.getAttribute('aria-label')).toBe('Play slideshow');
		await wait(240);
		expect(slideLabel(container)).toBe('Slide 2 of 3');
	});

	it('click on interactive content does not toggle manual pause', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({
			intervalMs: 5000,
			slides: ids('link', 'one', 'two')
		});
		await fireEvent.click(container.querySelector('a[href="/learn-more"]')!);
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
	});

	it('pointerdown on interactive content does not trigger hold-to-pause', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({
			intervalMs: 5000,
			slides: ids('button', 'one', 'two')
		});
		const button = container.querySelector('[data-carousel-slide="0"] button')!;
		await dispatchPointer(button, 'pointerdown', { pointerType: 'touch', clientX: 120 });
		await wait(310);
		expect(region(container).getAttribute('data-autoplay')).toBe('running');
		await dispatchPointer(button, 'pointerup', { pointerType: 'touch', clientX: 120 });
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
	});

	it('swipe navigates, restarts the timer, and suppresses the following click', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 400 });
		const viewport = slideViewport(container);
		await wait(220);
		await dispatchPointer(viewport, 'pointerdown', {
			pointerType: 'mouse',
			clientX: 200
		});
		await dispatchPointer(viewport, 'pointermove', {
			pointerType: 'mouse',
			clientX: 130
		});
		await dispatchPointer(viewport, 'pointerup', {
			pointerType: 'mouse',
			clientX: 130
		});
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		await fireEvent.click(viewport);
		expect(control(container)!.getAttribute('aria-label')).toBe('Pause slideshow');
		await wait(170);
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		await waitFor(() => expect(slideLabel(container)).toBe('Slide 3 of 3'), {
			timeout: 700
		});
	});

	it('keyboard navigation restarts the timer', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({ intervalMs: 400 });
		await wait(220);
		control(container)!.focus();
		await fireEvent.keyDown(window, { key: 'ArrowRight' });
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		await wait(170);
		expect(slideLabel(container)).toBe('Slide 2 of 3');
		await waitFor(() => expect(slideLabel(container)).toBe('Slide 3 of 3'), {
			timeout: 700
		});
	});

	it('pauses while an iframe slide is active and resumes on an image slide', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({
			intervalMs: 150,
			slides: ids('iframe-one', 'one', 'two', 'three')
		});
		await wait(320);
		expect(slideLabel(container)).toBe('Slide 1 of 4');
		expect(region(container).getAttribute('data-autoplay')).toBe('paused');

		control(container)!.focus();
		await fireEvent.keyDown(window, { key: 'ArrowRight' });
		expect(slideLabel(container)).toBe('Slide 2 of 4');
		expect(region(container).getAttribute('data-autoplay')).toBe('running');
		await waitFor(() => expect(slideLabel(container)).toBe('Slide 3 of 4'), {
			timeout: 800
		});
	});

	it('keeps desktop hover/focus pause and excludes the playback control from focus pause', async () => {
		mockMatchMedia({ hover: true, reduced: false });
		const { container } = renderCarousel({
			intervalMs: 150,
			slides: ids('button', 'one', 'two')
		});
		await fireEvent.mouseEnter(region(container));
		expect(region(container).getAttribute('data-autoplay')).toBe('paused');
		await wait(240);
		expect(slideLabel(container)).toBe('Slide 1 of 3');

		await fireEvent.mouseLeave(region(container));
		expect(region(container).getAttribute('data-autoplay')).toBe('running');

		const slideButton = container.querySelector('[data-carousel-slide="0"] button')!;
		await fireEvent.focusIn(slideButton);
		expect(region(container).getAttribute('data-autoplay')).toBe('paused');

		await fireEvent.focusOut(slideButton, { relatedTarget: control(container) });
		await fireEvent.focusIn(control(container)!);
		expect(region(container).getAttribute('data-autoplay')).toBe('running');
	});

	it('pauses while an active video is playing and resumes on pause', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({
			intervalMs: 300,
			slides: ids('video-one', 'one', 'two')
		});
		const video = container.querySelector('video')!;
		await fireEvent(video, new Event('play'));
		await wait(450);
		expect(slideLabel(container)).toBe('Slide 1 of 3');
		expect(region(container).getAttribute('data-autoplay')).toBe('paused');

		await fireEvent(video, new Event('pause'));
		expect(region(container).getAttribute('data-autoplay')).toBe('running');
		await waitFor(() => expect(slideLabel(container)).not.toBe('Slide 1 of 3'), {
			timeout: 900
		});
	});

	it('resumes after an active video ends', async () => {
		mockMatchMedia({ hover: false, reduced: false });
		const { container } = renderCarousel({
			intervalMs: 200,
			slides: ids('video-one', 'one', 'two')
		});
		const video = container.querySelector('video')!;
		await fireEvent(video, new Event('play'));
		await wait(300);
		expect(slideLabel(container)).toBe('Slide 1 of 3');
		await fireEvent(video, new Event('ended'));
		await waitFor(() => expect(slideLabel(container)).not.toBe('Slide 1 of 3'), {
			timeout: 800
		});
	});
});
