import { describe, expect, it, vi } from 'vitest';
import { ArrowUp } from '@lucide/svelte';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';

import Carousel from '$lib/sida/components/Carousel.svelte';
import CelebrationBurst from '$lib/sida/components/CelebrationBurst.svelte';
import DisintegrationEffect from '$lib/sida/components/DisintegrationEffect.svelte';
import EmptyState from '$lib/sida/components/EmptyState.svelte';
import InfoNETCard from '$lib/sida/components/InfoNETCard.svelte';
import InlineError from '$lib/sida/components/InlineError.svelte';
import LoadingState from '$lib/sida/components/LoadingState.svelte';
import Marquee from '$lib/sida/components/Marquee.svelte';
import NotFound from '$lib/sida/components/NotFound.svelte';
import PageError from '$lib/sida/components/PageError.svelte';
import Pill from '$lib/sida/components/Pill.svelte';
import Progress from '$lib/sida/components/Progress.svelte';
import Skeleton from '$lib/sida/components/Skeleton.svelte';
import Status from '$lib/sida/components/Status.svelte';
import Timer from '$lib/sida/components/Timer.svelte';
import YrkaWorking from '$lib/sida/components/YrkaWorking.svelte';
import { snippet } from './helpers';

describe('Carousel', () => {
	it('renders slides, bars, region labels, aspect/class, keyboard navigation and bindable index', async () => {
		const slides = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
		const { container } = render(Carousel, {
			props: {
				slides,
				intervalMs: 60000,
				aspect: 'aspect-video',
				ariaLabel: 'Featured',
				index: 0,
				class: 'car',
				children: snippet('<button type="button">Slide</button>')
			}
		});
		const region = container.querySelector('[role="region"]')!;
		expect(region.getAttribute('aria-label')).toBe('Featured');
		expect(region.className).toContain('car');
		expect(container.querySelector('.aspect-video')).toBeTruthy();
		expect(container.querySelectorAll('.z-20 > button').length).toBe(3);
		expect(container.textContent.match(/Slide/g)?.length).toBe(3);
		const currentGroup = container.querySelector('[aria-roledescription="slide"]')!;
		expect(currentGroup.getAttribute('aria-label')).toBe('Slide 1 of 3');
		const btn = container.querySelector('button')!;
		btn.focus();
		await fireEvent.keyDown(window, { key: 'ArrowRight' });
		expect(currentGroup.getAttribute('aria-label')).toBe('Slide 2 of 3');
		await fireEvent.keyDown(window, { key: 'ArrowLeft' });
		expect(currentGroup.getAttribute('aria-label')).toBe('Slide 1 of 3');
	});

	it('handles empty slides and single slide without autoplay error', () => {
		const empty = render(Carousel, { props: { slides: [], children: snippet('x') } });
		expect(empty.container.querySelector('[aria-label="Slide 1 of 0"]')).toBeTruthy();
		const single = render(Carousel, { props: { slides: [{ id: 'a' }], children: snippet('only') } });
		expect(single.container.querySelector('[aria-label="Slide 1 of 1"]')).toBeTruthy();
	});
});

describe('CelebrationBurst', () => {
	it('fires onComplete with reduced motion and optionally renders anniversary banner with name/details', async () => {
		const onComplete = vi.fn();
		render(CelebrationBurst, {
			props: {
				trigger: true,
				delay: 0,
				duration: 500,
				reducedMotion: true,
				anniversary: true,
				name: 'Ada Lovelace',
				memberFor: '2 years',
				avatarSrc: null,
				palette: ['#fff'],
				intensity: 'medium',
				particleCount: 'subtle',
				onComplete
			}
		});
		await waitFor(() => expect(document.querySelector('.sida-anniversary-banner')).toBeTruthy());
		const banner = document.querySelector('.sida-anniversary-banner') as HTMLElement;
		expect(banner.textContent).toContain('Ada Lovelace');
		expect(banner.textContent).toContain('Member for 2 years');
		await waitFor(() => expect(onComplete).toHaveBeenCalled(), { timeout: 1500 });
	});

	it('renders without trigger and supports default viewport burst', () => {
		const { container } = render(CelebrationBurst, { props: { trigger: false } });
		expect(container).toBeTruthy();
		const target = document.createElement('div');
		document.body.appendChild(target);
		render(CelebrationBurst, { props: { trigger: true, target, reducedMotion: true, duration: 10 } });
		target.remove();
	});
});

