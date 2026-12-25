<script setup>
const irPara = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
</script>

<template>
  <header class="topo">
    <div class="conteudo">
      <strong class="logo">Delicias da Taty</strong>
      <nav>
        <a href="#produtos" @click.prevent="irPara('produtos')">Cardápio</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.topo { border-bottom: 1px solid var(--cor-borda); }
.conteudo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: var(--largura-max);
  margin: 0 auto;
  padding: 16px 20px;
}
.logo { font-family: var(--fonte-titulo); font-size: 1.4rem; color: var(--cor-primaria); }
a { color: var(--cor-texto); text-decoration: none; }
</style>
