<script lang="ts" setup>
import { useId } from 'vue'
import { spreadWaves, wavePath } from '@/utils/waves'

// Fundo dos painéis em vermelho vivo: degradê, fitas claras como as da hero e os quadradinhos do
// mapa em dois cantos. Com `dark`, o fundo é preto com brilho vermelho. O elemento de fora precisa de `relative isolate overflow-hidden`.
const props = withDefaults(defineProps<{ seed?: number; dark?: boolean }>(), { seed: 11 })

const gradientId = useId()
const ribbonColor = props.dark ? '#ef4444' : 'white'
const ribbons = spreadWaves(5, 900, props.seed).map(wavePath)
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 -z-10"
    :class="dark ? 'dark-glow' : 'bg-linear-to-br from-[#ea1620] to-[#b00711]'"
  >
    <svg
      class="absolute inset-0 size-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" :stop-color="ribbonColor" stop-opacity="0.02" />
          <stop offset="50%" :stop-color="ribbonColor" :stop-opacity="dark ? 0.5 : 0.14" />
          <stop offset="100%" :stop-color="ribbonColor" stop-opacity="0.03" />
        </linearGradient>
      </defs>
      <path v-for="ribbon in ribbons" :key="ribbon" :d="ribbon" :fill="`url(#${gradientId})`" />
    </svg>
    <div class="squares absolute inset-0"></div>
  </div>
</template>

<style scoped>
.dark-glow {
  background:
    radial-gradient(26rem 22rem at 50% 50%, rgb(239 40 40 / 0.6), transparent 75%),
    radial-gradient(30rem 24rem at 100% 0%, rgb(185 28 28 / 0.45), transparent 70%), #09090b;
}

/* Cada ladrilho de 15px tem um quadradinho de 9px */
.squares {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='15'%3E%3Crect width='9' height='9' fill='white' fill-opacity='.16'/%3E%3C/svg%3E");
  mask-image:
    radial-gradient(22rem 14rem at 100% 0%, black, transparent 85%),
    radial-gradient(22rem 14rem at 0% 100%, black, transparent 85%);
}
</style>
