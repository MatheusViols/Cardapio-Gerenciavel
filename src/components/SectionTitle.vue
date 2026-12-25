<script setup>
defineProps({ chamada: String, titulo: { type: String, required: true } })
</script>

<template>
  <div class="titulo">
    <p v-if="chamada">{{ chamada }}</p>
    <h2>{{ titulo }}</h2>
  </div>
</template>

<style scoped>
.titulo { text-align: center; margin-bottom: 24px; }
p { margin: 0; color: var(--cor-destaque); }
h2 { margin: 4px 0 0; font-size: clamp(1.5rem, 4vw, 2rem); }
</style>
