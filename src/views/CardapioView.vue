<script setup>
import { ref, computed, onMounted } from 'vue'
import supabase from '../services/supabase.js'
import ProductCard from '../components/ProductCard.vue'
import PromotionCard from '../components/PromotionCard.vue'
import AppHeader from '../components/AppHeader.vue'
import HeroBanner from '../components/HeroBanner.vue'
import SectionTitle from '../components/SectionTitle.vue'
import ProductGrid from '../components/ProductGrid.vue'
import AppFooter from '../components/AppFooter.vue'
import CountdownTimer from '../components/CountdownTimer.vue'
import { useTheme } from '../composables/useTheme.js'

const { tema, countdown } = useTheme()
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
  <AppHeader />
  <main>
    <HeroBanner v-bind="tema.hero">
      <CountdownTimer v-if="countdown" v-bind="countdown" />
    </HeroBanner>

    <section id="produtos" class="secao">
      <SectionTitle v-bind="tema.secao" />
      <ProductGrid>
        <ProductCard v-for="produto in produtos" :key="produto.id" v-bind="produto" />
      </ProductGrid>
    </section>

    <section v-if="promocoesVigentes.length" id="promocoes" class="secao">
      <SectionTitle titulo="Promoções" />
      <ProductGrid>
        <PromotionCard v-for="promocao in promocoesVigentes" :key="promocao.id" v-bind="promocao" />
      </ProductGrid>
    </section>
  </main>
  <AppFooter :frase="tema.rodape" />
</template>

<style scoped>
.secao { max-width: var(--largura-max); margin: 0 auto; padding: 40px 20px; }
</style>
