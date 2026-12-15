<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { onMounted, onUnmounted, ref } from 'vue'
import Button from '@/components/Button.vue'
import WaveBackground from '@/components/WaveBackground.vue'
import type { WaveSpec } from '@/utils/waves'
import { whatsappLink } from '@/utils/whatsapp'

// Rola suavemente até uma seção da página (sem animação para quem prefere menos movimento)
function scrollToSection(id: string) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}

// As 6 fitas do fundo da hero (viewBox 1440 x 900)
const heroWaves: WaveSpec[] = [
  { yRight: 380, yLeft: 60, wobble: [0, 10, -20, 15, -10, 0], width: 40, twists: 1.3, phase: 0.2, tone: 'a' },
  { yRight: 520, yLeft: 180, wobble: [0, -25, 20, -10, 25, 0], width: 28, twists: 1.6, phase: 1.0, tone: 'b' },
  { yRight: 650, yLeft: 300, wobble: [0, 20, -15, 25, -20, 0], width: 46, twists: 1.2, phase: 0.6, tone: 'c' },
  { yRight: 760, yLeft: 430, wobble: [0, -15, 25, -25, 15, 0], width: 30, twists: 1.5, phase: 1.4, tone: 'a' },
  { yRight: 850, yLeft: 560, wobble: [0, 25, -20, 10, -15, 0], width: 50, twists: 1.1, phase: 0.4, tone: 'b' },
  { yRight: 920, yLeft: 700, wobble: [0, -10, 15, -20, 10, 0], width: 34, twists: 1.4, phase: 1.8, tone: 'c' },
]

// Conteúdo de exemplo: troque pelos dados reais da Duxnet.
const highlights = [
  { icon: 'lucide:map', value: 'Urbano e rural', label: 'cobertura ampla' },
  { icon: 'lucide:building-2', value: 'Empresas', label: 'planos dedicados' },
  { icon: 'lucide:headset', value: 'Todos os dias', label: 'inclusive domingos e feriados' },
]

// Cards empilhados subindo em zigue-zague: o primeiro fica na frente, embaixo,
// e os seguintes sobem por trás, alternando entre a direita e a esquerda.
// x = distância da esquerda (% da largura), y = altura a partir da base (px),
// rotate = inclinação (graus).
const services = [
  {
    icon: 'lucide:wifi',
    title: 'Internet fibra',
    text: 'Velocidade e estabilidade para casa e empresa.',
    featured: true,
    x: 12,
    y: 0,
    rotate: -5,
  },
  {
    icon: 'lucide:tractor',
    title: 'Zona rural',
    text: 'Conexão de qualidade também no campo.',
    x: 45,
    y: 56,
    rotate: 6,
  },
  {
    icon: 'lucide:fingerprint',
    title: 'Ponto eletrônico',
    text: 'Controle de jornada simples para a sua empresa.',
    x: 5,
    y: 112,
    rotate: -7,
  },
  {
    icon: 'lucide:phone',
    title: 'Telefonia',
    text: 'Linhas fixas e ramais para o seu negócio.',
    x: 45,
    y: 168,
    rotate: 4,
  },
  {
    icon: 'lucide:smartphone',
    title: 'Duxmóvel',
    text: 'Nosso chip de celular, com a qualidade Duxnet.',
    x: 8,
    y: 224,
    rotate: -4,
  },
]

// Card "levantado" ao tocar/clicar (no celular não existe hover, então é assim que dá para ler)
const raisedCard = ref<number | null>(null)

function toggleCard(index: number) {
  raisedCard.value = raisedCard.value === index ? null : index
}

// Usa eventos de "pointer" (dedo, mouse ou caneta) em vez de "click": em alguns navegadores e
// simuladores de toque o toque não vira click. Se o dedo arrastar para rolar a página, o
// navegador cancela o pointer e o card não muda.
function onCardPointerUp(event: PointerEvent, index: number) {
  if (event.pointerType === 'mouse' && event.button !== 0) return
  toggleCard(index)
}

// Tocar em qualquer lugar fora dos cards abaixa o card levantado
function onDocumentPointerDown(event: PointerEvent) {
  if (!(event.target as Element | null)?.closest('.stack-card')) raisedCard.value = null
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') raisedCard.value = null
}

