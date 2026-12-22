<script setup>
	import { ref } from 'vue'
	
	const email = ref('')
	const senha = ref('')

	function entrar() {
		console.log(email)
		console.log(senha)
	}
</script>

<template>
	<main class="login">
		<form @submit.prevent="entrar">
			<label for="email">Email</label>
			<input id="email" v-model="email" type="email" required />

			<label for="senha">Senha</label>
			<input id="senha" v-model="senha" type="password" required />

			<button type="submit">Entrar</button>
		</form>
	</main>
</template>

<style scoped>
.login {
  width: min(90%, 380px);
  margin: 100px auto;
}

form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

input {
  padding: 10px;
}

button {
  padding: 12px;
  cursor: pointer;
}
</style>
