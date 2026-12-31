import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';
import { fileURLToPath } from 'node:url';

const alias = {
	$lib: fileURLToPath(new URL('./src/lib', import.meta.url)),
	'$app/state': fileURLToPath(new URL('./tests/mocks/app-state.ts', import.meta.url)),
	'$app/navigation': fileURLToPath(new URL('./tests/mocks/app-navigation.ts', import.meta.url))
};

export default defineConfig({
	test: {
		projects: [
			{
				plugins: [svelte(), svelteTesting()],
				resolve: { alias },
				test: {
					name: 'client',
					environment: 'jsdom',
					setupFiles: ['./tests/setup.ts'],
					include: ['tests/**/*.test.ts'],
					exclude: ['tests/ssr.test.ts']
				}
			},
			{
				plugins: [svelte()],
				resolve: { alias },
				test: {
					name: 'ssr',
					environment: 'node',
					include: ['tests/ssr.test.ts']
				}
			}
		]
	}
});
