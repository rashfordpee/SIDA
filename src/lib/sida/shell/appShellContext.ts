import { getContext, setContext } from 'svelte';

export interface AppShellContext {
	readonly navOpen: boolean;
	readonly hasNav: boolean;
	openNav: () => void;
	closeNav: () => void;
}

const APP_SHELL_CONTEXT = Symbol('sida-app-shell');

export function setAppShellContext(context: AppShellContext): void {
	setContext(APP_SHELL_CONTEXT, context);
}

export function getAppShellContext(): AppShellContext | undefined {
	return getContext<AppShellContext | undefined>(APP_SHELL_CONTEXT);
}
