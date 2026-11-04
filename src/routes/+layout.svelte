<script lang="ts">
	import favicon from '#lib/assets/favicon.svg'
	import type { LayoutProps } from './$types'

	let { children }: LayoutProps = $props()

	const brand = 'Career Time'
	const title = 'Поиск работы на Career Time'
	const canonicalUrl = 'https://test.careertime.ru/'

	const description =
		`Найди работу на ${brand}. ` +
		'Открой для себя новые вакансии и компании,' +
		'найди единомышленников и команду мечты'
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="stylesheet" href="/styles.css" />

	<meta name="description" content={description} />

	<meta name="robots" content="index, follow, max-image-preview:large" />

	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={brand} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />

	<!-- Add these only after creating the actual assets in static/.

    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" href="/icon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

    <meta
        property="og:image"
        content="https://example.com/social-preview.jpg"
    />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta
        property="og:image:alt"
        content="YOUR_BRAND job search"
    />

    -->
</svelte:head>

<main>
	<div class="primary-content">
		{@render children()}
	</div>
</main>

<style>
	main {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
		padding: 0 2rem;
	}

	.primary-content {
		width: min(800px, 90vw);
	}
</style>
