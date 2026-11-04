<script>
	import Button from '#lib/Button.svelte'
</script>

<svelte:head>
	<title>Создать аккаунт | Career Time</title>
</svelte:head>

<h1>Создать аккаунт</h1>
<form>
	<div class="two-columns">
		<div>
			<label>
				<span class="input-caption">Имя</span><br />
				<input type="text" name="firstname" placeholder="Фамилия" />
			</label>
		</div>
		<div>
			<label>
				<span class="input-caption">Фамилия</span><br />
				<input type="text" name="lastname" placeholder="Фамилия" />
			</label>
		</div>
		<div>
			<label>
				<span class="input-caption">Email</span><br />
				<input type="email" name="email" placeholder="Email" />
			</label>
		</div>
		<div>
			<label>
				<span class="input-caption">Дата рождения</span><br />
				<input type="date" name="birthdate" placeholder="Дата рождения" />
			</label>
		</div>
		<div></div>
		<div>
			<Button>Продолжить</Button>
		</div>
	</div>
</form>

<style>
	.two-columns {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2em;
	}
</style>