describe('DisintegrationEffect', () => {
	it('renders children, applies class, dissolves and fires onComplete with reduced motion', async () => {
		const onComplete = vi.fn();
		const { container } = render(DisintegrationEffect, {
			props: {
				trigger: false,
				duration: 10,
				reducedMotion: true,
				intensity: 'subtle',
				particleCount: 'strong',
				palette: ['#fff'],
				onComplete,
				class: 'dis',
				children: snippet('<span data-testid="item">Item</span>')
			}
		});
		expect(container.querySelector('[data-testid="item"]')).toBeTruthy();
		expect(container.querySelector('.dis')?.className).toContain('opacity-100');
		const trigger = render(DisintegrationEffect, {
			props: { trigger: true, duration: 10, reducedMotion: true, onComplete, children: snippet('<span>Gone</span>') }
		});
		expect(trigger.container.querySelector('.dis')).toBeNull();
		await waitFor(() => expect(onComplete).toHaveBeenCalled(), { timeout: 1500 });
	});
});

describe('EmptyState', () => {
	it('renders standard icon/action/tone and custom class', () => {
		const { container } = render(EmptyState, {
			props: {
				title: 'Nothing',
				description: 'No data here',
				icon: snippet('<span data-testid="icon" />'),
				action: snippet('<button>Add</button>'),
				iconTone: 'neutral',
				variant: 'standard',
				class: 'empty'
			}
		});
		expect(container.textContent).toContain('Nothing');
		expect(container.textContent).toContain('No data here');
		expect(container.querySelector('[data-testid="icon"]')).toBeTruthy();
		expect(container.querySelector('button')?.textContent).toBe('Add');
		expect(container.querySelector('.empty')).toBeTruthy();
		expect(container.querySelector('.bg-elevated')).toBeTruthy();
	});

	it('renders compact and search variants with query and actionLabel/onAction', async () => {
		const onAction = vi.fn();
		const compact = render(EmptyState, {
			props: { title: 'Compact', description: 'Small', variant: 'compact', actionLabel: 'Clear', onAction }
		});
		expect(compact.container.textContent).toContain('Compact — Small');
		await fireEvent.click(compact.container.querySelector('button')!);
		expect(onAction).toHaveBeenCalledTimes(1);

		const search = render(EmptyState, {
			props: { title: 'Default', variant: 'search', query: 'abc', description: 'Try again', actionLabel: 'Reset', onAction }
		});
		expect(search.container.textContent).toContain('No results for “abc”');
		expect(search.container.querySelector('button')?.textContent).toBe('Reset');
	});
});

describe('InfoNETCard', () => {
	it('renders kind labels, summary, deadline/tone, unread state, action and onclick', async () => {
		const onaction = vi.fn();
		const onclick = vi.fn();
		const { container, rerender } = render(InfoNETCard, {
			props: {
				kind: 'notice',
				headline: 'Notice title',
				summary: 'Summary text',
				timestamp: '2h ago',
				deadlineText: 'Due tomorrow',
				deadlineTone: 'warning',
				unreadDot: true,
				read: false,
				kindLabels: { notice: 'Update' },
				actionLabel: 'Review',
				onaction,
				onclick,
				class: 'card'
			}
		});
		expect(container.textContent).toContain('Update');
		expect(container.textContent).toContain('Notice title');
		expect(container.textContent).toContain('Summary text');
		expect(container.textContent).toContain('Due tomorrow');
		expect(container.textContent).toContain('Unread');
		expect(container.querySelector('.card')).toBeTruthy();
		expect(container.querySelector('[aria-label="Notice title"]')).toBeTruthy();
		await fireEvent.click(screen.getByRole('button', { name: 'Review' }));
		expect(onaction).toHaveBeenCalledTimes(1);
		const overlay = container.querySelector('button.absolute')!;
		await fireEvent.click(overlay);
		expect(onclick).toHaveBeenCalledTimes(1);

		await rerender({ kind: 'alert', headline: 'Alert', timestamp: 'now', read: true, unreadDot: true });
		expect(container.textContent).not.toContain('Unread');
		expect(container.querySelector('article')?.className).toContain('bg-danger-subtle-30');
	});

	it('supports custom action snippet overriding actionLabel and default kind labels', () => {
		const { container } = render(InfoNETCard, {
			props: {
				kind: 'news',
				headline: 'News',
				timestamp: 'now',
				action: snippet('<button data-testid="custom-action">Custom</button>')
			}
		});
		expect(container.textContent).toContain('News');
		expect(container.querySelector('[data-testid="custom-action"]')).toBeTruthy();
	});
});

