<script lang="ts" setup>
import { computed, useId } from 'vue'
import { wavePath, type WaveSpec } from '@/utils/waves'

// Fundo com fitas cinza suaves, como seda (estilo dos posts da Duxnet).
// Fica atrás do conteúdo: o elemento pai precisa de `relative isolate overflow-hidden`.
const props = withDefaults(
  defineProps<{
    waves: WaveSpec[]
    /** Altura do viewBox (a largura é sempre 1440) */
    height?: number
  }>(),
  { height: 900 },
)

// Ids únicos, para dois fundos na mesma página não usarem os degradês um do outro
const id = useId()
const paths = computed(() => props.waves.map((wave) => ({ d: wavePath(wave), tone: wave.tone })))
</script>

<template>
  <svg
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 -z-10 size-full"
    :viewBox="`0 0 1440 ${height}`"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <!-- Cada fita vai do claro ao cinza, simulando luz e sombra na seda -->
      <linearGradient :id="`${id}-a`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" style="stop-color: var(--wave-light)" />
        <stop offset="55%" style="stop-color: var(--wave-mid)" />
        <stop offset="100%" style="stop-color: var(--wave-low)" />
      </linearGradient>
      <linearGradient :id="`${id}-b`" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" style="stop-color: var(--wave-low)" />
        <stop offset="50%" style="stop-color: var(--wave-light)" />
        <stop offset="100%" style="stop-color: var(--wave-mid)" />
      </linearGradient>
      <linearGradient :id="`${id}-c`" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" style="stop-color: var(--wave-light)" />
        <stop offset="60%" style="stop-color: var(--wave-mid)" />
        <stop offset="100%" style="stop-color: var(--wave-low)" />
      </linearGradient>
      <filter :id="`${id}-soft`" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </defs>

    <g :filter="`url(#${id}-soft)`">
      <path
        v-for="(path, index) in paths"
        :key="index"
        :fill="`url(#${id}-${path.tone})`"
        :d="path.d"
      />
    </g>
  </svg>
</template>
