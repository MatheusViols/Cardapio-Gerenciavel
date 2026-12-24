import { ref, computed, onMounted } from 'vue'
import supabase from '../services/supabase.js'


export function useDashboard() {
	const produtos = ref([])
	const promocoes = ref([])

	const carregando = ref(true)
	const erro = ref('')

	function obterDataAtual() {
		const hoje = new Date()

		const ano = hoje.getFullYear()
		const mes = String(hoje.getMonth() + 1).padStart(2, '0')
		const dia = String(hoje.getDate()).padStart(2, '0')

		return `${ano}-${mes}-${dia}`
	}

	const hoje = obterDataAtual()

	async function carregarDados() {
		carregando.value = true
		erro.value = ''

		try {
			const [resultadoProdutos, resultadoPromocoes] =
				await Promise.all([
					supabase
					.from('produtos')
					.select('id, disponivel'),

					supabase
					.from('promocoes')
					.select('id, ativa, data_inicio, data_fim')
				])

			if (resultadoProdutos.error) {
				throw resultadoProdutos.error
			}

			if (resultadoPromocoes.error) {
				throw resultadoPromocoes.error
			}

			produtos.value = resultadoProdutos.data
			promocoes.value = resultadoPromocoes.data

		} catch (error) {
			console.error('Erro ao carregar dashboard:', error)
			erro.value = 'Não foi possível carregar os indicadores.'
		} finally {
			carregando.value = false
		}
	}

	const totalProdutos = computed(() => {
		return produtos.value.length
	})

	const produtosIndisponiveis = computed(() => {
		return produtos.value.filter(
			produto => !produto.disponivel
		).length
	})

	function promocaoEstaAtiva(promocao) {
		return (
			promocao.ativa &&
			promocao.data_inicio <= hoje &&
			promocao.data_fim >= hoje
		)
	}

	const promocoesAtivas = computed(() => {
		return promocoes.value.filter(promocaoEstaAtiva).length
	})

	const promocoesEncerrandoHoje = computed(() => {
		return promocoes.value.filter(promocao =>
			promocaoEstaAtiva(promocao) &&
			promocao.data_fim === hoje
		).length
	})

	onMounted(carregarDados)

	return {
		produtos,
		promocoes,
		carregando,
		erro,
		totalProdutos,
		produtosIndisponiveis,
		promocoesAtivas,
		promocoesEncerrandoHoje,
		carregarDados
	}
}
