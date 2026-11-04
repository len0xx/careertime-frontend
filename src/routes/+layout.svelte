<script lang="ts">
	import favicon from '#lib/assets/favicon.svg'
	import type { LayoutProps } from './$types'

	let { children }: LayoutProps = $props()
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="stylesheet" href="/styles.css" />
</svelte:head>

<main>
    {@render children()}
</main>
