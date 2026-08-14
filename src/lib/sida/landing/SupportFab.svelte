<script lang="ts">
	import { MessageCircle, X } from 'lucide-svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';

	interface Props {
		name?: string;
	}

	let { name = 'the product' }: Props = $props();

	let panelOpen = $state(false);
	let nearFooter = $state(false);

	// Fade the floating control out while the footer is in view so it never
	// covers footer links or the copyright line (HCD: FAB may collapse
	// during active scrolling). The open panel stays available until dismissed.
	$effect(() => {
		const footer = document.querySelector('footer');
		if (!footer) return;
		const update = () => {
			nearFooter = footer.getBoundingClientRect().top <= window.innerHeight;
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update, { passive: true });
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	});

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') panelOpen = false;
	}

	const inset =
		'right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))]';
</script>

<svelte:window onkeydown={onKeydown} />

{#if panelOpen}
	<div class="fixed inset-0 z-30" onclick={() => (panelOpen = false)} aria-hidden="true"></div>
{/if}

<div
	class="fixed z-40 flex flex-col items-end gap-3 transition-opacity duration-200 ease-standard {inset} {nearFooter && !panelOpen ? 'pointer-events-none opacity-0' : 'opacity-100'}"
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