<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import RedBackdrop from '@/components/RedBackdrop.vue'
import WaveBackground from '@/components/WaveBackground.vue'
import { spreadWaves } from '@/utils/waves'
import { vReveal } from '@/utils/reveal'
import { whatsappLink } from '@/utils/whatsapp'

// Mesmo fundo de fitas da hero, na abertura e nos valores
const introWaves = spreadWaves(7, 900, 7)
const valuesWaves = spreadWaves(6, 900, 12)

const FOUNDED = 2008
const numbers = [
  {
    value: String(new Date().getFullYear() - FOUNDED),
    label: 'anos de história',
    text: `Conectando pessoas desde ${FOUNDED}`,
  },
  { value: '4', label: 'lojas físicas', text: 'Gente da Duxnet perto de você' },
  { value: '2', label: 'estados', text: 'Rondônia e Mato Grosso' },
  { value: '7', label: 'dias por semana', text: 'Suporte até em domingos e feriados' },
]

const purpose = [
  {
    icon: 'lucide:rocket',
    title: 'Nossa missão',
    text: 'Gerar soluções em internet de ultra velocidade, com produtos e serviços inovadores e de qualidade.',
  },
  {
    icon: 'lucide:users',
    title: 'Nosso propósito',
    text: 'Expandir a conectividade, gerando acesso à informação e aproximando as pessoas.',
  },
]

// Os mesmos horários do rodapé (SiteFooter.vue)
const schedules = [
  {
    icon: 'lucide:headset',
    title: 'Suporte',
    hours: [
      ['Segunda a sábado', '08h às 20h'],
      ['Domingos e feriados', '08h às 18h'],
    ],
  },
  {
    icon: 'lucide:handshake',
    title: 'Comercial e financeiro',
    hours: [
      ['Segunda a sexta', '08h às 18h'],
      ['Sábados', '08h às 12h'],
    ],
  },
]

// Resumo do Manual de Conduta Ética da Duxnet (missão, propósito, visão e valores)
const values = [
  {
    icon: 'lucide:shield-check',
    title: 'Integridade',
    text: 'Agir sempre com ética, respeito e honestidade.',
  },
  {
    icon: 'lucide:lightbulb',
    title: 'Inovação',
    text: 'Buscar aperfeiçoamento constante, desenvolvendo as pessoas.',
  },
  {
    icon: 'lucide:target',
    title: 'Disciplina',
    text: 'Comprometimento com o trabalho e com o resultado.',
  },
  {
    icon: 'lucide:heart-handshake',
    title: 'Clientes',
    text: 'Superar expectativas e garantir a satisfação de quem confia em nós.',
  },
]

const service = [
  { icon: 'lucide:zap', title: 'Rápido', text: 'Respostas ágeis para você não ficar esperando.' },
  {
    icon: 'lucide:smile',
    title: 'Humanizado',
    text: 'Gente de verdade, que escuta e entende você.',
  },
  {
    icon: 'lucide:circle-check-big',
    title: 'Eficiente',
    text: 'Foco em resolver o seu problema de primeira.',
  },
]
</script>

