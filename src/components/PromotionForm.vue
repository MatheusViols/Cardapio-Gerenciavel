<script setup>
	import { ref, onUnmounted } from 'vue'
	import supabase from '../services/supabase.js'

	// Sem promoção = criação; com promoção = edição
	const props = defineProps({ promocao: Object })

	const emit = defineEmits(['cancelar', 'salvo'])

	const imagemAtual = props.promocao?.imagem
		? supabase.storage.from('images').getPublicUrl(props.promocao.imagem).data.publicUrl
		: ''

	const nome = ref(props.promocao?.nome ?? '')
	const dataInicio = ref(props.promocao?.data_inicio?.slice(0, 10) ?? '')
	const dataFim = ref(props.promocao?.data_fim?.slice(0, 10) ?? '')
	const preco = ref(props.promocao?.preco_promocional ?? null)
	const ativa = ref(props.promocao?.ativa ?? true)
	const previa = ref(imagemAtual)

	const arquivoImagem = ref(null)
	const salvando = ref(false)
	const erro = ref('')

	async function salvarPromocao() {
		const edicao = Boolean(props.promocao)

		if (!edicao && !arquivoImagem.value) {
			erro.value = 'Escolha uma foto para a promoção.'
			return
		}
		if (dataFim.value < dataInicio.value) {
			erro.value = 'A data de fim não pode ser anterior à de início.'
			return
		}

		salvando.value = true
		erro.value = ''

		const bucket = supabase.storage.from('images')
		let caminho = null

		try {
			const arquivo = arquivoImagem.value

			// Na edição, só envia se uma foto nova foi escolhida
			if (arquivo) {
				const extensao = arquivo.name.split('.').pop().toLowerCase()
				const destino = `promocoes/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extensao}`

				const envio = await bucket.upload(destino, arquivo)
				if (envio.error) throw envio.error
				caminho = destino
			}

			const dados = {
				nome: nome.value,
				data_inicio: dataInicio.value,
				data_fim: dataFim.value,
				preco_promocional: preco.value,
				ativa: ativa.value,
			}
			if (caminho) dados.imagem = caminho

			const tabela = supabase.from('promocoes')
			const consulta = edicao
				? tabela.update(dados).eq('id', props.promocao.id)
				: tabela.insert(dados)

			// .single() gera erro se o RLS bloquear e nenhuma linha mudar
			const { error } = await consulta.select().single()
			if (error) throw error

			// Apaga a foto antiga só depois de salvar a nova
			if (edicao && caminho && props.promocao.imagem) {
				const remocao = await bucket.remove([props.promocao.imagem])
				if (remocao.error) console.warn('Foto antiga não removida:', remocao.error)
			}

			emit('salvo')
		} catch (falha) {
			// Não deixa a imagem órfã no bucket
			if (caminho) await bucket.remove([caminho])
			console.error('Erro ao salvar promoção:', falha)
			erro.value = 'Não foi possível salvar a promoção. Tente novamente.'
		} finally {
			salvando.value = false
		}
	}

	function liberarPrevia() {
		if (previa.value) URL.revokeObjectURL(previa.value)
	}

	function escolherImagem(evento) {
		liberarPrevia()
		const arquivo = evento.target.files[0]
		arquivoImagem.value = arquivo ?? null
		previa.value = arquivo ? URL.createObjectURL(arquivo) : imagemAtual
	}

	onUnmounted(liberarPrevia)
</script>

<template>
	<section class="painel">
		<h2>{{ promocao ? 'Editar promoção' : 'Nova promoção' }}</h2>

		<p v-if="erro" class="erro" role="alert">{{ erro }}</p>

		<form @submit.prevent="salvarPromocao">
			<label class="foto">
				<img v-if="previa" :src="previa" alt="Prévia da imagem da promoção" />
				<span v-else>Escolher foto da promoção</span>
				<input type="file" accept="image/*" @change="escolherImagem" />
			</label>

			<div class="campos">
				<label>
					Nome
					<input v-model.trim="nome" type="text" placeholder="Ex.: Combo de fim de ano" required />
				</label>

				<label>
					Data de início
					<input v-model="dataInicio" type="date" required />
				</label>

				<label>
					Data de fim
					<input v-model="dataFim" type="date" :min="dataInicio" required />
				</label>

				<label>
					Preço promocional (R$)
					<input v-model.number="preco" type="number" min="0" step="0.01" placeholder="0,00" required />
				</label>

				<label class="disponivel">
					<input v-model="ativa" type="checkbox" />
					Promoção ativa
				</label>

				<div class="acoes">
					<button type="button" class="secundario" :disabled="salvando" @click="emit('cancelar')">Cancelar</button>
					<button type="submit" class="primario" :disabled="salvando">
						{{ salvando ? 'Salvando...' : promocao ? 'Salvar alterações' : 'Criar promoção' }}
					</button>
				</div>
			</div>
		</form>
	</section>
</template>

<style scoped>
.painel {
	background: #fff;
	border: 1px solid #eee7e4;
	border-radius: 12px;
	padding: 24px;
	margin-bottom: 25px;
	color: #352a28;
}

h2 {
	margin: 0 0 20px;
	font-size: 22px;
}

form {
	display: flex;
	flex-wrap: wrap;
	gap: 24px;
}

label {
	display: flex;
	flex-direction: column;
	gap: 6px;
	font-size: 14px;
	font-weight: 500;
}

.foto {
	position: relative;
	flex: 1 1 220px;
	max-width: 300px;
	aspect-ratio: 1 / 1;
	align-self: flex-start;
	justify-content: center;
	align-items: center;
	text-align: center;
	overflow: hidden;
	border: 2px dashed #8b2635;
	border-radius: 12px;
	background: #f7e9e9;
	color: #8b2635;
	cursor: pointer;
}

.foto img {
	width: 100%;
	height: 100%;
	object-fit: cover;
}

/* Invisível, mas ainda acessível pelo teclado */
.foto input {
	position: absolute;
	inset: 0;
	opacity: 0;
	cursor: pointer;
}

.foto:focus-within {
	outline: 3px solid #352a28;
}

.campos {
	flex: 2 1 280px;
	display: flex;
	flex-direction: column;
	gap: 16px;
}

input {
	font: inherit;
	padding: 10px 12px;
	border: 1px solid #d8cecb;
	border-radius: 8px;
}

.disponivel {
	flex-direction: row;
	align-items: center;
}

.acoes {
	display: flex;
	flex-wrap: wrap;
	justify-content: flex-end;
	gap: 10px;
}

button {
	font: inherit;
	font-weight: bold;
	padding: 10px 20px;
	border: 1px solid #8b2635;
	border-radius: 8px;
	cursor: pointer;
}

.primario {
	background: #8b2635;
	color: #fff;
}

.secundario {
	background: #fff;
	color: #8b2635;
}
button:disabled {
	opacity: 0.6;
	cursor: wait;
}

.erro {
	color: #c62828;
	font-weight: bold;
}
</style>
