<script>
	import '../app.css';
	import bg from '#lib/assets/bg.webp';

	const services = [
		{
			title: 'Websites and web applications',
			text: 'Fast, accessible websites and web applications, designed around what your visitors need to do and built to be found in search.'
		},
		{
			title: 'Custom software',
			text: 'Software built for the way your business works: internal tools, integrations between the systems you already use, and automation of repetitive work.'
		},
		{
			title: 'Digital marketing',
			text: 'Search engine optimisation, content and online campaigns that bring the right people to your business and turn visits into customers.'
		}
	];

	const faqs = [
		{
			question: 'What does Ocelium do?',
			answer:
				'Ocelium is a digital solutions company. We build websites, web applications and custom software, and we run digital marketing such as SEO, content and online campaigns.'
		},
		{
			question: 'Who does Ocelium work with?',
			answer:
				'Businesses that want to grow online: from companies that need their first professional website to teams that need custom software or more visibility in search.'
		},
		{
			question: 'Can Ocelium help with both the website and the marketing?',
			answer:
				'Yes. Because we build and market, the website, the software behind it and the campaigns that bring visitors to it are planned together instead of by separate suppliers.'
		}
	];

	const year = new Date().getFullYear();

	const description =
		'Ocelium builds websites, web applications and custom software, and runs digital marketing that helps businesses grow online.';

	// Structured data must match the visible content on the page.
	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': 'https://ocelium.io/#organization',
				name: 'Ocelium',
				url: 'https://ocelium.io/',
				logo: 'https://ocelium.io/logo.svg',
				image: 'https://ocelium.io/og-image.jpg',
				description,
				knowsAbout: services.map((service) => service.title)
			},
			{
				'@type': 'WebSite',
				'@id': 'https://ocelium.io/#website',
				url: 'https://ocelium.io/',
				name: 'Ocelium',
				publisher: { '@id': 'https://ocelium.io/#organization' }
			},
			{
				'@type': 'FAQPage',
				mainEntity: faqs.map((faq) => ({
					'@type': 'Question',
					name: faq.question,
					acceptedAnswer: { '@type': 'Answer', text: faq.answer }
				}))
			}
		]
	};

	// Escape "<" so the JSON can never close the surrounding script tag.
	const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</${'script'}>`;
</script>

<svelte:head>
	<title>Ocelium | Software Development & Digital Marketing</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://ocelium.io/" />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Ocelium" />
	<meta property="og:url" content="https://ocelium.io/" />
	<meta property="og:title" content="Ocelium | Software Development & Digital Marketing" />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://ocelium.io/og-image.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Ocelium – Digital Solutions logo" />
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Ocelium | Software Development & Digital Marketing" />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="https://ocelium.io/og-image.jpg" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static, escaped JSON-LD -->
	{@html jsonLdScript}
</svelte:head>

<header class="hero">
	<img src={bg} class="hero-bg" alt="" width="1200" height="803" fetchpriority="high" />
	<div class="hero-content">
		<h1 class="hero-logo">
			<img src="/logo.svg" alt="Ocelium – Digital Solutions" width="162" height="34" />
		</h1>
		<p class="tagline">Software development and digital marketing for growing businesses.</p>
		<a class="cta" href="#services">See what we do</a>
	</div>
</header>

<main>
	<section id="services" aria-labelledby="services-title">
		<h2 id="services-title">What we do</h2>
		<ul class="services">
			{#each services as service (service.title)}
				<li>
					<h3>{service.title}</h3>
					<p>{service.text}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section id="about" aria-labelledby="about-title">
		<h2 id="about-title">About Ocelium</h2>
		<p>
			Ocelium helps businesses thrive in the digital world. We combine software development and
			digital marketing, so the tools you build and the way people find them work together from the
			start.
		</p>
	</section>

	<section id="faq" aria-labelledby="faq-title">
		<h2 id="faq-title">Frequently asked questions</h2>
		<dl class="faq">
			{#each faqs as faq (faq.question)}
				<dt>{faq.question}</dt>
				<dd>{faq.answer}</dd>
			{/each}
		</dl>
	</section>
</main>

<footer>
	<p>© {year} Ocelium</p>
</footer>

<style>
	.hero {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 100vh;
		min-height: 100dvh;
		padding: 2rem 1.5rem;
		overflow: hidden;
		text-align: center;
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		z-index: -1;
	}

	.hero-content {
		display: grid;
		justify-items: center;
		gap: 1.5rem;
	}

	.hero-logo {
		width: min(30rem, 80vw);
	}

	.hero-logo img {
		display: block;
		width: 100%;
		height: auto;
	}

	.tagline {
		max-width: 32ch;
		font-size: clamp(1.125rem, 2.5vw, 1.375rem);
	}

	.cta {
		padding: 0.75rem 1.5rem;
		border: 2px solid var(--ink);
		border-radius: 999px;
		color: var(--ink);
		font-weight: 600;
		text-decoration: none;
		background: rgb(255 255 255 / 0.7);
	}

	.cta:hover,
	.cta:focus-visible {
		background: var(--ink);
		color: #fff;
	}

	main {
		max-width: 64rem;
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	section {
		padding: 4rem 0;
		border-bottom: 1px solid var(--line);
	}

	section:last-child {
		border-bottom: 0;
	}

	h2 {
		margin-bottom: 1.5rem;
		font-size: clamp(1.5rem, 3vw, 2rem);
		font-weight: 600;
	}

	h3 {
		margin-bottom: 0.5rem;
		font-size: 1.125rem;
		font-weight: 600;
	}

	section > p {
		max-width: 60ch;
	}

	.services {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 1.5rem;
	}

	.services li {
		padding: 1.5rem;
		border: 1px solid var(--line);
		border-radius: 0.75rem;
	}

	.faq dt {
		margin-top: 1.5rem;
		font-weight: 600;
	}

	.faq dt:first-child {
		margin-top: 0;
	}

	.faq dd {
		max-width: 60ch;
		margin-top: 0.5rem;
		color: var(--muted);
	}

	footer {
		padding: 2rem 1.5rem;
		text-align: center;
		color: var(--muted);
		font-size: 0.875rem;
	}
</style>
