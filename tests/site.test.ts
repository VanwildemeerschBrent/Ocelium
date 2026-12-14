import { expect, test } from '@playwright/test';

test.describe('home page', () => {
	test('renders its content without JavaScript', async ({ browser }) => {
		const context = await browser.newContext({ javaScriptEnabled: false });
		const page = await context.newPage();
		await page.goto('/');

		await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
			'Ocelium – Digital Solutions'
		);
		await expect(page.getByRole('heading', { level: 2, name: 'What we do' })).toBeVisible();
		await expect(page.getByRole('heading', { level: 3 })).toHaveCount(3);
		await context.close();
	});

	test('has complete SEO meta tags', async ({ page }) => {
		await page.goto('/');

		await expect(page).toHaveTitle(/Ocelium/);
		await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\w+/);
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			'https://ocelium.io/'
		);
		await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
			'content',
			'https://ocelium.io/'
		);
		await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
			'content',
			/^https:\/\/ocelium\.io\/.+\.(jpg|png)$/
		);
		await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
			'content',
			'summary_large_image'
		);
	});

	test('has valid structured data that matches the visible FAQ', async ({ page }) => {
		await page.goto('/');

		const json = await page.locator('script[type="application/ld+json"]').textContent();
		const data = JSON.parse(json ?? '{}');
		const types = data['@graph'].map((node: { '@type': string }) => node['@type']);
		expect(types).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'FAQPage']));

		const faq = data['@graph'].find((node: { '@type': string }) => node['@type'] === 'FAQPage');
		for (const question of faq.mainEntity) {
			await expect(page.getByText(question.name, { exact: true })).toBeVisible();
		}
	});

	test('loads without console errors or CSP violations', async ({ page }) => {
		const errors: string[] = [];
		page.on('console', (message) => {
			if (message.type() === 'error') errors.push(message.text());
		});
		page.on('pageerror', (error) => errors.push(error.message));

		await page.goto('/');
		await page.waitForLoadState('networkidle');

		expect(errors).toEqual([]);
		await expect(page.locator('meta[http-equiv="content-security-policy"]')).toHaveAttribute(
			'content',
			/default-src 'self'/
		);
	});

	test('does not overflow horizontally on mobile', async ({ page }) => {
		await page.setViewportSize({ width: 360, height: 740 });
		await page.goto('/');

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth > document.documentElement.clientWidth
		);
		expect(overflow).toBe(false);
	});
});

test('404 page is branded and not indexed', async ({ page }) => {
	await page.goto('/404');

	await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
	await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test('robots.txt points to the sitemap', async ({ request }) => {
	const robots = await (await request.get('/robots.txt')).text();
	expect(robots).toContain('Sitemap: https://ocelium.io/sitemap.xml');

	const sitemap = await request.get('/sitemap.xml');
	expect(sitemap.ok()).toBe(true);
	expect(await sitemap.text()).toContain('<loc>https://ocelium.io/</loc>');
});
