import { getContext, setContext } from 'svelte';

export interface AppShellUser {
	name: string;
	avatar?: string | null;
}

export type ProfileSlot = 'header' | 'navFooter';

export interface AppShellContext {
	readonly navOpen: boolean;
	readonly hasNav: boolean;
	readonly navCollapsed: boolean;
	readonly asideOpen: boolean;
	readonly hasAside: boolean;
	readonly user?: AppShellUser;
	readonly profileSlot: ProfileSlot;
	openNav: () => void;
	closeNav: () => void;
	toggleNav: () => void;
	toggleAside: () => void;
}

const APP_SHELL_CONTEXT = Symbol('sida-app-shell');

export function setAppShellContext(context: AppShellContext): void {
	setContext(APP_SHELL_CONTEXT, context);
}

export function getAppShellContext(): AppShellContext | undefined {
	return getContext<AppShellContext | undefined>(APP_SHELL_CONTEXT);
}
