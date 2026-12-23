<script setup>
	import { ref } from 'vue'
	import { useRouter } from 'vue-router'
	import supabase from '../services/supabase.js'
	
	const router = useRouter()

	const email = ref('')
	const senha = ref('')

	const erroLogin = ref('')


	async function entrar() {
		erroLogin.value = ''
		const { error } = await supabase.auth.signInWithPassword({
			email: email.value,
			password: senha.value,
		})
		if (error) {
			erroLogin.value = 'Email ou Senha inválidos'
			return
		}

		router.replace('/admin/dashboard')
	}
</script>

<template>
	<main class="login">
		<form @submit.prevent="entrar">
			<div v-if="erroLogin" class="erro">
				<p>{{ erroLogin }}</p> 
			</div>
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
.erro {
	color: #f74f4f;
	font-size: 15px;
	font-weight: bold;
	text-align: center;
	background-color: #f7dada;
	border: 1px solid #f74f4f;
	box-shadow: 0 8px 24px -4px rgb(0 0 0 / 0.20);
}
</style>
