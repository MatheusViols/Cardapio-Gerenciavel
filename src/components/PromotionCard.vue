<script setup>
	import { computed } from 'vue'
	import supabase from '../services/supabase.js'

	const props = defineProps({
		id: String,
		nome: String,
		data_inicio: String,
		data_fim: String,
		imagem: String,
		preco_promocional: Number,
		ativa: Boolean,
	})

	const tempoRestante = computed(() => {
		const agora = new Date()
		const fim = new Date(props.data_fim)

		const diferenca = fim - agora
		const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24))

		const horas = Math.floor( (diferenca / (1000 * 60 * 60)) % 24)

		let mensagem_dias = dias > 1 ? 'dias' : 'dia'
		let mensagem_horas = horas > 1 ? 'horas' : 'hora'

		if (dias == 0) {
			return `${horas} ${mensagem_horas}`
		}


		return `${dias} ${mensagem_dias} e ${horas} ${mensagem_horas}` 
	})

	const { data } = supabase.storage.from('images').getPublicUrl(props.imagem)
	const urlImagem = data.publicUrl
	console.log(urlImagem)
</script>

<template>
	<article class="promocao">
		<img :src='urlImagem' alt="Imagem promoção" class="img-promocao"/>
		<h3>{{ nome }}</h3>
		<div class="info">
			<p class="duracao">{{ tempoRestante }}</p>
			<p class="preco" > R$ {{ preco_promocional.toFixed(2) }}</p>
		</div>
	</article>
</template>

<style scoped>
.promocao {
	background-color: #f0f0f0;
    width: 100%;
	max-width: 300px;
	min-width: 0;
	box-sizing: border-box;
	overflow: hidden;
    text-align: center;
	padding: 3px;
	
	border-radius: 5%;
	/*border: 1px solid black;*/
	box-shadow: 0 10px 10px grey /*#d9d7d7*/;
}

.promocao img {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
	height: auto;
    object-fit: cover;
	border-radius: 5%;
}

.info {
	display: flex;
	flex-direction: column;
	align-items: stretch;
	width: 100%;
	box-sizing: border-box;

	padding: 2px;
	border-top: 2px dashed black;

}


.preco {
	font-weight: bold;
	font-size: 20px;
}

.duracao {
	color: green;
}
</style>
