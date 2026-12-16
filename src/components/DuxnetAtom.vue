<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { useId } from 'vue'

// A logo da Duxnet como o núcleo de um átomo, com bolinhas girando nas órbitas em volta.
// Feito para fundo escuro (usa a logo branca).

const coreGradientId = useId()

// Órbita: elipse centrada em 0,0 e girada; a menor largura passa por fora do núcleo
const RX = 235
const RY = 118

function orbitPath(angle: number) {
  const radians = (angle * Math.PI) / 180
  const x = (RX * Math.cos(radians)).toFixed(1)
  const y = (RX * Math.sin(radians)).toFixed(1)
  return `M ${x} ${y} A ${RX} ${RY} ${angle} 0 1 ${-x} ${-y} A ${RX} ${RY} ${angle} 0 1 ${x} ${y} Z`
}

// `start` é onde cada bolinha começa na órbita, em %; as que têm ícone são maiores
const orbits = [
  {
    path: orbitPath(0),
    seconds: 16,
    electrons: [{ start: 50, icon: 'lucide:tv' }, { start: 12 }, { start: 72 }],
  },
  {
    path: orbitPath(60),
    seconds: 20,
    electrons: [{ start: 2, icon: 'lucide:clapperboard' }, { start: 35 }, { start: 64 }],
  },
  {
    path: orbitPath(120),
    seconds: 24,
    electrons: [{ start: 48, icon: 'lucide:wifi' }, { start: 18 }, { start: 80 }],
  },
]
</script>

<template>
  <svg aria-hidden="true" viewBox="-280 -280 560 560">
    <path
      v-for="orbit in orbits"
      :key="orbit.path"
      :d="orbit.path"
      fill="none"
      stroke="white"
      stroke-opacity="0.45"
      stroke-width="2.5"
    />

    <!-- Núcleo: vidro translúcido, escuro atrás da logo e avermelhado perto da borda -->
    <defs>
      <radialGradient :id="coreGradientId">
        <stop offset="0%" stop-color="#12060a" stop-opacity="0.55" />
        <stop offset="55%" stop-color="#3d070c" stop-opacity="0.5" />
        <stop offset="100%" stop-color="#e7000b" stop-opacity="0.6" />
      </radialGradient>
    </defs>
    <circle r="96" fill="none" stroke="#e7000b" stroke-opacity="0.25" stroke-width="12" />
    <circle r="88" :fill="`url(#${coreGradientId})`" stroke="#e7000b" stroke-width="4" />
    <!-- A imagem tem margem transparente: a letra ocupa menos da metade dela -->
    <image href="/duxnet-logo-white.png" x="-108" y="-108" width="216" height="216" />

    <template v-for="orbit in orbits" :key="orbit.path">
      <g
        v-for="electron in orbit.electrons"
        :key="electron.start"
        class="electron"
        :style="{
          offsetPath: `path('${orbit.path}')`,
          '--start': `${electron.start}%`,
          animationDuration: `${orbit.seconds}s`,
        }"
      >
        <template v-if="electron.icon">
          <circle r="25" fill="white" stroke="#e7000b" stroke-width="4" />
          <Icon :icon="electron.icon" x="-13" y="-13" width="26" height="26" class="text-red-600" />
        </template>
        <circle v-else r="9" fill="#e7000b" stroke="white" stroke-width="3" />
      </g>
    </template>
  </svg>
</template>

<style scoped>
.electron {
  offset-rotate: 0deg;
  offset-distance: var(--start);
  animation: orbit linear infinite;
}

/* Uma volta completa, a partir de onde a bolinha começa */
@keyframes orbit {
  from {
    offset-distance: var(--start);
  }
  to {
    offset-distance: calc(var(--start) + 100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .electron {
    animation: none;
  }
}
</style>
