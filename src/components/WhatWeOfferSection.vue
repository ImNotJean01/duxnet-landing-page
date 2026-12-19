<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import BusinessSolutions from '@/components/BusinessSolutions.vue'
import PlanCard, { type Plan } from '@/components/PlanCard.vue'
import SkeeloBanner from '@/components/SkeeloBanner.vue'
import StreamingBanner from '@/components/StreamingBanner.vue'
import Tabs, { type TabItem } from '@/components/Tabs.vue'
import { plansTab, type PlansTab } from '@/utils/plansTab'
import { vReveal } from '@/utils/reveal'

const tabs: (TabItem & { value: PlansTab })[] = [
  { value: 'urbana', label: 'Zona urbana', shortLabel: 'Urbana', icon: 'lucide:building' },
  { value: 'rural', label: 'Zona rural', shortLabel: 'Rural', icon: 'lucide:tractor' },
  { value: 'empresas', label: 'Empresas', icon: 'lucide:briefcase' },
  { value: 'chip', label: 'Duxmóvel', icon: 'lucide:smartphone' },
]

// Incluído em todos os planos fibra residenciais (os empresariais não têm)
const skeelo = 'Skeelo: aplicativo de livros'

// Planos e preços passados pela Duxnet em dezembro de 2026
const urbanPlans: Plan[] = [
  {
    name: 'Fibra 400',
    amount: '400',
    unit: 'Mega',
    price: '120,00',
    features: ['41 canais de TV ao vivo', skeelo, 'Roteador Wi-Fi 6', 'Instalação gratuita'],
  },
  {
    name: 'Fibra 700',
    amount: '700',
    unit: 'Mega',
    price: '150,00',
    features: [
      '108 canais de TV ao vivo ou opções de entretenimento: Watch, HBO Max e Universal',
      skeelo,
      'Roteador Wi-Fi 6',
      'Instalação gratuita',
    ],
    featured: true,
  },
  {
    name: 'Fibra 1000',
    amount: '1000',
    unit: 'Mega',
    price: '199,90',
    features: ['Opções de combos de entretenimento', skeelo, 'Roteador Wi-Fi 6'],
  },
]

const ruralPlans: Plan[] = [
  {
    name: 'Rural 220',
    amount: '220',
    unit: 'Mega',
    price: '155,00',
    features: ['41 canais de TV ao vivo', skeelo, 'Roteador Wi-Fi 6', 'Instalação gratuita'],
  },
  {
    name: 'Rural 440',
    amount: '440',
    unit: 'Mega',
    price: '175,00',
    features: ['41 canais de TV ao vivo', skeelo, 'Roteador Wi-Fi 6', 'Instalação gratuita'],
    featured: true,
  },
  {
    name: 'Rural 660',
    amount: '660',
    unit: 'Mega',
    price: '205,00',
    features: ['41 canais de TV ao vivo', skeelo, 'Roteador Wi-Fi 6', 'Instalação gratuita'],
  },
]

const radioPlans: Plan[] = [
  {
    name: 'Rádio 4',
    amount: '4',
    unit: 'Mega',
    price: '95,00',
    features: ['Internet via rádio', 'Locação dos equipamentos: consulte os valores'],
  },
  {
    name: 'Rádio 6',
    amount: '6',
    unit: 'Mega',
    price: '125,00',
    features: ['Internet via rádio', 'Locação dos equipamentos: consulte os valores'],
  },
  {
    name: 'Rádio 8',
    amount: '8',
    unit: 'Mega',
    price: '155,00',
    features: ['Internet via rádio', 'Locação dos equipamentos: consulte os valores'],
  },
]

// O que todos os planos Duxmóvel têm
const chipFeatures = [
  'Ligações ilimitadas',
  'SMS ilimitado',
  'WhatsApp ilimitado',
  'Sem fidelidade',
  'Modalidade pré-paga',
]

const chipPlans: Plan[] = [
  {
    name: 'Duxmóvel 20',
    amount: '20',
    unit: 'GB',
    price: '44,90',
    features: ['15 GB de internet', '5 GB exclusivos para YouTube', ...chipFeatures],
  },
  {
    name: 'Duxmóvel 30',
    amount: '30',
    unit: 'GB',
    price: '64,90',
    features: ['30 GB de internet', ...chipFeatures],
    featured: true,
  },
  {
    name: 'Duxmóvel 40',
    amount: '40',
    unit: 'GB',
    price: '79,90',
    features: ['40 GB de internet', ...chipFeatures],
  },
]
</script>

