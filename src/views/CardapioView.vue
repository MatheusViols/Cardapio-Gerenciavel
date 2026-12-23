<script setup>
	import supabase from '../services/supabase.js'
	import { ref, onMounted } from 'vue'

	import ProductCard from '../components/ProductCard.vue'

	const produtos = ref([])

	async function buscarProdutos () {
		const { data, error } = await supabase.from('produtos').select('*')
		if (error) {
			console.error("Erro: ", error.message)
		} else {
			data.forEach((produto) => { console.log(produto) })
			produtos.value = data
		}
	}

	onMounted(() => { buscarProdutos() })


</script>

<template>
	<main>
		<section id="hero">
			<div>
				<h1>Cardápio</h1> 
			</div>
		</section>
		<section id="produtos">
			<Suspense>
				<template class="box" #default>
					<ProductCard v-for='produto in produtos' :key="produto.id" v-bind="produto" />
				</template>

				<template class="box" #fallback>
					<p>Carregando produtos...</p>
				</template>
			</Suspense>
		</section>
	</main>
</template>

<style scoped>
#hero {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    text-align: center;
    padding: 60px 20px;
}

#hero h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    margin-bottom: 10px;
}

#produtos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 300px));
	justify-content: center;
    gap: 5%;
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
}

#produtos > p {
    grid-column: 1 / -1;
    text-align: center;
    padding: 30px;
}
</style>
