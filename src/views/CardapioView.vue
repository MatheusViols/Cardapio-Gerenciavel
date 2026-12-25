<script setup>
import { ref, computed, onMounted } from 'vue'
import supabase from '../services/supabase.js'
import ProductCard from '../components/ProductCard.vue'
import PromotionCard from '../components/PromotionCard.vue'

const produtos = ref([])
const promocoes = ref([])

const paraData = (valor, hora) => new Date(valor.length === 10 ? `${valor}T${hora}` : valor)

const promocoesVigentes = computed(() => {
  const agora = new Date()
  return promocoes.value.filter(
    (p) =>
      p.ativa &&
      paraData(p.data_inicio, '00:00:00') <= agora &&
      paraData(p.data_fim, '23:59:59') >= agora,
  )
})

async function buscar(tabela, destino) {
  const { data, error } = await supabase.from(tabela).select('*')
  if (error) console.error(`Erro ao buscar ${tabela}:`, error.message)
  else destino.value = data
}

onMounted(() => {
  buscar('produtos', produtos)
  buscar('promocoes', promocoes)
})
</script>

<template>
  <main>
    <section id="produtos" class="secao">
      <h2>Nosso cardápio</h2>
      <div class="grade">
        <ProductCard v-for="produto in produtos" :key="produto.id" v-bind="produto" />
      </div>
    </section>

    <section v-if="promocoesVigentes.length" id="promocoes" class="secao">
      <h2>Promoções</h2>
      <div class="grade">
        <PromotionCard v-for="promocao in promocoesVigentes" :key="promocao.id" v-bind="promocao" />
      </div>
    </section>
  </main>
</template>

<style scoped>
.secao { max-width: var(--largura-max); margin: 0 auto; padding: 40px 20px; }
.secao h2 { text-align: center; font-size: clamp(1.5rem, 4vw, 2rem); }
.grade {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 260px));
  justify-content: center;
  gap: 18px;
}
</style>