<template>
  <section id="planos" class="scroll-mt-16 overflow-x-clip bg-page px-5 py-16 sm:px-10 sm:py-24">
    <div class="mx-auto flex max-w-6xl flex-col gap-12">
      <!-- Título -->
      <div class="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <span
          v-reveal
          class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
          ><Icon icon="lucide:sparkles" class="size-4" />O que oferecemos</span
        >
        <h2 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Um plano para cada lugar e <span class="text-red-600">cada necessidade</span>
        </h2>
        <p v-reveal="180" class="text-lg text-neutral-600">
          Da cidade ao campo, da sua casa à sua empresa: internet, telefonia, ponto eletrônico e
          chip de celular com a qualidade Duxnet.
        </p>
      </div>

      <Tabs v-model="plansTab" v-reveal :items="tabs">
        <!-- Zona urbana -->
        <template #urbana>
          <p v-reveal class="mb-8 text-center text-neutral-600">
            Fibra óptica de ponta a ponta para quem mora na cidade.
          </p>
          <div id="planos-cidade" class="grid scroll-mt-24 gap-6 md:grid-cols-3">
            <PlanCard
              v-for="(plan, index) in urbanPlans"
              :key="plan.name"
              v-reveal="index * 90"
              :plan="plan"
            />
          </div>
          <!-- A margem negativa cancela o respiro do fim da seção, para a faixa encostar na próxima -->
          <div class="mt-16 -mb-16 sm:-mb-24">
            <StreamingBanner />
            <SkeeloBanner />
          </div>
        </template>

        <!-- Zona rural -->
        <template #rural>
          <p v-reveal class="mb-8 text-center text-neutral-600">
            Fibra óptica também no campo: a mesma internet da cidade para a sua casa e a sua
            propriedade rural.
          </p>
          <div id="planos-rural" class="grid scroll-mt-24 gap-6 md:grid-cols-3">
            <PlanCard
              v-for="(plan, index) in ruralPlans"
              :key="plan.name"
              v-reveal="index * 90"
              :plan="plan"
            />
          </div>

          <!-- Via rádio: opção a mais, para áreas remotas -->
          <div
            id="planos-via-radio"
            v-reveal
            class="scroll-mt-24 mx-auto mt-14 mb-8 flex max-w-2xl flex-col items-center gap-3 text-center"
          >
            <span
              class="inline-flex items-center gap-2 rounded-full bg-linear-to-br from-[#f2323a] to-[#d20a14] px-4 py-1.5 text-sm font-medium text-white shadow-md shadow-red-950/25"
            >
              <Icon icon="lucide:radio-tower" class="size-4" />
              Mais uma opção para você
            </span>
            <h3 class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-4xl">
              Mora em uma área mais distante?
              <span class="text-red-600">Vá de internet via rádio</span>
            </h3>
            <p class="text-neutral-600">
              Além da fibra, oferecemos internet via rádio para levar a qualidade Duxnet também às
              áreas mais remotas. Consulte os valores de locação dos equipamentos.
            </p>
          </div>
          <div class="grid gap-6 md:grid-cols-3">
            <PlanCard
              v-for="(plan, index) in radioPlans"
              :key="plan.name"
              v-reveal="index * 90"
              :plan="plan"
            />
          </div>
          <p v-reveal class="mt-6 flex items-center justify-center gap-2 text-sm text-neutral-500">
            <Icon icon="lucide:map-pin" class="size-4 text-red-600" />
            Consulte a disponibilidade para a sua região.
          </p>
          <!-- A margem negativa cancela o respiro do fim da seção, para a faixa encostar na próxima -->
          <div class="mt-16 -mb-16 sm:-mb-24">
            <StreamingBanner />
            <SkeeloBanner />
          </div>
        </template>

        <!-- Empresas -->
        <template #empresas>
          <p v-reveal class="mb-8 text-center text-neutral-600">
            Soluções completas para o seu negócio, com preferência no atendimento.
          </p>
          <BusinessSolutions />
        </template>

        <!-- Duxmóvel -->
        <template #chip>
          <p v-reveal class="mb-8 text-center text-neutral-600">
            O chip de celular da Duxnet: traga seu número e fique conectado em qualquer lugar.
          </p>
          <div id="duxmovel" class="grid scroll-mt-24 gap-6 md:grid-cols-3">
            <PlanCard
              v-for="(plan, index) in chipPlans"
              :key="plan.name"
              v-reveal="index * 90"
              :plan="plan"
              cta="Quero esse chip"
            />
          </div>
        </template>
      </Tabs>
    </div>
  </section>
</template>
