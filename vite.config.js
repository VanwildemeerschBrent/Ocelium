import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			// No `fallback`: every route is prerendered. A fallback named
			// index.html would overwrite the prerendered home page with an
			// empty client-side shell.
			adapter: adapter({ pages: 'build', assets: 'build' }),
			appDir: 'internal'
		})
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
