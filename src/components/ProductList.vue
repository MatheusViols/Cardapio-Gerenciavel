<script setup>
	import { ref } from 'vue'

	defineProps({ produtos: { type: Array, default: () => [] } })
	const emit = defineEmits(['editar', 'excluir'])

	// id do produto aguardando confirmação
	const confirmandoId = ref(null)

	function confirmarExclusao(produto) {
		confirmandoId.value = null
		emit('excluir', produto)
	}
</script>

<template>
	<section class="lista">
		<h2>Produtos</h2>

		<p v-if="!produtos.length">Nenhum produto cadastrado ainda.</p>

		<ul v-else>
			<li v-for="produto in produtos" :key="produto.id">
				<div class="dados">
					<strong>{{ produto.nome }}</strong>
					<span>
						R$ {{ Number(produto.preco).toFixed(2).replace('.', ',') }},
						{{ produto.disponivel ? 'disponível' : 'indisponível' }}
					</span>
				</div>
				<div v-if="confirmandoId === produto.id" class="acoes">
					<span role="alert">Excluir este produto?</span>
					<button type="button" @click="confirmandoId = null">Cancelar</button>
					<button type="button" class="perigo" @click="confirmarExclusao(produto)">Sim, excluir</button>
				</div>
				<div v-else class="acoes">
					<button type="button" @click="emit('editar', produto)">Editar</button>
					<button type="button" @click="confirmandoId = produto.id">Excluir</button>
				</div>
			</li>
		</ul>
	</section>
</template>

<style scoped>
.lista {
	margin-top: 35px;
	color: #352a28;
}

ul {
	list-style: none;
	margin: 0;
	padding: 0;
	background: #fff;
	border: 1px solid #eee7e4;
	border-radius: 12px;
}

li {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	gap: 16px;
	padding: 14px 18px;
}

li + li {
	border-top: 1px solid #eee7e4;
}

.dados {
	display: flex;
	flex-direction: column;
	min-width: 0;
	overflow-wrap: anywhere;
}

.dados span {
	font-size: 13px;
	color: #746966;
}

.acoes {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 8px;
	margin-left: auto;
	font-size: 14px;
}

button {
	padding: 8px 16px;
	border: 1px solid #8b2635;
	border-radius: 8px;
	background: #fff;
	color: #8b2635;
	font-weight: bold;
	cursor: pointer;
}
.perigo {
	border-color: #c62828;
	background: #c62828;
	color: #fff;
}
</style>
