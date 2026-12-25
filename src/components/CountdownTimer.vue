<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  rotulo: String,
  data: { type: Date, required: true },
})

const agora = ref(Date.now())
let intervalo

onMounted(() => (intervalo = setInterval(() => (agora.value = Date.now()), 1000)))
onUnmounted(() => clearInterval(intervalo))

const restante = computed(() => Math.max(0, Math.floor((props.data - agora.value) / 1000)))
const blocos = computed(() => {
  const s = restante.value
  return [
    ['dias', Math.floor(s / 86400)],
    ['horas', Math.floor(s / 3600) % 24],
    ['minutos', Math.floor(s / 60) % 60],
    ['segundos', s % 60],
  ]
})
</script>

<template>
  <div v-if="restante > 0">
    <p>{{ rotulo }}</p>
    <div class="blocos">
      <div v-for="[nome, valor] in blocos" :key="nome" class="bloco">
        <strong>{{ String(valor).padStart(2, '0') }}</strong>
        <small>{{ nome }}</small>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blocos { display: flex; gap: 8px; }
.bloco {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 64px;
  padding: 8px;
  border: 1px solid var(--cor-borda);
  border-radius: var(--raio);
  background: var(--cor-fundo);
}
strong { font-size: 1.5rem; }
</style>
