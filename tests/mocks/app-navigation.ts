export const goto = async () => {};
export const invalidate = async () => {};
export const invalidateAll = async () => {};
export const preloadCode = async () => {};
export const preloadData = async () => {};
export const beforeNavigate = () => {};
const afterNavigateCallbacks: Array<() => void> = [];
export const afterNavigate = (fn: () => void) => {
	afterNavigateCallbacks.push(fn);
};
export const __triggerAfterNavigate = () => {
	for (const fn of afterNavigateCallbacks) fn();
};
export const onNavigate = () => {};
