/**
 * Pre-hydration theme seeder for SIDA consumers.
 *
 * SvelteKit renders `app.html` before the app hydrates, so the persisted
 * theme/product/font-size scopes must land on `<html>` BEFORE first paint —
 * otherwise hydration renders identically-looking markup with the wrong
 * scope and every subtree cross-fades (or rem-shifts) on reload. Paste
 * this script into your `app.html` `<head>`, before `%sveltekit.head%`:
 *
 *   <script>
 *     {SIDA_THEME_INIT_SCRIPT}
 *   </script>
 *
 * (Render the constant into the tag — it is already the script body, not
 * an HTML snippet.) Kept in sync with this repo's `src/app.html` by
 * `scripts/guard-theme-init-sync.mjs`.
 */
export const SIDA_THEME_INIT_SCRIPT = `
// Pre-hydration scope seeding: apply persisted theme/product/font-size
// classes to <html> BEFORE first paint so hydration renders identically
// and no post-paint transition (or rem shift) ever plays on reload.
// Mirrors readPersisted()/DEFAULTS in sida/foundation/stores.ts —
// <html> is the single scope owner; inner wrappers carry no theme.
// sida-preload disarms ALL transitions until hydration releases it —
// otherwise each subtree cross-fades light→dark one by one.
try {
	var s = JSON.parse(localStorage.getItem('sida:settings') || '{}');
	var root = document.documentElement;
	root.classList.add('theme-' + (s.theme || 'light'));
	// No product fallback: an empty/unregistered product adds no
	// scope (neutral :root accent) until the host activates one.
	if (s.product) root.classList.add('sida-product-' + s.product);
	root.classList.add('font-size-' + (s.fontSize || 'default'));
	root.classList.add('sida-preload');
} catch (e) {
	/* storage unavailable — SSR defaults stand */
}
`.trim();
