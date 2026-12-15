<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import BackgroundWord from '@/components/BackgroundWord.vue'
import Button from '@/components/Button.vue'
import { whatsappLink } from '@/utils/whatsapp'
import PlanCard, { type Plan } from '@/components/PlanCard.vue'
import StreamingBanner from '@/components/StreamingBanner.vue'
import Tabs, { type TabItem } from '@/components/Tabs.vue'

const tabs: TabItem[] = [
  { value: 'urbana', label: 'Zona urbana', shortLabel: 'Urbana', icon: 'lucide:building' },
  { value: 'rural', label: 'Zona rural', shortLabel: 'Rural', icon: 'lucide:tractor' },
  { value: 'empresas', label: 'Empresas', icon: 'lucide:briefcase' },
  { value: 'chip', label: 'Duxmóvel', icon: 'lucide:smartphone' },
]

// ATENÇÃO: velocidades, franquias e preços abaixo são EXEMPLOS.
// Troque pelos planos reais da Duxnet antes de publicar.
const urbanPlans: Plan[] = [
  {
    name: 'Essencial',
    amount: '300',
    unit: 'Mega',
    price: '79,90',
    features: ['100% fibra óptica', 'Wi-Fi incluso', 'Instalação grátis'],
  },
  {
    name: 'Turbo',
    amount: '500',
    unit: 'Mega',
    price: '99,90',
    features: ['100% fibra óptica', 'Wi-Fi 6 incluso', 'Instalação grátis', 'Ideal para streaming 4K'],
    featured: true,
  },
  {
    name: 'Ultra',
    amount: '1',
    unit: 'Giga',
    price: '139,90',
    features: ['100% fibra óptica', 'Wi-Fi 6 incluso', 'Instalação grátis', 'Ideal para jogos e home office'],
  },
]

const ruralPlans: Plan[] = [
  {
    name: 'Rural 50',
    amount: '50',
    unit: 'Mega',
    price: '89,90',
    features: ['100% fibra óptica no campo', 'Wi-Fi incluso', 'Suporte técnico local'],
  },
  {
    name: 'Rural 100',
    amount: '100',
    unit: 'Mega',
    price: '119,90',
    features: ['100% fibra óptica no campo', 'Wi-Fi incluso', 'Suporte técnico local', 'Ideal para a família toda'],
    featured: true,
  },
  {
    name: 'Rural 200',
    amount: '200',
    unit: 'Mega',
    price: '149,90',
    features: ['100% fibra óptica no campo', 'Wi-Fi incluso', 'Suporte técnico local', 'Ideal para propriedades com câmeras'],
  },
]

const chipPlans: Plan[] = [
  {
    name: 'Duxmóvel 10',
    amount: '10',
    unit: 'GB',
    price: '39,90',
    features: ['Ligações ilimitadas', 'WhatsApp sem descontar da franquia', 'Sem fidelidade'],
  },
  {
    name: 'Duxmóvel 20',
    amount: '20',
    unit: 'GB',
    price: '54,90',
    features: ['Ligações ilimitadas', 'WhatsApp sem descontar da franquia', 'Sem fidelidade', 'Portabilidade do seu número'],
    featured: true,
  },
  {
    name: 'Duxmóvel 40',
    amount: '40',
    unit: 'GB',
    price: '79,90',
    features: ['Ligações ilimitadas', 'WhatsApp sem descontar da franquia', 'Sem fidelidade', 'Portabilidade do seu número'],
  },
]

const businessPlans: Plan[] = [
  {
    name: 'Empresa 300',
    amount: '300',
    unit: 'Mega',
    price: '149,90',
    features: ['100% fibra óptica', 'Preferência no atendimento', 'Wi-Fi incluso', 'Instalação grátis'],
  },
  {
    name: 'Empresa 600',
    amount: '600',
    unit: 'Mega',
    price: '199,90',
    features: [
      '100% fibra óptica',
      'Preferência no atendimento',
      'Wi-Fi 6 incluso',
      'Instalação grátis',
      'Ideal para escritórios e lojas',
    ],
    featured: true,
  },
  {
    name: 'Empresa 1 Giga',
    amount: '1',
    unit: 'Giga',
    price: '299,90',
    features: [
      '100% fibra óptica',
      'Preferência no atendimento',
      'Wi-Fi 6 incluso',
      'Instalação grátis',
      'Ideal para equipes grandes',
    ],
  },
]

