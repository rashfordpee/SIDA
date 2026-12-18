<script lang="ts">
	import { MessageCircle, X } from '@lucide/svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';

	interface Props {
		name?: string;
	}

	let { name = 'the product' }: Props = $props();

	let panelOpen = $state(false);
	// Docked above the footer whenever the footer is in view so the FAB stays
	// persistently visible on short landing pages while never covering the
	// footer links or copyright line (HCD: FAB may dock/collapse while
	// scrolling). The open panel stays available until dismissed.
	let dockedBottom = $state(16);

	$effect(() => {
		let raf = 0;
		const update = () => {
			const footer = document.querySelector('footer');
			if (!footer) return;
			const vh = window.innerHeight;
			const footerTop = footer.getBoundingClientRect().top;
			if (footerTop > vh) {
				dockedBottom = 16;
				return;
			}
			// The TrustStrip sits directly above the footer. Dock above the
			// top of whichever of the two is higher so the FAB never covers
			// the strip or the footer links/copyright line.
			const strip = document.querySelector('[data-trust-strip]');
			const anchorTop = strip ? Math.min(strip.getBoundingClientRect().top, footerTop) : footerTop;
			dockedBottom = Math.max(16, vh - anchorTop + 16);
		};
		const schedule = () => {
			if (raf) return;
			raf = requestAnimationFrame(() => {
				raf = 0;
				update();
			});
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update, { passive: true });
		window.addEventListener('load', schedule, { passive: true });
		const mo = new MutationObserver(schedule);
		mo.observe(document.body, { childList: true, subtree: true });
		const t = setTimeout(update, 250);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
			window.removeEventListener('load', schedule);
			mo.disconnect();
			clearTimeout(t);
			if (raf) cancelAnimationFrame(raf);
		};
	});

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') panelOpen = false;
	}

	const inset =
		'right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))]';
	const bottom = $derived('max(' + dockedBottom + 'px, env(safe-area-inset-bottom))');
</script>

<svelte:window onkeydown={onKeydown} />

{#if panelOpen}
	<div class="fixed inset-0 z-30" onclick={() => (panelOpen = false)} aria-hidden="true"></div>
{/if}

<div
	class="fixed z-40 flex flex-col items-end gap-3 {inset}"
	style:bottom={bottom}
>
	{#if panelOpen}
		<div
			class="w-[min(20rem,calc(100vw-2rem))] rounded-[var(--sida-radius-sm)] border border-line-default bg-panel p-4 shadow-lg"
			role="dialog"
			aria-label="Support"
		>
			<h2 class="text-sm font-semibold text-ink">Support</h2>
			<p class="mt-2 text-sm leading-relaxed text-ink-secondary">
				Need a hand with {name}? Contact our support team and we will help you get the most out of your
				YOUreka products.
			</p>
		</div>
	{/if}

	<Tooltip content="Support" placement="left" direction="top" show={!panelOpen}>
		<IconButton
			label={panelOpen ? 'Close support' : 'Open support'}
			size="large"
			onclick={() => (panelOpen = !panelOpen)}
			class="border border-line-default bg-panel shadow-md"
		>
			{#if panelOpen}
				<X size={20} />
			{:else}
				<MessageCircle size={20} />
			{/if}
		</IconButton>
	</Tooltip>
</div>