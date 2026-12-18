<script lang="ts">
	import { balloonRise, confetti, derivePalette, type Intensity } from './motion/engine';

	interface Props {
		/** The element to celebrate around; null fires a viewport-centered burst with no target highlight */
		target?: HTMLElement | null;
		/** when true, fires the celebration after `delay` */
		trigger?: boolean;
		/** Delay before the burst starts, in milliseconds */
		delay?: number;
		/** How long it lasts (ms) */
		duration?: number;
		/** Burst intensity: subtle, medium, or strong */
		intensity?: Intensity;
		/** override particle count independently of the intensity-driven confetti/balloon mix */
		particleCount?: 'subtle' | 'medium' | 'strong';
		/** Custom particle colours (defaults to the theme-derived palette) */
		palette?: string[];
		/** force reduced motion on/off; null = respect `prefers-reduced-motion` */
		reducedMotion?: boolean | null;
		/** switch on the account-anniversary treatment (balloons + banner + confetti) */
		anniversary?: boolean;
		/** member name surfaced on the anniversary banner */
		name?: string;
		/** pre-computed milestone duration, e.g. "2 years, 1 month, 5 days" */
		memberFor?: string;
		/** optional avatar image for the banner; absent = initials fallback */
		avatarSrc?: string | null;
		/** Runs when the burst finishes */
		onComplete?: () => void;
	}

	let {
		target = null,
		trigger = false,
		delay = 0,
		duration = 2200,
		intensity = 'subtle',
		particleCount,
		palette,
		reducedMotion = null,
		anniversary = false,
		name,
		memberFor,
		avatarSrc = null,
		onComplete
	}: Props = $props();

	const counts: Record<Intensity, number> = { subtle: 12, medium: 20, strong: 30 };
	const balloonCounts: Record<Intensity, number> = { subtle: 4, medium: 7, strong: 10 };
	const effectiveIntensity = $derived(particleCount ?? intensity);

	let systemReduced = $state(false);
	$effect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		systemReduced = mq.matches;
		const on = () => (systemReduced = mq.matches);
		mq.addEventListener('change', on);
		return () => mq.removeEventListener('change', on);
	});
	const reduced = $derived(reducedMotion ?? systemReduced);

	function initials(value?: string): string {
		if (!value) return '';
		return value
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((word) => word[0]?.toUpperCase() ?? '')
			.join('');
	}

	function fallbackPalette(): string[] {
		const root = getComputedStyle(document.documentElement);
		const grab = (token: string) => root.getPropertyValue(token).trim();
		return [
			grab('--sida-product-accent'),
			grab('--sida-product-accent-text'),
			grab('--sida-product-accent-subtle'),
			grab('--sida-border-default')
		].filter((c) => c && c !== 'transparent');
	}

	function mountAnniversaryBanner(opts: {
		name?: string;
		memberFor?: string;
		avatarSrc?: string | null;
		duration: number;
	}): () => void {
		const banner = document.createElement('div');
		banner.className = 'sida-anniversary-banner';
		banner.setAttribute('role', 'status');
		banner.setAttribute('aria-live', 'polite');

		const avatar = document.createElement('div');
		avatar.className = 'sida-anniversary-avatar';
		if (opts.avatarSrc) {
			const img = document.createElement('img');
			img.src = opts.avatarSrc;
			img.alt = '';
			avatar.appendChild(img);
		} else {
			avatar.textContent = initials(opts.name);
		}

		const body = document.createElement('div');
		const nameEl = document.createElement('p');
		nameEl.className = 'sida-anniversary-name';
		nameEl.textContent = opts.name ?? '';
		const memberEl = document.createElement('p');
		memberEl.className = 'sida-anniversary-memberfor';
		memberEl.textContent = opts.memberFor ? `Member for ${opts.memberFor}` : '';

		body.appendChild(nameEl);
		body.appendChild(memberEl);
		banner.appendChild(avatar);
		banner.appendChild(body);
		document.body.appendChild(banner);

		requestAnimationFrame(() => banner.classList.add('sida-anniversary-visible'));

		const exitTimer = setTimeout(() => {
			banner.classList.remove('sida-anniversary-visible');
			setTimeout(() => banner.remove(), 320);
		}, Math.max(0, opts.duration - 320));

		let removed = false;
		return () => {
			if (removed) return;
			removed = true;
			clearTimeout(exitTimer);
			banner.remove();
		};
	}

	$effect(() => {
		if (!trigger) return;
		let cleanupTimer: ReturnType<typeof setTimeout> | undefined;
		let cleanupConfetti: (() => void) | undefined;
		let cleanupBalloons: (() => void) | undefined;
		let cleanupBanner: (() => void) | undefined;

		const timer = setTimeout(() => {
			let colors: string[];
			let rect: { left: number; top: number; width: number; height: number };
			if (target) {
				const el = target;
				const bounds = el.getBoundingClientRect();
				rect = { left: bounds.left, top: bounds.top, width: bounds.width, height: bounds.height };
				colors = palette && palette.length > 0 ? palette : derivePalette(el);
				el.classList.add('sida-celebration-highlight');
			} else {
				// No target: burst from the centre of the viewport.
				rect = { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
				colors = palette && palette.length > 0 ? palette : fallbackPalette();
			}

			if (!reduced) {
				cleanupConfetti = confetti({
					rect,
					palette: colors,
					count: counts[effectiveIntensity],
					duration
				});
			}

			if (anniversary) {
				if (!reduced) {
					cleanupBalloons = balloonRise({
						count: balloonCounts[effectiveIntensity],
						palette: colors,
						duration
					});
				}
				cleanupBanner = mountAnniversaryBanner({ name, memberFor, avatarSrc, duration });
			}

			cleanupTimer = setTimeout(() => {
				target?.classList.remove('sida-celebration-highlight');
				cleanupConfetti?.();
				cleanupBanner?.();
				onComplete?.();
			}, duration);
		}, delay);

		return () => {
			clearTimeout(timer);
			clearTimeout(cleanupTimer);
			cleanupConfetti?.();
			cleanupBalloons?.();
			cleanupBanner?.();
			target?.classList.remove('sida-celebration-highlight');
		};
	});
</script>

<style>
	/* Momentary celebration emphasis applied to the target element. The highlight
	   is a temporary class — never a permanent glow — and is removed on completion
	   or unmount. */
	:global(.sida-celebration-highlight) {
		box-shadow:
			0 0 0 3px var(--sida-product-accent-subtle),
			0 0 0 6px var(--sida-product-accent-border),
			0 8px 24px -6px var(--sida-product-accent);
		transform: scale(1.06);
		transition:
			transform 300ms var(--sida-ease-emphasized),
			box-shadow 300ms var(--sida-ease-standard);
	}

	/* Anniversary banner: a non-blocking (pointer-events none), low z-index
	   announcement that surfaces the member's avatar, name and milestone duration.
	   Mounted imperatively to document.body, so its styles are :global. */
	:global(.sida-anniversary-banner) {
		position: fixed;
		top: max(16px, env(safe-area-inset-top));
		left: 50%;
		transform: translate(-50%, -8px);
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 12px 18px;
		border-radius: var(--sida-radius-sm);
		background: var(--sida-surface-elevated);
		border: 1px solid var(--sida-border-subtle);
		box-shadow: var(--sida-shadow-md);
		opacity: 0;
		z-index: 10;
		pointer-events: none;
		transition:
			opacity 300ms var(--sida-ease-standard),
			transform 300ms var(--sida-ease-standard);
	}

	:global(.sida-anniversary-banner.sida-anniversary-visible) {
		opacity: 1;
		transform: translate(-50%, 0);
	}

	:global(.sida-anniversary-avatar) {
		display: flex;
		flex: none;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		border-radius: 9999px;
		overflow: hidden;
		background: var(--sida-product-accent-subtle);
		color: var(--sida-product-accent-text);
		font-weight: 700;
		font-size: 16px;
	}

	:global(.sida-anniversary-avatar img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	:global(.sida-anniversary-name) {
		font-size: 14px;
		font-weight: 600;
		color: var(--sida-text-primary);
	}

	:global(.sida-anniversary-memberfor) {
		margin-top: 2px;
		font-size: 12px;
		color: var(--sida-text-secondary);
	}
</style>