<template>
  <section id="about-us" class="scroll-mt-16 border-t border-neutral-200 bg-[#f4f4f5]">
    <!-- Quem somos, com os números da empresa -->
    <div class="relative isolate overflow-hidden px-5 py-16 sm:px-10 sm:py-24">
      <WaveBackground :waves="introWaves" />
      <div class="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div class="flex flex-col items-start gap-6">
          <span
            v-reveal
            class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
          >
            <Icon icon="lucide:users" class="size-4" />
            Sobre nós
          </span>
          <h2 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Sempre gerando <span class="text-red-600">soluções</span>
          </h2>
          <div v-reveal="180" class="flex flex-col gap-4 text-neutral-600 sm:text-lg">
            <p>
              Desde {{ FOUNDED }}, a Duxnet trabalha para que ninguém fique desconectado. Expandimos
              a conectividade, gerando acesso à informação e aproximando as pessoas.
            </p>
            <p>
              E a internet é só o começo. Também cuidamos da telefonia, do ponto eletrônico, do chip
              do seu celular e da rede da sua casa, da sua empresa ou do seu evento. Tudo com a
              mesma empresa, o mesmo atendimento e a qualidade Duxnet.
            </p>
          </div>
        </div>

        <dl
          class="grid grid-cols-2 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xl shadow-neutral-900/5"
        >
          <div
            v-for="(item, index) in numbers"
            :key="item.label"
            v-reveal="index * 90"
            class="flex flex-col gap-1 border-neutral-200 p-5 odd:border-r sm:p-8 [&:nth-child(-n+2)]:border-b"
          >
            <dt class="order-2 text-base font-bold text-neutral-900 sm:text-lg">
              {{ item.label }}
            </dt>
            <dd class="order-1 text-6xl font-bold tracking-tight text-red-600 sm:text-7xl">
              {{ item.value }}
            </dd>
            <dd class="order-3 text-sm text-neutral-600">{{ item.text }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- Visão em destaque, com missão e propósito -->
    <div class="relative isolate overflow-hidden px-5 py-16 text-white sm:px-10 sm:py-24">
      <RedBackdrop :seed="5" />
      <div class="mx-auto flex max-w-6xl flex-col gap-12">
        <div class="flex flex-col items-start gap-5">
          <h3
            v-reveal
            class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase"
          >
            <Icon icon="lucide:eye" class="size-4" />
            Nossa visão
          </h3>
          <p
            v-reveal="90"
            class="max-w-5xl text-2xl leading-snug font-bold tracking-tight text-balance sm:text-4xl sm:leading-tight"
          >
            Ser reconhecida como a empresa do segmento com excelência no atendimento e a melhor
            oferta de soluções em conexão e serviços complementares nas regiões em que atuamos.
          </p>
        </div>
        <div class="grid gap-8 border-t border-white/30 pt-10 md:grid-cols-2 md:gap-12">
          <div
            v-for="(item, index) in purpose"
            :key="item.title"
            v-reveal="index * 90"
            class="flex gap-5"
          >
            <span
              class="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-red-600"
            >
              <Icon :icon="item.icon" class="size-7" />
            </span>
            <div class="flex flex-col gap-1">
              <h3 class="text-xl font-bold">{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Atendimento, com os horários -->
    <div class="bg-white px-5 py-16 sm:px-10 sm:py-24">
      <div class="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div class="flex flex-col items-start gap-8">
          <div class="flex flex-col gap-4">
            <span
              v-reveal
              class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
            >
              <Icon icon="lucide:headset" class="size-4" />
              Nosso atendimento
            </span>
            <h3
              v-reveal="90"
              class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-4xl"
            >
              Rápido, humanizado <span class="text-red-600">e eficiente</span>
            </h3>
          </div>
          <ul class="flex flex-col gap-6">
            <li
              v-for="(item, index) in service"
              :key="item.title"
              v-reveal="(index + 1) * 90"
              class="flex gap-4"
            >
              <span class="icon-chip size-12 rounded-2xl">
                <Icon :icon="item.icon" class="size-6" />
              </span>
              <div>
                <h4 class="text-lg font-bold text-neutral-900">{{ item.title }}</h4>
                <p class="text-neutral-600">{{ item.text }}</p>
              </div>
            </li>
          </ul>
        </div>

        <div
          v-reveal="180"
          class="flex flex-col gap-7 rounded-3xl border border-neutral-200 bg-[#f4f4f5] p-6 sm:p-10"
        >
          <h4 class="text-2xl font-bold tracking-tight text-neutral-900">
            Quando falar com a gente
          </h4>
          <div v-for="schedule in schedules" :key="schedule.title" class="flex flex-col gap-3">
            <span class="flex items-center gap-2 font-bold text-neutral-900">
              <Icon :icon="schedule.icon" class="size-5 text-red-600" />
              {{ schedule.title }}
            </span>
            <dl class="flex flex-col gap-2">
              <div
                v-for="[days, time] in schedule.hours"
                :key="days"
                class="flex items-center justify-between gap-4 rounded-xl bg-white px-4 py-3"
              >
                <dt class="text-neutral-600">{{ days }}</dt>
                <dd class="font-bold whitespace-nowrap text-neutral-900 tabular-nums">
                  {{ time }}
                </dd>
              </div>
            </dl>
          </div>
          <Button
            :href="whatsappLink('Olá! Vim pelo site da Duxnet e gostaria de falar com vocês.')"
            external
            variant="red"
            class="w-full justify-center py-3 font-medium"
          >
            <Icon icon="lucide:message-circle" class="size-4" />
            Falar com a Duxnet
          </Button>
        </div>
      </div>
    </div>

    <!-- Valores -->
    <div
      class="relative isolate overflow-hidden border-t border-neutral-200 px-5 py-16 sm:px-10 sm:py-24"
    >
      <WaveBackground :waves="valuesWaves" />
      <div class="mx-auto flex max-w-6xl flex-col gap-12">
        <div class="flex flex-col gap-4">
          <span
            v-reveal
            class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
          >
            <Icon icon="lucide:heart-handshake" class="size-4" />
            Nossos valores
          </span>
          <h3
            v-reveal="90"
            class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-4xl"
          >
            O que guia <span class="text-red-600">cada decisão</span>
          </h3>
        </div>
        <ul class="grid gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          <li
            v-for="(value, index) in values"
            :key="value.title"
            v-reveal="index * 90"
            class="flex flex-col gap-3 border-t-4 border-red-600 pt-6"
          >
            <Icon :icon="value.icon" class="size-9 text-red-600" />
            <h4 class="text-2xl font-bold tracking-tight text-neutral-900">{{ value.title }}</h4>
            <p class="text-neutral-600">{{ value.text }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
