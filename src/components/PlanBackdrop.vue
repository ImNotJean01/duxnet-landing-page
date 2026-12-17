<script lang="ts" setup>
import { useId } from 'vue'
import { spreadWaves, wavePath } from '@/utils/waves'

// Fundo dos cards de plano que não são o recomendado: as fitas e os quadradinhos do RedBackdrop, só
// que em cinza, com alguns quadradinhos vermelhos, como no mapa. O elemento de fora precisa de
// `relative isolate` e de cortar as sobras.

const gradientId = useId()
const ribbons = spreadWaves(4, 900, 11).map(wavePath)

// Canto de cima: os quadradinhos somem conforme se afastam da ponta
const COLUMNS = 11
const ROWS = 9
const RED = new Set(['9,1', '7,2', '10,3', '8,4', '5,1'])
const squares = Array.from({ length: COLUMNS * ROWS }, (_, i) => {
  const [column, row] = [i % COLUMNS, Math.floor(i / COLUMNS)]
  const distance = Math.hypot((COLUMNS - 1 - column) / COLUMNS, row / ROWS)
  return { column, row, opacity: Math.max(1 - distance, 0) * 0.2, red: RED.has(`${column},${row}`) }
}).filter(({ opacity }) => opacity > 0.01)
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] text-neutral-900"
  >
    <svg
      class="absolute inset-0 size-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0.01" />
          <stop offset="50%" stop-color="currentColor" stop-opacity="0.08" />
          <stop offset="100%" stop-color="currentColor" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <path v-for="ribbon in ribbons" :key="ribbon" :d="ribbon" :fill="`url(#${gradientId})`" />
    </svg>
    <svg
      class="absolute top-5 right-3 w-40"
      :viewBox="`0 0 ${COLUMNS * 15} ${ROWS * 15}`"
      fill="currentColor"
    >
      <rect
        v-for="item in squares"
        :key="`${item.column},${item.row}`"
        :x="item.column * 15"
        :y="item.row * 15"
        width="9"
        height="9"
        :class="{ 'text-red-600': item.red }"
        :fill-opacity="item.red ? 1 : item.opacity"
      />
    </svg>
  </div>
</template>
