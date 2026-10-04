import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
		runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
	},
	kit: {
		// Explicit Vercel adapter (v5 line — v7 requires SvelteKit 3).
		// Pinned runtime matches .nvmrc so local builds (any Node) agree with deploy.
		adapter: adapter({ runtime: 'nodejs22.x' }),
		alias: {
			$assets: './assets',
			$mock: './mock',
			$lab: './lab',
			$docs: './docs',
			$demo: './demo'
		}
	}
};

export default config;