describe('InlineError', () => {
	it('renders defaults, action, surface, icon override and dismiss behavior', async () => {
		const onAction = vi.fn();
		const onDismiss = vi.fn();
		const { container } = render(InlineError, {
			props: {
				title: 'Failure',
				description: 'Try later',
				actionLabel: 'Retry now',
				actionIcon: null,
				surface: 'outlined',
				onAction,
				onDismiss,
				class: 'ie'
			}
		});
		expect(container.textContent).toContain('Failure');
		expect(container.textContent).toContain('Try later');
		expect(container.querySelector('.ie')?.className).toContain('bg-canvas');
		expect(container.querySelectorAll('svg')).toHaveLength(2);
		await fireEvent.click(screen.getByRole('button', { name: 'Retry now' }));
		expect(onAction).toHaveBeenCalledTimes(1);
		await fireEvent.click(screen.getByRole('button', { name: 'Dismiss error' }));
		expect(onDismiss).toHaveBeenCalledTimes(1);
		expect(container.querySelector('[role="alert"]')).toBeNull();
	});

	it('does not show dismiss when dismissible is false', () => {
		const { container } = render(InlineError, { props: { dismissible: false } });
		expect(container.querySelector('[aria-label="Dismiss error"]')).toBeNull();
		expect(container.textContent).toContain('This section could not be loaded');
	});
});

describe('LoadingState', () => {
	it('renders label, sizes and class', () => {
		const { container } = render(LoadingState, { props: { label: 'Fetching', size: 'sm', class: 'ls' } });
		expect(container.textContent).toContain('Fetching');
		expect(container.querySelector('.ls')).toBeTruthy();
		expect(container.textContent.split('Fetching').length).toBeGreaterThanOrEqual(2);
		const defaults = render(LoadingState, { props: {} });
		expect(defaults.container.textContent).toContain('Loading…');
	});
});

describe('Marquee', () => {
	it('renders items twice with motion controls, configurable speed/direction/ariaLabel/class and pause', async () => {
		const { container } = render(Marquee, {
			props: { items: ['One', 'Two'], speed: 'fast', direction: 'right', ariaLabel: 'Ticker', class: 'mq' }
		});
		expect(container.querySelector('[aria-label="Ticker"]')).toBeTruthy();
		expect(container.querySelector('.mq')).toBeTruthy();
		expect(container.textContent.match(/One/g)?.length).toBe(2);
		const track = container.querySelector('.marquee-track') as HTMLElement;
		expect(track.style.animationDuration).toBe('14s');
		expect(track.style.animationDirection).toBe('reverse');
		const paused = screen.getByRole('button', { name: 'Paused' });
		await fireEvent.click(paused);
		expect(paused.getAttribute('aria-pressed')).toBe('true');
		expect(track.style.animationPlayState).toBe('paused');
		const running = screen.getByRole('button', { name: 'Running' });
		await fireEvent.click(running);
		expect(track.style.animationPlayState).toBe('running');
	});

	it('supports custom children snippet', () => {
		const { container } = render(Marquee, {
			props: { ariaLabel: 'Logos', children: snippet('<img alt="Logo" src="/logo.svg" />') }
		});
		expect(container.querySelectorAll('img')).toHaveLength(2);
	});
});

describe('NotFound', () => {
	it('renders defaults, custom content, imageSrc and action callbacks', async () => {
		const onAction = vi.fn();
		const { container, rerender } = render(NotFound, { props: {} });
		expect(container.textContent).toContain('Page not found');
		expect(container.querySelector('img')).toBeTruthy();
		expect(container.querySelector('button')).toBeNull();
		await rerender({ title: 'Missing', description: 'Gone', actionLabel: 'Home', onAction, imageSrc: '/404.svg', class: 'nf' });
		expect(container.textContent).toContain('Missing');
		expect(container.textContent).toContain('Gone');
		expect(container.querySelector('.nf')).toBeTruthy();
		expect(container.querySelector('img')?.getAttribute('src')).toBe('/404.svg');
		await fireEvent.click(container.querySelector('button')!);
		expect(onAction).toHaveBeenCalledTimes(1);
	});
});

