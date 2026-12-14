# Ocelium website

The company website at [ocelium.io](https://ocelium.io): one prerendered SvelteKit page, hosted on
GitHub Pages behind Cloudflare.

## Development

Requires Node.js 24 (see `.nvmrc`, also used by CI) and npm 11.

```bash
npm install
npm run dev        # dev server on http://localhost:5173
npm run build      # static site in build/
npm run preview    # serve build/ on http://localhost:4173
```

## Checks

```bash
npm run check      # svelte-check and TypeScript
npm run lint       # Prettier and ESLint
npm run format     # fix formatting
npx playwright install chromium   # once
npm test           # Playwright tests against the production build
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: check, lint and test, then build and
publish `build/` to the `gh-pages` branch, which GitHub Pages serves. Pull requests run the checks
only.

`npm run deploy` publishes from your machine as a fallback. `npm run build` never deploys.

## Project layout

| Path                      | What it is                                                    |
| ------------------------- | ------------------------------------------------------------- |
| `src/routes/+page.svelte` | Home page: content, meta tags and JSON-LD structured data     |
| `src/routes/404/`         | 404 page, served by GitHub Pages for unknown URLs             |
| `src/app.html`            | Site-wide HTML shell                                          |
| `vite.config.js`          | SvelteKit config: static adapter and Content Security Policy  |
| `static/`                 | Files copied as-is: CNAME, favicon, logo, robots.txt, sitemap |
| `tests/`                  | Playwright tests                                              |

## Content and SEO

- The services and FAQ answers are arrays at the top of `src/routes/+page.svelte`. The JSON-LD is
  generated from them, so the structured data always matches the visible text.
- Update `<lastmod>` in `static/sitemap.xml` and the summary in `static/llms.txt` when the content
  changes.
- Add pages to `static/sitemap.xml` and `static/llms.txt` when you add routes.
- When the business has public contact details, add them to the page and to the `Organization`
  JSON-LD (`email`, `address`, `sameAs` links to LinkedIn and other profiles).

## Settings outside this repository

These can't be set in code on GitHub Pages and are configured in Cloudflare or DNS:

- **Security headers** (Cloudflare → Rules → Transform Rules → Modify response header):
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy: frame-ancestors 'none'` (a `<meta>` CSP can't set this)
- **HSTS** (SSL/TLS → Edge Certificates): add `includeSubDomains`, and consider preload.
- **CAA DNS record** limiting certificate issuance to the CAs Cloudflare uses.
- **AI crawlers** (Security → Bots / AI Crawl Control): make sure they aren't blocked if the site
  should be cited by AI assistants. Cloudflare's managed robots.txt is merged with
  `static/robots.txt`.
- **Search Console and Bing Webmaster Tools**: submit `https://ocelium.io/sitemap.xml`.
- **Business profiles**: claim Ocelium on LinkedIn and Google Business Profile, using the same
  name and description as the site.
