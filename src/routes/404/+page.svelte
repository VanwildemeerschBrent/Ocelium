<script>
	import { resolve } from '$app/paths';
	import '../../app.css';
</script>

<svelte:head>
	<title>Page not found | Ocelium</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main>
	<a href={resolve('/')} class="logo">
		<img src="/logo.svg" alt="Ocelium home" width="162" height="34" />
	</a>
	<h1>Page not found</h1>
	<p>The page you were looking for doesn't exist or has moved.</p>
	<a class="home" href={resolve('/')}>Go to the home page</a>
</main>

<style>
	main {
		display: grid;
		place-content: center;
		justify-items: center;
		gap: 1rem;
		min-height: 100vh;
		min-height: 100dvh;
		padding: 2rem 1.5rem;
		text-align: center;
	}

	.logo img {
		display: block;
		width: min(16rem, 70vw);
		height: auto;
		margin-bottom: 1rem;
	}

	h1 {
		font-size: 2rem;
		font-weight: 600;
	}

	.home {
		color: var(--ink);
		font-weight: 600;
	}
</style>