describe('PageError', () => {
	it('renders defaults, custom labels, icon and both action callbacks', async () => {
		const onPrimary = vi.fn();
		const onSecondary = vi.fn();
		const { container } = render(PageError, {
			props: {
				title: 'Boom',
				description: 'Failed',
				primaryLabel: 'Try',
				secondaryLabel: 'Back',
				icon: ArrowUp,
				onPrimary,
				onSecondary,
				class: 'pe'
			}
		});
		expect(container.textContent).toContain('Boom');
		expect(container.textContent).toContain('Failed');
		expect(container.querySelector('svg.lucide-arrow-up')).toBeTruthy();
		expect(container.querySelector('.pe')).toBeTruthy();
		await fireEvent.click(container.querySelectorAll('button')[0]);
		await fireEvent.click(container.querySelectorAll('button')[1]);
		expect(onPrimary).toHaveBeenCalledTimes(1);
		expect(onSecondary).toHaveBeenCalledTimes(1);

		const defaults = render(PageError, { props: {} });
		expect(defaults.container.textContent).toContain('This page could not be loaded');
		expect(defaults.container.querySelectorAll('button')).toHaveLength(0);
	});
});

describe('Pill', () => {
	it('renders children/count, tones, variants, sizes, weights, radius and class', async () => {
		const { container } = render(Pill, {
			props: { tone: 'success', size: 'lg', variant: 'solid', weight: 'bold', radius: 'sm', class: 'pl' }
		});
		const span = container.querySelector('span')!;
		expect(span.textContent).toBe('');
		expect(span.className).toContain('text-white');
		expect(span.className).toContain('bg-success');
		expect(span.className).toContain('rounded-[var(--sida-radius-xs)]');
		expect(span.className).toContain('text-sm');
		expect(span.className).toContain('font-bold');
		expect(span.className).toContain('pl');

		const count = render(Pill, { props: { count: 150, max: 99, tone: 'danger', variant: 'subtle' } });
		expect(count.container.textContent).toBe('99+');
		const zero = render(Pill, { props: { count: 0 } });
		expect(zero.container.textContent).toBe('0');
		const toneClasses = (['neutral', 'accent', 'success', 'warning', 'danger', 'information'] as const).map((tone) => {
			const r = render(Pill, { props: { tone, variant: 'subtle' } });
			return r.container.querySelector('span')!.className;
		});
		expect(new Set(toneClasses).size).toBe(6);
		const sizeClasses = (['xs', 'sm', 'md', 'lg'] as const).map((size) => {
			const r = render(Pill, { props: { size } });
			return r.container.querySelector('span')!.className;
		});
		expect(new Set(sizeClasses).size).toBe(4);
		const weightClasses = (['normal', 'medium', 'semibold', 'bold'] as const).map((weight) => {
			const r = render(Pill, { props: { weight } });
			return r.container.querySelector('span')!.className;
		});
		expect(new Set(weightClasses).size).toBe(4);
		const rounded = render(Pill, { props: { radius: 'full', children: snippet('Live') } });
		expect(rounded.container.textContent).toContain('Live');
		expect(rounded.container.querySelector('span')?.className).toContain('rounded-full');
	});
});

