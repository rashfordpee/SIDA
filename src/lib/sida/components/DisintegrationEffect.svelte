<script lang="ts">
	import type { Snippet } from 'svelte';
	import { burst, derivePalette, type Intensity } from './motion/engine';

	interface Props {
		/** when true, the wrapped item disintegrates */
		trigger?: boolean;
		/** How long it lasts (ms) */
		duration?: number;
		/** Particle intensity: subtle, medium, or strong */
		intensity?: Intensity;
		/** override particle count independently of the intensity setting */
		particleCount?: 'subtle' | 'medium' | 'strong';
		/** optional explicit particle palette; defaults to theme-derived colours */
		palette?: string[];
		/** force reduced motion on/off; null = respect `prefers-reduced-motion` */
		reducedMotion?: boolean | null;
		/** Runs when the disintegration finishes */
		onComplete?: () => void;
		/** Extra classes on the root element. */
		class?: string;
		/** The content that dissolves */
		children?: Snippet;
	}

	let {
		trigger = false,
		duration = 600,
		intensity = 'medium',
		particleCount,
		palette,
		reducedMotion = null,
		onComplete,
		class: klass = '',
		children
	}: Props = $props();

	let root = $state<HTMLElement>();
	let fading = $state(false);

	const counts: Record<Intensity, number> = { subtle: 20, medium: 40, strong: 70 };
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

	$effect(() => {
		if (!trigger || !root) return;
		const el = (root.firstElementChild as HTMLElement | null) ?? root;
		const rect = el.getBoundingClientRect();
		const colors = palette && palette.length > 0 ? palette : derivePalette(el);

		fading = true;
		let cancel: (() => void) | undefined;
		let timer: ReturnType<typeof setTimeout> | undefined;

		if (reduced) {
			timer = setTimeout(() => {
				fading = false;
				onComplete?.();
			}, Math.min(duration, 400));
		} else {
			cancel = burst({
				rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
				palette: colors,
				count: counts[effectiveIntensity],
				duration,
				mode: 'disintegrate'
			});
			timer = setTimeout(() => {
				cancel?.();
				fading = false;
				onComplete?.();
			}, duration);
		}

		return () => {
			cancel?.();
			if (timer) clearTimeout(timer);
		};
	});
</script>

<div
	bind:this={root}
	class="transition-[opacity,transform] {fading ? 'scale-[0.97] opacity-0' : 'opacity-100'} {klass}"
	style:transition-duration={fading ? `${Math.min(duration, 400)}ms` : undefined}
>
	{@render children?.()}
</div>