onMounted(() => {
  document.addEventListener('pointerdown', onDocumentPointerDown)
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <section
    id="hero-section"
    class="hero-bg relative isolate flex min-h-dvh w-full items-center overflow-hidden px-5 pt-24 pb-12 sm:px-10 sm:pt-28 sm:pb-16"
  >
    <!-- Fundo: fitas cinza suaves, como seda, no estilo dos posts da Duxnet -->
    <WaveBackground :waves="heroWaves" />

    <div class="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <!-- Texto -->
      <div class="flex min-w-0 flex-col items-start gap-6 sm:gap-7">
        <h1 class="text-[2.5rem] leading-[1.05] font-bold tracking-tight text-neutral-900 sm:text-6xl">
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
            :href="whatsappLink('Olá! Gostaria de consultar a cobertura da Duxnet no meu endereço.')"
            external
            class="justify-center border border-neutral-300 bg-white px-6 py-3 text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
          >
            <Icon icon="lucide:map-pin" class="size-4 text-red-600" />
            Consultar cobertura
          </Button>
        </div>

        <ul class="mt-2 grid w-full max-w-lg grid-cols-3 gap-3 border-t border-neutral-200 pt-6 sm:gap-4">
          <li v-for="item in highlights" :key="item.label" class="flex min-w-0 flex-col gap-1">
            <Icon :icon="item.icon" class="size-5 text-red-600" />
            <span class="text-sm leading-tight font-semibold text-neutral-900 sm:text-lg">{{ item.value }}</span>
            <span class="text-xs text-neutral-500 sm:text-sm">{{ item.label }}</span>
          </li>
        </ul>
      </div>

      <!-- Cards empilhados subindo na diagonal -->
      <!-- No celular os cards ficam mais largos (52%) para o texto caber; o maior x é 45%, então ainda cabem -->
      <div class="card-stack relative mx-auto h-[440px] w-full max-w-md sm:h-[460px]">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="stack-card absolute flex h-52 w-[52%] cursor-pointer flex-col select-none gap-2 rounded-2xl border p-3 shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 sm:h-56 sm:w-[46%] sm:gap-2.5 sm:p-4"
          :class="[
            service.featured
              ? 'border-red-500 bg-red-600 text-white shadow-red-900/20'
              : 'border-neutral-200 bg-white text-neutral-900 shadow-neutral-900/10',
            { 'is-raised': raisedCard === index },
          ]"
          role="button"
          tabindex="0"
          :aria-pressed="raisedCard === index"
          @pointerup="onCardPointerUp($event, index)"
          @keydown.enter.prevent="toggleCard(index)"
          @keydown.space.prevent="toggleCard(index)"
          :style="{
            left: `${service.x}%`,
            bottom: `${service.y}px`,
            '--rotate': `${service.rotate}deg`,
            zIndex: services.length - index,
          }"
        >
          <!-- Ícone e título no topo: é a parte que fica visível nos cards de trás -->
          <div class="flex items-center gap-2 sm:gap-3">
            <span
              class="flex size-8 shrink-0 items-center justify-center rounded-xl sm:size-9"
              :class="service.featured ? 'bg-white/15 text-white' : 'bg-red-50 text-red-600'"
            >
              <Icon :icon="service.icon" class="size-4 sm:size-[18px]" />
            </span>
            <h3 class="text-sm leading-tight font-semibold sm:text-base">{{ service.title }}</h3>
          </div>

          <p class="text-xs sm:text-sm" :class="service.featured ? 'text-red-50' : 'text-neutral-500'">
            {{ service.text }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Posição e inclinação de cada card vêm dos dados (x, y, rotate) */
.stack-card {
  transform: rotate(var(--rotate));
  transition:
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s;
}

/* O card tocado/clicado (.is-raised) sobe, endireita um pouco e vem para a frente */
.stack-card.is-raised {
  transform: rotate(calc(var(--rotate) / 2)) translateY(-16px);
  z-index: 10 !important;
}

/* Em telas com mouse, passar o mouse por cima faz o mesmo.
   No toque não: lá o hover "gruda" depois de tocar no card. */
@media (hover: hover) {
  .stack-card:hover {
    transform: rotate(calc(var(--rotate) / 2)) translateY(-16px);
    z-index: 10 !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  .stack-card {
    transition: none;
  }
}
</style>
