<script setup>
defineProps({
  chamada: String,
  titulo: { type: String, required: true },
  subtitulo: String,
  imagem: String,
  botao: String,
})
const irParaCardapio = () =>
  document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })
</script>

<template>
  <section class="hero">
    <div class="conteudo">
      <div>
        <p v-if="chamada" class="chamada">{{ chamada }}</p>
        <h1>{{ titulo }}</h1>
        <p v-if="subtitulo">{{ subtitulo }}</p>
        <slot />
        <button v-if="botao" type="button" @click="irParaCardapio">{{ botao }}</button>
      </div>
      <img v-if="imagem" :src="imagem" alt="" />
    </div>
  </section>
</template>

<style scoped>
.hero { background: var(--cor-superficie); }
.conteudo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 32px;
  max-width: var(--largura-max);
  margin: 0 auto;
  padding: 48px 20px;
}
.conteudo > * { flex: 1 1 320px; min-width: 0; }
h1 { margin: 0; font-size: clamp(2rem, 5vw, 3rem); color: var(--cor-primaria); }
.chamada { color: var(--cor-destaque); }
button {
  margin-top: 16px;
  padding: 12px 20px;
  border: 0;
  border-radius: var(--raio);
  background: var(--cor-primaria);
  color: var(--cor-sobre-primaria);
  font: inherit;
  cursor: pointer;
}
</style>
