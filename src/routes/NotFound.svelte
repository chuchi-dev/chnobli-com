<svelte:head>
	<title>Page not found – Chnobli</title>
</svelte:head>

<div class="not-found">
	<h1>404</h1>
	<p>This page does not exist. <a href="/">Back to Chnobli</a></p>
</div>

<style lang="scss">
	:global {
		body {
			background-color: var(--gray-500);
			color: #fff;
		}
	}

	.not-found {
		display: flex;
		min-height: 100vh;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		padding: 2rem;
		text-align: center;
	}

	h1 {
		font-size: 12vmin;
		font-weight: 700;
		color: var(--accent-500);
	}

	a {
		color: var(--accent-500);
	}
</style>
