<script lang="ts">
	import Button from '#lib/Button.svelte'
</script>

<svelte:head>
	<title>Поиск работы на Career Time</title>
</svelte:head>

<section>
	<h1>careertime.ru</h1>
	<p>Найди реальную работу</p>
	<br />
	<p><a href="/auth/sign-in"><Button>Зарегистрироваться</Button></a></p>
</section>

<style>
	section {
		display: flex;
		position: relative;
		align-items: center;
		justify-content: center;
		text-align: center;
		min-height: 100dvh;
		flex-direction: column;
	}

	section > * {
		display: block;
		position: relative;
		min-width: 100%;
	}

	p {
		font-size: clamp(0.8rem, 5vw, 2rem);
	}
</style>
