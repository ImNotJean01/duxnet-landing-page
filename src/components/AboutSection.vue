<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import WaveBackground from '@/components/WaveBackground.vue'
import { spreadWaves } from '@/utils/waves'
import { vReveal } from '@/utils/reveal'

// 12 fitas espalhadas por um viewBox de 1440 x 1800 (o dobro da altura da hero)
const aboutWaves = spreadWaves(12, 1800, 7)

// Resumo do Manual de Conduta Ética da Duxnet (missão, propósito, visão e valores)
const values = [
  { icon: 'lucide:shield-check', title: 'Integridade', text: 'Agir sempre com ética, respeito e honestidade.' },
  { icon: 'lucide:lightbulb', title: 'Inovação', text: 'Buscar aperfeiçoamento constante, desenvolvendo as pessoas.' },
  { icon: 'lucide:target', title: 'Disciplina', text: 'Comprometimento com o trabalho e com o resultado.' },
  { icon: 'lucide:heart-handshake', title: 'Clientes', text: 'Superar expectativas e garantir a satisfação de quem confia em nós.' },
]

const service = [
  { icon: 'lucide:zap', title: 'Rápido', text: 'Respostas ágeis para você não ficar esperando.' },
  { icon: 'lucide:smile', title: 'Humanizado', text: 'Gente de verdade, que escuta e entende você.' },
  { icon: 'lucide:circle-check-big', title: 'Eficiente', text: 'Foco em resolver o seu problema de primeira.' },
]
</script>

<template>
  <section
    id="about-us"
    class="relative isolate scroll-mt-16 overflow-hidden border-t border-neutral-200 bg-[#f4f4f5] px-5 py-16 sm:px-10 sm:py-24"
  >
    <!-- Mesmo fundo de fitas da hero; a seção é mais alta, então tem mais fitas -->
    <WaveBackground :waves="aboutWaves" :height="1800" />

    <div class="mx-auto flex max-w-6xl flex-col gap-12">
      <div class="grid items-start gap-10 lg:grid-cols-2">
        <!-- Missão e propósito -->
        <div class="flex flex-col gap-6">
          <span v-reveal class="text-sm font-semibold tracking-wider text-red-600 uppercase">Sobre nós</span>
          <h2 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Sempre gerando <span class="text-red-600">soluções</span>
          </h2>

          <div class="flex flex-col gap-5">
            <div v-reveal="180" class="flex gap-4">
              <span class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Icon icon="lucide:rocket" class="size-5" />
              </span>
              <div>
                <h3 class="font-semibold text-neutral-900">Nossa missão</h3>
                <p class="text-neutral-600">
                  Gerar soluções em internet de ultra velocidade, com produtos e serviços
                  inovadores e de qualidade.
                </p>
              </div>
            </div>
            <div v-reveal="270" class="flex gap-4">
              <span class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Icon icon="lucide:users" class="size-5" />
              </span>
              <div>
                <h3 class="font-semibold text-neutral-900">Nosso propósito</h3>
                <p class="text-neutral-600">
                  Expandir a conectividade, gerando acesso à informação e aproximando as pessoas.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Visão -->
        <div
          v-reveal="90"
          class="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-red-500 bg-red-600 p-8 text-white shadow-xl shadow-red-900/15 sm:p-10"
        >
          <span class="flex size-12 items-center justify-center rounded-2xl bg-white/15">
            <Icon icon="lucide:eye" class="size-6" />
          </span>
          <h3 class="text-2xl font-bold tracking-tight">Nossa visão</h3>
          <p class="text-lg text-red-50">
            Ser reconhecida como a empresa do segmento com excelência no atendimento e a melhor
            oferta de soluções em conexão e serviços complementares nas regiões em que atuamos.
          </p>
          <Icon
            icon="lucide:eye"
            aria-hidden="true"
            class="pointer-events-none absolute -right-10 -bottom-10 size-48 text-white/10"
          />
        </div>
      </div>

      <!-- Atendimento -->
      <div v-reveal class="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm sm:p-10">
        <div class="flex flex-col gap-2">
          <span class="flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase">
            <Icon icon="lucide:headset" class="size-4" />
            Nosso atendimento
          </span>
          <h3 class="text-2xl font-bold tracking-tight text-neutral-900">
            Rápido, humanizado e eficiente
          </h3>
        </div>
        <div class="mt-6 grid gap-6 sm:grid-cols-3">
          <div v-for="(item, index) in service" :key="item.title" v-reveal="index * 90" class="flex gap-4">
            <span class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-md shadow-red-600/25">
              <Icon :icon="item.icon" class="size-5" />
            </span>
            <div>
              <h4 class="font-semibold text-neutral-900">{{ item.title }}</h4>
              <p class="text-sm text-neutral-600">{{ item.text }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Valores -->
      <div class="flex flex-col gap-6">
        <h3 v-reveal class="text-center text-2xl font-bold tracking-tight text-neutral-900">Nossos valores</h3>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="(value, index) in values"
            :key="value.title"
            v-reveal="index * 90"
            class="flex flex-col gap-3 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0"
          >
            <span class="flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Icon :icon="value.icon" class="size-5" />
            </span>
            <h4 class="font-semibold text-neutral-900">{{ value.title }}</h4>
            <p class="text-sm text-neutral-600">{{ value.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
