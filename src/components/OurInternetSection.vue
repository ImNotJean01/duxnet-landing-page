<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import BackgroundWord from '@/components/BackgroundWord.vue'
import Button from '@/components/Button.vue'
import { whatsappLink } from '@/utils/whatsapp'

const solutions = [
  {
    icon: 'lucide:cable',
    title: 'Ponto secundário',
    text: 'Leve a internet para outro cômodo ou ambiente com um ponto adicional de conexão.',
  },
  {
    icon: 'lucide:router',
    title: 'RB / MikroTik',
    text: 'Instalação e configuração de roteadores RouterBOARD MikroTik para redes mais robustas e controladas.',
  },
  {
    icon: 'lucide:radio-tower',
    title: 'Access Points (AP)',
    text: 'Instalação e configuração de APs para ampliar a cobertura do Wi-Fi onde você precisar.',
  },
]

// Pontos da ilustração da rede mesh (coordenadas no viewBox 0 0 400 220)
const meshNodes = [
  { x: 200, y: 110, main: true },
  { x: 70, y: 60 },
  { x: 330, y: 55 },
  { x: 90, y: 175 },
  { x: 315, y: 170 },
]
const meshLinks = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 3],
  [2, 4],
] as const
</script>

<template>
  <section
    id="our-internet"
    class="relative isolate scroll-mt-16 overflow-hidden border-t border-neutral-200 bg-[#f4f4f5] px-5 py-16 sm:px-10 sm:py-24"
  >
    <!-- "DUXNET" gigante no fundo, cortado na borda direita -->
    <BackgroundWord side="right" />

    <div class="mx-auto flex max-w-6xl flex-col gap-12">
      <!-- Título -->
      <div class="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <span class="text-sm font-semibold tracking-wider text-red-600 uppercase">
          Nossa internet
        </span>
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Muito além da conexão
        </h2>
        <p class="text-lg text-neutral-600">
          Soluções de rede para a sua casa, a sua empresa e o seu evento: Wi-Fi forte em todo
          lugar, com equipamentos de qualidade e quem entende do assunto.
        </p>
      </div>

      <div class="grid gap-6 lg:grid-cols-3">
        <!-- Destaque: rede mesh -->
        <div
          class="flex flex-col gap-6 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm md:flex-row md:items-center lg:col-span-2"
        >
          <div class="flex flex-col gap-4 md:w-1/2">
            <span class="flex size-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Icon icon="lucide:wifi" class="size-6" />
            </span>
            <h3 class="text-2xl font-bold tracking-tight text-neutral-900">Rede mesh</h3>
            <p class="text-neutral-600">
              Vários pontos de Wi-Fi trabalhando juntos como uma rede só. O sinal chega em todos os
              espaços, sem áreas sem internet e sem precisar ficar trocando de rede.
            </p>
          </div>

          <!-- Ilustração: pontos da rede conectados entre si -->
          <svg viewBox="0 0 400 220" aria-hidden="true" class="w-full md:w-1/2">
            <line
              v-for="([a, b], index) in meshLinks"
              :key="index"
              :x1="meshNodes[a]!.x"
              :y1="meshNodes[a]!.y"
              :x2="meshNodes[b]!.x"
              :y2="meshNodes[b]!.y"
              class="mesh-link"
              stroke="#dc2626"
              stroke-opacity="0.35"
              stroke-width="2"
              stroke-dasharray="6 6"
            />
            <g v-for="(node, index) in meshNodes" :key="index">
              <circle
                :cx="node.x"
                :cy="node.y"
                :r="node.main ? 34 : 24"
                :fill="node.main ? '#dc2626' : '#fef2f2'"
                :stroke="node.main ? '#dc2626' : '#fecaca'"
                stroke-width="2"
              />
              <foreignObject
                :x="node.x - (node.main ? 14 : 10)"
                :y="node.y - (node.main ? 14 : 10)"
                :width="node.main ? 28 : 20"
                :height="node.main ? 28 : 20"
              >
                <Icon
                  :icon="node.main ? 'lucide:router' : 'lucide:wifi'"
                  class="size-full"
                  :class="node.main ? 'text-white' : 'text-red-600'"
                />
              </foreignObject>
            </g>
          </svg>
        </div>

        <!-- Eventos -->
        <div
          class="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-red-500 bg-red-600 p-8 text-white shadow-xl shadow-red-900/15"
        >
          <span class="flex size-12 items-center justify-center rounded-2xl bg-white/15">
            <Icon icon="lucide:party-popper" class="size-6" />
          </span>
          <h3 class="text-2xl font-bold tracking-tight">Internet para eventos</h3>
          <p class="text-red-50">
            Montamos a estrutura de internet e Wi-Fi do seu evento, para os convidados e para a
            sua operação ficarem sempre conectados.
          </p>
          <Button
            :href="whatsappLink('Olá! Gostaria de um orçamento de internet para um evento.')"
            external
            class="relative z-10 mt-auto w-fit bg-white px-6 py-3 font-medium text-red-700 shadow-md hover:bg-red-50"
          >
            Orçar meu evento
            <Icon icon="lucide:arrow-right" class="size-4" />
          </Button>
          <Icon
            icon="lucide:party-popper"
            aria-hidden="true"
            class="pointer-events-none absolute -right-8 -bottom-8 size-44 text-white/10"
          />
        </div>

        <!-- Demais soluções -->
        <div
          v-for="solution in solutions"
          :key="solution.title"
          class="flex flex-col gap-3 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0"
        >
          <span class="flex size-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Icon :icon="solution.icon" class="size-6" />
          </span>
          <h3 class="text-xl font-bold text-neutral-900">{{ solution.title }}</h3>
          <p class="text-neutral-600">{{ solution.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* As linhas tracejadas "correm" entre os pontos, como dados passando pela rede */
.mesh-link {
  animation: mesh-flow 1.2s linear infinite;
}

@keyframes mesh-flow {
  to {
    stroke-dashoffset: -12;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mesh-link {
    animation: none;
  }
}
</style>
