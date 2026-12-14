<script>
	import '../app.css';
	import bg from '#lib/assets/bg.webp';
</script>

<header class="hero">
	<img src={bg} class="hero-bg" alt="" width="1200" height="803" fetchpriority="high" />
	<h1 class="hero-logo">
		<img src="/logo.svg" alt="Ocelium – Digital Solutions" width="162" height="34" />
	</h1>
</header>

<style>
	.hero {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 100vh;
		min-height: 100dvh;
		overflow: hidden;
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		z-index: -1;
	}

	.hero-logo {
		width: min(30rem, 80vw);
	}

	.hero-logo img {
		display: block;
		width: 100%;
		height: auto;
	}
</style>