describe('Progress', () => {
	it('renders value=50 as 50% on first paint with matching bar width', () => {
		const { container } = render(Progress, { props: { value: 50, max: 100, label: 'Uploading' } });
		expect(container.textContent).toContain('Uploading');
		expect(container.textContent).toContain('50%');
		const bar = container.querySelector('[role="progressbar"] > div') as HTMLElement;
		expect(bar.style.width).toBe('50%');
		expect(container.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('50');
	});

	it('supports max scaling, complete state, showValue, indeterminate, ariaLabel, icon and class', async () => {
		const { container, rerender } = render(Progress, {
			props: { value: 50, max: 200, label: 'Half', description: 'Details', ariaLabel: 'Upload progress', class: 'pr' }
		});
		expect(container.textContent).toContain('25%');
		expect(container.querySelector('.pr')).toBeTruthy();
		expect(container.querySelector('[role="progressbar"]')?.getAttribute('aria-label')).toBe('Upload progress');

		render(Progress, { props: { value: 100, max: 100, completeLabel: 'Finished' } });
		expect(screen.getByText('Finished')).toBeTruthy();
		const hidden = render(Progress, { props: { value: 25, showValue: false } });
		expect(hidden.container.textContent).not.toContain('%');
		const indet = render(Progress, { props: { indeterminate: true, label: 'Working' } });
		expect(indet.container.textContent).not.toContain('%');
		expect(indet.container.querySelector('[role="progressbar"]')?.hasAttribute('aria-valuenow')).toBe(false);
		const zero = render(Progress, { props: { value: -20, max: 0 } });
		expect(zero.container.textContent).toContain('0%');
		await rerender({ value: 0, max: 100, label: 'Uploading' });
	});
});

describe('Skeleton', () => {
	it('renders variants, motion classes, counts and class', () => {
		const { container } = render(Skeleton, { props: { variant: 'text', motion: 'shimmer', lines: 2, class: 'sk' } });
		expect(container.querySelector('[role="status"]')).toBeTruthy();
		expect(container.querySelector('.sk')).toBeTruthy();
		expect(container.querySelectorAll('.skeleton-bar--shimmer').length).toBe(3);
		const card = render(Skeleton, { props: { variant: 'card', motion: 'static' } });
		expect(card.container.querySelector('.animate-pulse')).toBeNull();
		expect(card.container.textContent).toContain('Loading media card');
		const table = render(Skeleton, { props: { variant: 'data', dataVariant: 'table', rows: 2 } });
		expect(table.container.querySelectorAll('.grid.grid-cols-\\[2fr_1fr_1fr\\]').length).toBe(3);
		const list = render(Skeleton, { props: { variant: 'data', dataVariant: 'list', rows: 2 } });
		expect(list.container.querySelectorAll('.size-8').length).toBe(2);
		const profile = render(Skeleton, { props: { variant: 'data', dataVariant: 'profile' } });
		expect(profile.container.querySelector('.size-12')).toBeTruthy();
		const dashboard = render(Skeleton, { props: { variant: 'data', dataVariant: 'dashboard' } });
		expect(dashboard.container.querySelectorAll('.grid-cols-2 > div').length).toBe(4);
	});
});

describe('Status', () => {
	it('maps status/label/sizes and class onto Pill', async () => {
		const { container, rerender } = render(Status, { props: { status: 'warning', label: 'At risk', size: 'sm', class: 'st' } });
		const span = container.querySelector('span')!;
		expect(container.textContent).toContain('At risk');
		expect(span.className).toContain('text-warning');
		expect(span.className).toContain('st');
		expect(span.className).toContain('px-2 py-0.5');
		await rerender({ status: 'information', label: 'Info', size: 'md' });
		expect(container.querySelector('span')?.className).toContain('text-information');
		expect(container.querySelector('span')?.className).toContain('text-sm');
	});
});

describe('Timer', () => {
	it('renders count-up default, countdown formatting, labels, sizes and digit hiding', async () => {
		const { container, rerender } = render(Timer, { props: {} });
		expect(container.textContent).toContain('00:00');
		expect(container.querySelector('[role="timer"]')?.getAttribute('aria-label')).toBeNull();
		await rerender({ duration: 65, label: 'Countdown', size: 'lg', class: 'tm' });
		expect(container.textContent).toContain('01:05');
		expect(container.querySelector('[role="timer"]')?.getAttribute('aria-label')).toBe('Countdown');
		expect(container.querySelector('.tm')).toBeTruthy();
		await rerender({ duration: 65, showDigits: false });
		expect(container.querySelector('[role="timer"]')?.textContent?.trim()).toBe('');
	});

	it('accepts running=false and zero duration safely', () => {
		const { container } = render(Timer, { props: { duration: 0, running: false } });
		expect(container.textContent).toContain('00:00');
	});
});

describe('YrkaWorking', () => {
	it('renders accessible hidden brand mark with class and token fills', () => {
		const { container } = render(YrkaWorking, { props: { class: 'yrka' } });
		const svg = container.querySelector('svg')!;
		expect(svg.getAttribute('aria-hidden')).toBe('true');
		expect(svg.getAttribute('class')).toContain('yrka');
		expect(container.innerHTML).toContain('var(--sida-brand-orange)');
		expect(container.innerHTML).toContain('var(--sida-brand-green)');
	});
});
