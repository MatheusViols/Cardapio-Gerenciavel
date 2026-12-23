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

	const { data } = supabase.storage.from('images').getPublicUrl(props.imagem)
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

.produto img {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
	height: auto;
    object-fit: cover;
	border-radius: 5%;
}

.produto h3 {
	font-size: clamp(16px, 2vw, 22px);
	overflow-wrap: anywhere;
}

.descricao {
	font-size: clamp(11px, 1.5vw, 13px);
	color: #3d3d3d;
	overflow-wrap: anywhere;
}

.preco {
	font-weight: bold;
	font-size: clamp(14px, 2vw, 20px);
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


.disponibilidade {
    display: flex;
	align-self: center;
	width: fit-content;

	padding: 6px 16px;

	margin-bottom: 8px;
	border-radius: 999px;

	box-sizing: border-box;	
    justify-content: center;
    background-color: #9ef7c8;
}

.disponibilidade p {
    font-size: 12px;
	font-weight: bold;
    color: #000;
}

.indisponivel {
	background-color: #f7a09e;
}

</style>
