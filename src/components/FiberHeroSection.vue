<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { onMounted, onUnmounted, ref } from 'vue'
import Button from '@/components/Button.vue'
import WaveBackground from '@/components/WaveBackground.vue'
import { drawFiber, type FiberAnchor } from '@/utils/fiber'
import { spreadWaves } from '@/utils/waves'
import { whatsappLink } from '@/utils/whatsapp'

// Rola suavemente até uma seção da página (sem animação para quem prefere menos movimento)
function scrollToSection(id: string) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}

const heroWaves = spreadWaves(6, 900, 4)

const highlights = [
  { icon: 'lucide:map', value: 'Urbano e rural', label: 'cobertura ampla' },
  { icon: 'lucide:building-2', value: 'Empresas', label: 'planos dedicados' },
  { icon: 'lucide:headset', value: 'Todos os dias', label: 'inclusive domingos e feriados' },
]

// x e y = centro do item (% da área da fibra), no meio de um laço.
// floatX/floatY = quanto ele se afasta do lugar (px); rotate = inclinação (graus).
// As durações (s) são diferentes entre si de propósito: o movimento nunca se repete igual.
const services = [
  {
    icon: 'lucide:wifi',
    title: 'Internet fibra',
    x: 21,
    y: 15,
    rotate: -4,
    floatX: 5,
    floatY: 13,
    durations: [5.3, 7.9, 6.7],
  },
  {
    icon: 'lucide:tractor',
    title: 'Zona rural',
    x: 80,
    y: 28,
    rotate: 4,
    floatX: -6,
    floatY: 12,
    durations: [6.1, 9.1, 7.3],
  },
  {
    icon: 'lucide:fingerprint',
    title: 'Ponto eletrônico',
    x: 21,
    y: 51,
    rotate: 3,
    floatX: -5,
    floatY: 12,
    durations: [5.9, 8.3, 7.7],
  },
  {
    icon: 'lucide:phone',
    title: 'Telefonia',
    x: 80,
    y: 67,
    rotate: -4,
    floatX: 6,
    floatY: 13,
    durations: [5.1, 7.1, 8.9],
  },
  {
    icon: 'lucide:smartphone',
    title: 'Duxmóvel',
    x: 34,
    y: 86,
    rotate: -3,
    floatX: 6,
    floatY: 11,
    durations: [6.5, 9.7, 5.7],
  },
]

// O caminho da fibra (% da largura e da altura da área), de cima para baixo: um laço por item
const fiberPath: [x: number, y: number][] = [
  [92, 2],
  [66, 9],
  [50, 23],
  [30, 31],
  [8, 28],
  [-1, 15],
  [8, 2],
  [26, -1],
  [41, 9],
  [47, 22],
  [50, 31],
  [56, 35.5],
  [62, 32],
  [66, 24],
  [73, 15],
  [86, 12],
  [101, 20],
  [101, 35],
  [86, 43],
  [68, 48],
  [54, 60],
  [36, 67],
  [12, 66],
  [-1, 55],
  [4, 41],
  [22, 36],
  [39, 42],
  [46, 54],
  [50, 62],
  [56, 66.5],
  [62, 63],
  [67, 56],
  [77, 51.5],
  [92, 54],
  [102, 65],
  [98, 79],
  [82, 87],
  [66, 85],
  [54, 75],
  [38, 71],
  [19, 73],
  [10, 85],
  [20, 98],
  [44, 104],
]

const section = ref<HTMLElement | null>(null)
const textBlock = ref<HTMLElement | null>(null)
const stage = ref<HTMLElement | null>(null)
const fiberCanvas = ref<HTMLCanvasElement | null>(null)
let resizeObserver: ResizeObserver | null = null

/** Mede a tela e desenha a fibra em volta dos itens */
function draw() {
  const canvas = fiberCanvas.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx || !section.value || !textBlock.value || !stage.value) return

  const base = section.value.getBoundingClientRect()
  const text = textBlock.value.getBoundingClientRect()
  const area = stage.value.getBoundingClientRect()
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(base.width * ratio)
  canvas.height = Math.round(base.height * ratio)
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

  const left = area.left - base.left
  const top = area.top - base.top
  const halfWidth = area.width < 400 ? 8 : 12
  const at = (x: number, y: number): FiberAnchor => [
    left + (area.width * x) / 100,
    top + (area.height * y) / 100,
    halfWidth,
  ]

  // Entra pelo canto de cima, à direita; com o texto em cima (celular), pela lateral, abaixo dele
  const sideBySide = area.left >= text.right
  const entry: FiberAnchor[] = sideBySide
    ? [[base.width * 0.97, -50, halfWidth * 1.6]]
    : [[base.width + 40, top - 50, halfWidth]]
  // Sai por baixo, para a direita
  const exit: FiberAnchor[] = [
    at(72, 110),
    [left + area.width, Math.max(base.height, top + area.height * 1.1) + 50, halfWidth * 1.4],
  ]

  drawFiber(ctx, [...entry, ...fiberPath.map(([x, y]) => at(x, y)), ...exit])
}

