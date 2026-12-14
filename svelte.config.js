import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/kit/vite';
const dev = process.argv.includes('dev');

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		adapter: adapter({
			// No `fallback`: every route is prerendered. A fallback named
			// index.html would overwrite the prerendered home page with an
			// empty client-side shell.
			pages: 'build',
			assets: 'build'
		}),
		paths: {
			base: dev ? '' : '',
		},
		appDir: 'internal',
	}
};

export default config;
