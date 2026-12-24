<script setup>
	import { ref } from 'vue'

	defineProps({ promocoes: { type: Array, default: () => [] } })
	const emit = defineEmits(['editar', 'excluir'])

	// Formata sem usar Date, para o fuso não mudar o dia
	const formatarData = (data) => data?.slice(0, 10).split('-').reverse().join('/') ?? ''

	// id da promoção aguardando confirmação
	const confirmandoId = ref(null)

	function confirmarExclusao(promocao) {
		confirmandoId.value = null
		emit('excluir', promocao)
	}
</script>

<template>
	<section class="lista">
		<h2>Promoções</h2>

		<p v-if="!promocoes.length">Nenhuma promoção cadastrada ainda.</p>

		<ul v-else>
			<li v-for="promocao in promocoes" :key="promocao.id">
				<div class="dados">
					<strong>{{ promocao.nome }}</strong>
					<span>
						R$ {{ Number(promocao.preco_promocional).toFixed(2).replace('.', ',') }},
						de {{ formatarData(promocao.data_inicio) }} a {{ formatarData(promocao.data_fim) }},
						{{ promocao.ativa ? 'ativa' : 'inativa' }}
					</span>
				</div>
				<div v-if="confirmandoId === promocao.id" class="acoes">
					<span role="alert">Excluir esta promoção?</span>
					<button type="button" @click="confirmandoId = null">Cancelar</button>
					<button type="button" class="perigo" @click="confirmarExclusao(promocao)">Sim, excluir</button>
				</div>
				<div v-else class="acoes">
					<button type="button" @click="emit('editar', promocao)">Editar</button>
					<button type="button" @click="confirmandoId = promocao.id">Excluir</button>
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
