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
			appDir: 'internal',
			// Prerendered pages get this policy as a <meta> tag. SvelteKit adds
			// hashes for its own inline scripts. frame-ancestors can't be set in
			// a <meta> tag; set it as a response header at Cloudflare instead.
			csp: {
				mode: 'hash',
				directives: {
					'default-src': ['self'],
					'script-src': ['self'],
					'style-src': ['self'],
					// SvelteKit's route announcer sets an inline style attribute.
					'style-src-attr': ['unsafe-inline'],
					'img-src': ['self'],
					'font-src': ['self'],
					'connect-src': ['self'],
					'base-uri': ['self'],
					'form-action': ['none'],
					'object-src': ['none'],
					'upgrade-insecure-requests': true
				}
			}
		})
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
