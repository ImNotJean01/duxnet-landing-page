<script lang="ts" setup>
import { useId } from 'vue'

// A logo da Duxnet como o núcleo de um átomo, com logos girando nas órbitas em volta: as maiores são
// dos aplicativos de TV dos planos e as menores, de canais.
// Feito para fundo escuro (usa a logo branca).

const coreGradientId = useId()
const clipId = useId()

const APP_RADIUS = 28
const CHANNEL_RADIUS = 19
/** Duração de uma volta. É a mesma em todas as órbitas, para as logos nunca se encontrarem */
const LAP_SECONDS = 24

// Órbita: elipse centrada em 0,0 e girada; a menor largura passa por fora do núcleo
const RX = 235
const RY = 118

function orbitPath(angle: number) {
  const radians = (angle * Math.PI) / 180
  const x = (RX * Math.cos(radians)).toFixed(1)
  const y = (RX * Math.sin(radians)).toFixed(1)
  return `M ${x} ${y} A ${RX} ${RY} ${angle} 0 1 ${-x} ${-y} A ${RX} ${RY} ${angle} 0 1 ${x} ${y} Z`
}

// `start` é onde cada logo começa na órbita, em %. Os valores foram calculados para nenhuma encostar
// na outra durante a volta: ao trocar uma logo, mantenha o `start`
// BASE_URL para funcionar no GitHub Pages, onde o site fica numa subpasta
const app = (name: string, start: number) => ({
  logo: `${import.meta.env.BASE_URL}${name}-logo.png`,
  radius: APP_RADIUS,
  start,
})
const channel = (name: string, start: number) => ({
  logo: `${import.meta.env.BASE_URL}channels/${name}.png`,
  radius: CHANNEL_RADIUS,
  start,
})
const orbits = [
  {
    path: orbitPath(0),
    electrons: [
      app('ittv', 30),
      channel('cnn-brasil', 53),
      channel('discovery-kids', 75),
      channel('espn', 98),
    ],
  },
  {
    path: orbitPath(60),
    electrons: [
      app('hbo-max', 69),
      channel('sbt', 91),
      channel('tnt', 26),
      channel('cartoon-network', 48),
    ],
  },
  {
    path: orbitPath(120),
    electrons: [
      app('watch', 85),
      channel('band', 9),
      channel('tv-cultura', 31),
      channel('canal-gov', 64),
    ],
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
      <clipPath :id="clipId" clipPathUnits="objectBoundingBox">
        <circle cx="0.5" cy="0.5" r="0.5" />
      </clipPath>
    </defs>
    <circle r="96" fill="none" stroke="#e7000b" stroke-opacity="0.25" stroke-width="12" />
    <circle r="88" :fill="`url(#${coreGradientId})`" stroke="#e7000b" stroke-width="4" />
    <!-- A imagem tem margem transparente: a letra ocupa menos da metade dela -->
    <image href="/duxnet-logo-white.png" x="-108" y="-108" width="216" height="216" />

    <template v-for="orbit in orbits" :key="orbit.path">
      <g
        v-for="electron in orbit.electrons"
        :key="electron.logo"
        class="electron"
        :style="{
          offsetPath: `path('${orbit.path}')`,
          '--start': `${electron.start}%`,
          animationDuration: `${LAP_SECONDS}s`,
        }"
      >
        <image
          :href="electron.logo"
          :x="-electron.radius"
          :y="-electron.radius"
          :width="electron.radius * 2"
          :height="electron.radius * 2"
          :clip-path="`url(#${clipId})`"
        />
        <circle :r="electron.radius" fill="none" stroke="white" stroke-width="3" />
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

/* Uma volta completa, a partir de onde a logo começa */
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
