<script setup>
import { computed } from 'vue'
import supabase from '../services/supabase.js'

const props = defineProps({
  id: [String, Number],
  nome: String,
  descricao: String,
  imagem: String,
  preco: Number,
  disponivel: Boolean,
})

const urlImagem = computed(
  () => supabase.storage.from('images').getPublicUrl(props.imagem).data.publicUrl,
)
const precoFormatado = computed(() =>
  Number(props.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
)
</script>

<template>
  <article class="card" :class="{ indisponivel: !disponivel }">
    <img :src="urlImagem" :alt="nome" loading="lazy" />
    <div class="corpo">
      <h3>{{ nome }}</h3>
      <p class="detalhe">{{ descricao }}</p>
      <p class="preco">{{ precoFormatado }}</p>
      <p v-if="!disponivel" class="selo">Indisponível</p>
    </div>
  </article>
</template>

<style scoped src="../assets/card.css"></style>
<style scoped>
.indisponivel img { filter: grayscale(1); opacity: .6; }
.selo {
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--cor-primaria);
  color: var(--cor-sobre-primaria);
  font-size: .75rem;
}
</style>
