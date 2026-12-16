<script lang="ts" setup>
import { computed, ref } from 'vue'
import { isDark } from '@/utils/theme'

// Logo do header e do rodapé (dê a altura com as classes do Tailwind).
// O Vite só ajusta sozinho os caminhos fixos no template; este muda com o tema, então precisa do
// BASE_URL para funcionar no GitHub Pages, onde o site fica numa subpasta.
const src = computed(
  () => `${import.meta.env.BASE_URL}${isDark.value ? 'duxnet-dark.png' : 'duxnet.png'}`,
)

// Guarda qual imagem falhou: ao trocar de tema, a outra ainda é tentada
const failedSrc = ref('')
</script>

<template>
  <span v-if="failedSrc === src" class="flex items-center text-2xl font-bold text-neutral-900">
    dux<span class="text-red-600">net</span>
  </span>
  <img
    v-else
    :src="src"
    alt="Duxnet - Internet Ultra Rápida"
    class="w-auto"
    @error="failedSrc = src"
  />
</template>
