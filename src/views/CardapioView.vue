<script setup>
	import supabase from '../services/supabase.js'
	import { ref, onMounted } from 'vue'

	import ProductCard from '../components/ProductCard.vue'
	import PromotionCard from '../components/PromotionCard.vue'

	const produtos = ref([])
	const promocoes = ref([])

	async function buscarProdutos () {
		const { data, error } = await supabase.from('produtos').select('*')
		if (error) {
			console.error("Erro: ", error.message)
		} else {
			data.forEach((produto) => { console.log(produto) })
			produtos.value = data
		}
	}

	async function buscarPromocoes () {
		const { data, error } = await supabase.from('promocoes').select('*')
		if (error) {
			console.error("Erro: ", error.message)
		} else {
			data.forEach((promocao) => { console.log(promocao) })
			promocoes.value = data
		}
	}

	onMounted(() => { 
	buscarProdutos()
	buscarPromocoes()
	})


</script>

<template>
	<main>
		<section class="hero">
			<div>
				<h1>Produtos</h1> 
			</div>
		</section>
		<section id="produtos">
			<div class="box">
				<ProductCard v-for='produto in produtos' :key="produto.id" v-bind="produto" />
			</div>
		</section>

		<section class="hero">
			<div>
				<h1>Promoções</h1> 
			</div>
		</section>
		<section id="promocoes">
			<div class="box">
				<PromotionCard v-for='promocao in promocoes' :key="promocao.id" v-bind="promocao" />
			</div>
		</section>
	</main>
</template>

<style scoped>
.hero {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    text-align: center;
    padding: 60px 20px;
}

.hero h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    margin-bottom: 10px;
}

.box {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 300px));
	gap: 35px;
	justify-content: center;
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
}

.box > p {
    grid-column: 1 / -1;
    text-align: center;
    padding: 30px;
}
</style>