const pontoFeatures = [
  'Marcações enviadas direto para o Secullum RH',
  'Fim da digitação manual e dos erros de lançamento',
  'Relatórios de jornada, horas extras e banco de horas',
  'Instalação e configuração feitas pela nossa equipe',
  'Consultoria e suporte no Secullum RH sempre que precisar',
]

const supportFeatures = [
  { icon: 'lucide:zap', text: 'Preferência no atendimento' },
]
</script>

<template>
  <section
    id="what-we-offer"
    class="relative isolate scroll-mt-16 overflow-hidden bg-[#f4f4f5] px-5 py-16 sm:px-10 sm:py-24"
  >
    <!-- "DUXNET" gigante no fundo, cortado na borda esquerda -->
    <BackgroundWord side="left" />

    <div class="mx-auto flex max-w-6xl flex-col gap-12">
      <!-- Título -->
      <div class="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <span class="text-sm font-semibold tracking-wider text-red-600 uppercase">
          O que oferecemos
        </span>
        <h2 class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Um plano para cada lugar e cada necessidade
        </h2>
        <p class="text-lg text-neutral-600">
          Da cidade ao campo, da sua casa à sua empresa: internet, telefonia, ponto eletrônico e
          chip de celular com a qualidade Duxnet.
        </p>
      </div>

      <Tabs :items="tabs">
        <!-- Zona urbana -->
        <template #urbana>
          <p class="mb-8 text-center text-neutral-600">
            Fibra óptica de ponta a ponta para quem mora na cidade.
          </p>
          <div class="grid gap-6 md:grid-cols-3">
            <PlanCard v-for="plan in urbanPlans" :key="plan.name" :plan="plan" />
          </div>
          <StreamingBanner />
        </template>

        <!-- Zona rural -->
        <template #rural>
          <p class="mb-8 text-center text-neutral-600">
            Fibra óptica também no campo: a mesma internet da cidade para a sua casa e a sua propriedade rural.
          </p>
          <div class="grid gap-6 md:grid-cols-3">
            <PlanCard v-for="plan in ruralPlans" :key="plan.name" :plan="plan" />
          </div>
          <StreamingBanner />
          <p class="mt-6 flex items-center justify-center gap-2 text-sm text-neutral-500">
            <Icon icon="lucide:map-pin" class="size-4 text-red-600" />
            Consulte a disponibilidade para a sua região.
          </p>
        </template>

        <!-- Empresas -->
        <template #empresas>
          <p class="mb-8 text-center text-neutral-600">
            Soluções completas para o seu negócio, com preferência no atendimento.
          </p>

          <div class="grid gap-6 lg:grid-cols-5">
            <!-- Destaque: ponto integrado com o Secullum RH -->
            <div
              class="relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-red-500 bg-red-600 p-8 text-white shadow-xl shadow-red-900/15 lg:col-span-3"
            >
              <span
                class="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium"
              >
                <Icon icon="lucide:badge-check" class="size-4" />
                Integrado com o Secullum RH
              </span>
              <div class="flex flex-col gap-3">
                <h3 class="text-2xl font-bold tracking-tight sm:text-3xl">
                  Sistema de ponto eletrônico integrado com o Secullum RH
                </h3>
                <p class="text-red-50">
                  Seus funcionários registram o ponto e as marcações caem automaticamente no
                  Secullum RH. Menos trabalho para o RH, menos erros e o controle de jornada da
                  sua equipe sempre em dia.
                </p>
                <p class="text-red-50">
                  E você não fica sozinho com o sistema: oferecemos consultoria e suporte no
                  Secullum RH para ajudar sempre que surgir uma dúvida ou necessidade.
                </p>
              </div>
              <ul class="grid gap-3 sm:grid-cols-2">
                <li v-for="feature in pontoFeatures" :key="feature" class="flex items-start gap-2 text-sm">
                  <Icon icon="lucide:check" class="mt-0.5 size-4 shrink-0" />
                  {{ feature }}
                </li>
              </ul>
              <Button
            :href="whatsappLink('Olá! Tenho interesse no ponto eletrônico integrado com o Secullum RH.')"
            external
                class="relative z-10 mt-auto w-fit bg-white px-6 py-3 font-medium text-red-700 shadow-md hover:bg-red-50"
              >
                Quero o ponto integrado
                <Icon icon="lucide:arrow-right" class="size-4" />
              </Button>
              <Icon
                icon="lucide:fingerprint"
                aria-hidden="true"
                class="pointer-events-none absolute -right-10 -bottom-10 size-56 text-white/10"
              />
            </div>

            <!-- Atendimento especializado -->
            <div
              class="flex flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm lg:col-span-2"
            >
              <span class="flex size-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Icon icon="lucide:headset" class="size-6" />
              </span>
              <div class="flex flex-col gap-2">
                <h3 class="text-xl font-bold text-neutral-900">Atendimento especializado para empresas</h3>
                <p class="text-neutral-600">
                  Empresa não pode ficar parada: por isso, clientes empresariais têm preferência
                  no nosso atendimento.
                </p>
              </div>
              <ul class="flex flex-col gap-3">
                <li
                  v-for="item in supportFeatures"
                  :key="item.text"
                  class="flex items-center gap-3 text-sm text-neutral-700"
                >
                  <Icon :icon="item.icon" class="size-5 shrink-0 text-red-600" />
                  {{ item.text }}
                </li>
              </ul>
              <Button
            :href="whatsappLink('Olá! Gostaria de falar com um atendente sobre soluções para a minha empresa.')"
            external
                class="mt-auto w-fit border border-neutral-300 bg-[#f4f4f5] px-6 py-3 font-medium text-neutral-800 hover:bg-[#e4e4e7]"
              >
                <Icon icon="lucide:message-circle" class="size-4 text-red-600" />
                Falar com um atendente
              </Button>
            </div>
          </div>

          <!-- Destaque: telefonia -->
          <div
            class="relative mt-6 flex flex-col gap-6 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm md:flex-row md:items-center md:justify-between"
          >
            <div class="flex items-start gap-5">
              <span
                class="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-md shadow-red-600/25"
              >
                <Icon icon="lucide:phone-call" class="size-7" />
              </span>
              <div class="flex flex-col gap-2">
                <span class="text-sm font-semibold tracking-wider text-red-600 uppercase">
                  Telefonia
                </span>
                <h3 class="text-2xl font-bold tracking-tight text-neutral-900">
                  A Duxnet também tem serviços de telefonia
                </h3>
                <p class="max-w-xl text-neutral-600">
                  Internet e telefonia com a mesma empresa e o mesmo atendimento. Fale com a gente
                  e monte a solução ideal para o seu negócio.
                </p>
              </div>
            </div>
            <Button
            :href="whatsappLink('Olá! Gostaria de conhecer os serviços de telefonia da Duxnet.')"
            external
              class="relative z-10 w-fit shrink-0 bg-red-600 px-6 py-3 font-medium text-white shadow-md shadow-red-600/25 hover:bg-red-700"
            >
              Conhecer a telefonia
              <Icon icon="lucide:arrow-right" class="size-4" />
            </Button>
            <Icon
              icon="lucide:phone"
              aria-hidden="true"
              class="pointer-events-none absolute -right-8 -bottom-10 size-48 text-neutral-900/[0.04]"
            />
          </div>

          <!-- Planos empresariais: vêm depois do ponto, do atendimento e da telefonia -->
          <div class="mt-6 grid gap-6 md:grid-cols-3">
            <PlanCard v-for="plan in businessPlans" :key="plan.name" :plan="plan" />
          </div>
        </template>

        <!-- Duxmóvel -->
        <template #chip>
          <p class="mb-8 text-center text-neutral-600">
            O chip de celular da Duxnet: traga seu número e fique conectado em qualquer lugar.
          </p>
          <div class="grid gap-6 md:grid-cols-3">
            <PlanCard v-for="plan in chipPlans" :key="plan.name" :plan="plan" cta="Quero esse chip" />
          </div>
        </template>
      </Tabs>
    </div>
  </section>
</template>
