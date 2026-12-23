<script setup>
	import supabase from '../services/supabase.js'

	const props = defineProps({
		id: String,
		nome: String,
		descricao: String,
		imagem: String,
		preco: Number,
		disponivel: Boolean,
	})

	const disponibilidade = props.disponivel ? "DISPONÍVEL" : "INDISPONÍVEL"

	const { data } = supabase.storage.from('produtos').getPublicUrl(props.imagem)
	const urlImagem = data.publicUrl
	console.log(urlImagem)
</script>

<template>
	<article class="produto">
		<img :src='urlImagem' alt="Imagem produto" class="img-produto"/>
		<h3>{{ nome }}</h3>
		<p class="descricao" >{{ descricao }}</p>
		<div class="info">
			<p class="preco" > R$ {{ preco.toFixed(2) }}</p>
			<div class="disponibilidade" :class="{ indisponivel: !props.disponivel }">
				<p>{{ disponibilidade }}</p>
			</div>
		</div>
	</article>
</template>

<style scoped>
.produto {
	background-color: #f0f0f0;
    width: 100%;
    text-align: center;
	padding: 3px;
	
	border-radius: 5%;
	/*border: 1px solid black;*/
	box-shadow: 0 10px 10px grey /*#d9d7d7*/;
}

.produto img {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
	border-radius: 5%;
}

.info {
	display: grid;
	place-items: center;
	padding: 2px;
	border-top: 2px dashed black;
}

.descricao {
	font-size: 13px;
	color: #3d3d3d;
}

.preco {
	font-weight: bold;
	font-size: 20px;
}

.disponibilidade {
	padding: 10px;
	display: flex;
	background-color: #9ef7c8;
}
.disponibilidade p {
	margin: 0 0;
	font-size: 12px;
}
.indisponivel {
	background-color: #f7979d;
}

</style>
