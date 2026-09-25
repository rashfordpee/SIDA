import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, searchForWorkspaceRoot } from 'vite';
import { fileURLToPath } from 'node:url';

// Project root without the `process` global (which needs @types/node):
// this config file's own directory is the root.
const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	server: {
		fs: {
			// The landing/mock assets live at the project root (`assets/`, `mock/`,
			// `lab/`, `docs/`), outside SvelteKit's default `src` allow-list. Allow
			// the project root so `/assets/...` hero images resolve in dev.
			allow: [searchForWorkspaceRoot(root), root]
		}
	}
});
