<script setup>
import { computed } from 'vue'
import supabase from '../services/supabase.js'

const props = defineProps({
  id: [String, Number],
  nome: String,
  data_inicio: String,
  data_fim: String,
  imagem: String,
  preco_promocional: Number,
  ativa: Boolean,
})

const plural = (n, palavra) => `${n} ${palavra}${n === 1 ? '' : 's'}`

const tempoRestante = computed(() => {
  // data sem horário vale até o fim do dia, no horário local
  const fim = new Date(props.data_fim.length === 10 ? `${props.data_fim}T23:59:59` : props.data_fim)
  const horasTotais = Math.floor((fim - new Date()) / 3600000)
  if (horasTotais < 1) return 'Termina em menos de 1 hora'

  const dias = Math.floor(horasTotais / 24)
  const horas = plural(horasTotais % 24, 'hora')
  return dias ? `Termina em ${plural(dias, 'dia')} e ${horas}` : `Termina em ${horas}`
})

const urlImagem = computed(
  () => supabase.storage.from('images').getPublicUrl(props.imagem).data.publicUrl,
)
const precoFormatado = computed(() =>
  Number(props.preco_promocional).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
)
</script>

<template>
  <article class="card">
    <img :src="urlImagem" :alt="nome" loading="lazy" />
    <div class="corpo">
      <h3>{{ nome }}</h3>
      <p class="detalhe destaque">{{ tempoRestante }}</p>
      <p class="preco">{{ precoFormatado }}</p>
    </div>
  </article>
</template>

<style scoped src="../assets/card.css"></style>
<style scoped>
.destaque { color: var(--cor-destaque); }
</style>
