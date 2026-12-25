<script setup>
defineProps({ frase: String })

// troque pelos links reais da loja
const instagram = 'https://instagram.com/delicias.da.taty.2403'
const whatsapp = 'https://wa.me/5581986062760'
</script>

<template>
  <footer>
    <div class="conteudo">
      <strong>Delicias da Taty</strong>
      <span>{{ frase }}</span>
      <nav>
        <a :href="instagram" target="_blank" rel="noopener">Instagram</a>
        <a :href="whatsapp" target="_blank" rel="noopener">WhatsApp</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
footer { background: var(--cor-primaria); color: var(--cor-sobre-primaria); }
.conteudo {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  max-width: var(--largura-max);
  margin: 0 auto;
  padding: 20px;
}
nav { display: flex; gap: 16px; }
a { color: inherit; }
</style>
