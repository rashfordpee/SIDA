import { ThumbsUp, Heart, PartyPopper, HandHeart, Lightbulb, Laugh } from '@lucide/svelte';

export interface Reaction {
	id: string;
	label: string;
	icon: any;
	color: string;
}

/**
 * The SIDA reaction set. Lucide icons keep the picker native to the ecosystem —
 * restrained, token-coloured, never emoji. "Like" doubles as the resting state.
 * Each reaction has a distinct fill colour drawn from SIDA status/brand tokens.
 */
export const reactions: Reaction[] = [
	{ id: 'like', label: 'Like', icon: ThumbsUp, color: 'var(--sida-product-accent)' },
	{ id: 'love', label: 'Love', icon: Heart, color: 'var(--sida-status-danger)' },
	{ id: 'celebrate', label: 'Celebrate', icon: PartyPopper, color: 'var(--sida-brand-orange)' },
	{ id: 'support', label: 'Support', icon: HandHeart, color: 'var(--sida-status-success)' },
	{ id: 'insightful', label: 'Insightful', icon: Lightbulb, color: 'var(--sida-status-information)' },
	{ id: 'funny', label: 'Funny', icon: Laugh, color: 'var(--sida-status-warning)' }
];
