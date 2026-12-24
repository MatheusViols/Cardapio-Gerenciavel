<script setup>
	import { ref, onMounted } from 'vue'
	import { useDashboard } from '../composables/useDashboard.js'

	import ProductForm from '../components/ProductForm.vue'
	import ProductList from '../components/ProductList.vue'

	import PromotionForm from '../components/PromotionForm.vue'
	import PromotionList from '../components/PromotionList.vue'
	
	import supabase from '../services/supabase.js'

	const {
		produtos,
		promocoes,
		carregando,
		erro,
		totalProdutos,
		produtosIndisponiveis,
		promocoesAtivas,
		promocoesEncerrandoHoje,
		carregarDados
	} = useDashboard()


	const mostrarFormProduto = ref(false)


	const produtoEmEdicao = ref(null)

	function abrirEdicao(produto) {
		produtoEmEdicao.value = produto
		mostrarFormProduto.value = true
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	function fecharForm() {
		produtoEmEdicao.value = null
		mostrarFormProduto.value = false
	}


	const mostrarFormPromocao = ref(false)
	const promocaoEmEdicao = ref(null)
	const areaPromocoes = ref(null)

	function abrirFormPromocao(promocao = null) {
		promocaoEmEdicao.value = promocao
		mostrarFormPromocao.value = true
		areaPromocoes.value.scrollIntoView({ behavior: 'smooth' })
	}

	function fecharFormPromocao() {
		promocaoEmEdicao.value = null
		mostrarFormPromocao.value = false
	}

	function aoSalvarProduto() {
		fecharForm()
		carregarDados()
	}

	const erroExclusao = ref('')

async function excluirProduto(produto) {
	erroExclusao.value = ''

	// .single() gera erro se o RLS impedir a exclusão
	const { error } = await supabase
		.from('produtos')
		.delete()
		.eq('id', produto.id)
		.select()
		.single()

	if (error) {
		console.error('Erro ao excluir produto:', error)
		erroExclusao.value = `Não foi possível excluir "${produto.nome}".`
		return
	}

	// A imagem só é apagada depois que o produto saiu da tabela
	if (produto.imagem) {
		const remocao = await supabase.storage.from('images').remove([produto.imagem])
		if (remocao.error) console.warn('Imagem não removida:', remocao.error)
	}

	if (produtoEmEdicao.value?.id === produto.id) fecharForm()
	carregarDados()
}

function aoSalvarPromocao() {
	fecharFormPromocao()
	carregarDados()
}

const erroExclusaoPromocao = ref('')

async function excluirPromocao(promocao) {
	erroExclusaoPromocao.value = ''

	// Não apaga: apenas desativa a promoção
	const { error } = await supabase
		.from('promocoes')
		.update({ ativa: false })
		.eq('id', promocao.id)
		.select()
		.single()

	if (error) {
		console.error('Erro ao desativar promoção:', error)
		erroExclusaoPromocao.value = `Não foi possível desativar "${promocao.nome}".`
		return
	}

	if (promocaoEmEdicao.value?.id === promocao.id) fecharFormPromocao()
	carregarDados()
}
</script>

<template>
		<main class="dashboard">

			<!-- Cabeçalho -->
			<header class="dashboard-header">
				<div>
					<span class="subtitulo">PAINEL ADMINISTRATIVO</span>
					<h1>Visão geral</h1>
					<p>Acompanhe o estado atual do seu cardápio.</p>
				</div>
			</header>

			<button v-if="!mostrarFormProduto" class="novo-produto" @click="mostrarFormProduto = true">
				Novo produto
			</button>
			<ProductForm
					v-else
					:key="produtoEmEdicao?.id ?? 'novo'"
					:produto="produtoEmEdicao ?? undefined"
					@cancelar="fecharForm"
					@salvo="aoSalvarProduto"
					/>

			<!-- Carregamento -->
			<p v-if="carregando" class="mensagem">
			Carregando indicadores...
			</p>

			<!-- Erro -->
			<p v-else-if="erro" class="mensagem erro">
			{{ erro }}
			</p>

			<!-- Indicadores -->
			<section v-else class="indicadores">

				<article class="indicador">
					<div class="indicador-topo">
						<span>Produtos cadastrados</span>
						<div class="icone">P</div>
					</div>

					<strong>{{ totalProdutos }}</strong>
					<p>Total de produtos no cardápio</p>
				</article>

				<article class="indicador">
					<div class="indicador-topo">
						<span>Promoções ativas</span>
						<div class="icone">%</div>
					</div>

					<strong>{{ promocoesAtivas }}</strong>
					<p>Promoções disponíveis atualmente</p>
				</article>

				<article class="indicador">
					<div class="indicador-topo">
						<span>Produtos indisponíveis</span>
						<div class="icone">!</div>
					</div>

					<strong>{{ produtosIndisponiveis }}</strong>
					<p>Produtos fora de disponibilidade</p>
				</article>

				<article class="indicador">
					<div class="indicador-topo">
						<span>Encerrando hoje</span>
						<div class="icone">⏱</div>
					</div>

					<strong>{{ promocoesEncerrandoHoje }}</strong>
					<p>Promoções que terminam hoje</p>
				</article>
			</section>
			<p v-if="erroExclusao" class="mensagem erro" role="alert">{{ erroExclusao }}</p>
			<ProductList
					v-if="!carregando && !erro"
					:produtos="produtos"
					@editar="abrirEdicao"
					@excluir="excluirProduto"
					/>
			<div v-if="!carregando && !erro" ref="areaPromocoes" class="area-promocoes">
				<button v-if="!mostrarFormPromocao" class="novo-produto" @click="abrirFormPromocao()">
					Nova promoção
				</button>
				<PromotionForm
						v-else
						:key="promocaoEmEdicao?.id ?? 'nova'"
						:promocao="promocaoEmEdicao ?? undefined"
						@cancelar="fecharFormPromocao"
						@salvo="aoSalvarPromocao"
						/>
				<p v-if="erroExclusaoPromocao" class="mensagem erro" role="alert">{{ erroExclusaoPromocao }}</p>
				<PromotionList
						:promocoes="promocoes"
						@editar="abrirFormPromocao"
						@excluir="excluirPromocao"
						/>
			</div>
		</main>
</template>

<style scoped>
.dashboard {
	width: 100%;
	max-width: 1200px;
	box-sizing: border-box;
	margin: 0 auto;
	padding: 40px 30px;
	color: #352a28;
}

/* Cabeçalho */

.dashboard-header {
	margin-bottom: 35px;
}

.dashboard-header div {
	display: flex;
	flex-direction: column;
	place-items: center;
}

.subtitulo {
	font-size: 11px;
	font-weight: bold;
	letter-spacing: 2px;
	color: #8b2635;
}

.dashboard-header h1 {
	font-size: clamp(28px, 4vw, 38px);
	margin: 8px 0;
}

.dashboard-header p {
	color: #817573;
	font-size: 15px;
	margin: 0;
}

/* Indicadores */

.indicadores {
	display: grid;
	grid-template-columns: repeat(
		auto-fit,
		minmax(min(100%, 230px), 1fr)
		);
	gap: 20px;
}

/* Cartões */

.indicador {
	background-color: #fff;
	padding: 24px;
	border-radius: 12px;
	border: 1px solid #eee7e4;
	box-shadow: 0 4px 12px #00000008;

	display: flex;
	flex-direction: column;
	gap: 12px;

	transition: transform 0.2s, box-shadow 0.2s;
}

.indicador:hover {
	transform: translateY(-3px);
	box-shadow: 0 7px 18px #00000012;
}

.indicador-topo {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 10px;
}

.indicador-topo span {
	font-size: 14px;
	color: #746966;
	font-weight: 500;
}

/* Ícones */

.icone {
	width: 36px;
	height: 36px;
	flex-shrink: 0;

	display: grid;
	place-items: center;

	border-radius: 10px;
	background-color: #f7e9e9;
	color: #8b2635;

	font-size: 16px;
	font-weight: bold;
}

/* Valores */

.indicador strong {
	font-size: 36px;
	line-height: 1;
	color: #352a28;
}

.indicador p {
	margin: 0;
	color: #99908d;
	font-size: 12px;
}

/* Mensagens */

.mensagem {
	padding: 25px;
	text-align: center;
	color: #817573;
}

.erro {
	color: #c62828;
}

	/* Responsividade */

	@media (max-width: 600px) {
		.dashboard {
			padding: 25px 16px;
		}

		.dashboard-header {
			margin-bottom: 25px;
		}

		.indicadores {
			gap: 12px;
		}

		.indicador {
			padding: 18px;
		}
	}

	.novo-produto {
		display: block;
		margin: 0 0 25px auto;
		padding: 10px 20px;
		border: 0;
		border-radius: 8px;
		background: #8b2635;
		color: #fff;
		font-weight: bold;
		cursor: pointer;
	}
</style>