onMounted(() => {
  // Também dispara uma vez ao começar a observar, o que faz o primeiro desenho
  resizeObserver = new ResizeObserver(draw)
  for (const element of [section.value, textBlock.value, stage.value]) {
    if (element) resizeObserver.observe(element)
  }
})

onUnmounted(() => resizeObserver?.disconnect())
</script>

<template>
  <section
    id="hero-section"
    ref="section"
    class="hero-bg relative isolate flex min-h-dvh w-full items-center overflow-hidden px-5 pt-24 pb-16 sm:px-10 sm:pt-28"
  >
    <WaveBackground :waves="heroWaves" />

    <canvas
      ref="fiberCanvas"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 size-full"
    />

    <div
      class="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-24 lg:grid-cols-[1.1fr_1fr] lg:gap-14"
    >
      <!-- Texto -->
      <div ref="textBlock" class="flex min-w-0 flex-col items-start gap-6 sm:gap-7">
        <h1
          class="text-[2.5rem] leading-[1.05] font-bold tracking-tight text-neutral-900 sm:text-6xl"
        >
          Internet ultra rápida pra quem
          <span class="text-red-600">não pode parar.</span>
        </h1>

        <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Button
            class="justify-center bg-red-600 px-6 py-3 font-medium text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700"
            @click="scrollToSection('what-we-offer')"
          >
            Ver planos
            <Icon icon="lucide:arrow-right" class="size-4" />
          </Button>
          <Button
            :href="
              whatsappLink('Olá! Gostaria de consultar a cobertura da Duxnet no meu endereço.')
            "
            external
            class="justify-center border border-neutral-300 bg-white px-6 py-3 text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
          >
            <Icon icon="lucide:map-pin" class="size-4 text-red-600" />
            Consultar cobertura
          </Button>
        </div>

        <ul
          class="mt-2 grid w-full max-w-lg grid-cols-3 gap-3 border-t border-neutral-200 pt-6 sm:gap-4"
        >
          <li v-for="item in highlights" :key="item.label" class="flex min-w-0 flex-col gap-1">
            <Icon :icon="item.icon" class="size-5 text-red-600" />
            <span class="text-sm leading-tight font-semibold text-neutral-900 sm:text-lg">{{
              item.value
            }}</span>
            <span class="text-xs text-neutral-500 sm:text-sm">{{ item.label }}</span>
          </li>
        </ul>
      </div>

      <!-- Ícone e título flutuando dentro dos laços da fibra -->
      <ul
        ref="stage"
        class="relative mx-auto h-[600px] w-[calc(100%-2rem)] max-w-md lg:w-full lg:max-w-none"
      >
        <li
          v-for="(service, index) in services"
          :key="service.title"
          class="absolute -translate-x-1/2 -translate-y-1/2"
          :style="{ left: `${service.x}%`, top: `${service.y}%` }"
        >
          <div
            class="floating-item flex w-24 flex-col items-center gap-2 text-center sm:w-max"
            :style="{
              '--rotate': `${service.rotate}deg`,
              '--float-x': `${service.floatX}px`,
              '--float-y': `${service.floatY}px`,
              animationDuration: service.durations.map((seconds) => `${seconds / 2}s`).join(', '),
              animationDelay: `${index * -1.7}s`,
            }"
          >
            <Icon :icon="service.icon" class="size-9 text-red-600 sm:size-11" />
            <h3 class="text-sm leading-tight font-bold text-neutral-900 sm:text-lg">
              {{ service.title }}
            </h3>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* Três movimentos independentes (vertical, horizontal e inclinação), cada um com a sua duração:
   somados, dão um flutuar irregular. */
.floating-item {
  rotate: var(--rotate);
  /* Contorno da cor do fundo, para o título continuar legível se encostar na fibra */
  text-shadow:
    0 0 4px #f4f4f5,
    0 0 4px #f4f4f5,
    0 0 8px #f4f4f5;
  animation:
    float-y 3s ease-in-out infinite alternate,
    float-x 4s ease-in-out infinite alternate,
    sway 3.5s ease-in-out infinite alternate;
}

@keyframes float-y {
  from {
    translate: 0 calc(var(--float-y) * -1);
  }
  to {
    translate: 0 var(--float-y);
  }
}

@keyframes float-x {
  from {
    transform: translateX(calc(var(--float-x) * -1));
  }
  to {
    transform: translateX(var(--float-x));
  }
}

@keyframes sway {
  from {
    rotate: calc(var(--rotate) - 2.5deg);
  }
  to {
    rotate: calc(var(--rotate) + 2.5deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating-item {
    animation: none;
  }
}
</style>
