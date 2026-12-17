<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { computed, ref } from 'vue'
import AnimatedWaveBackground from '@/components/AnimatedWaveBackground.vue'
import BusinessSolutions from '@/components/BusinessSolutions.vue'
import Button from '@/components/Button.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import SectionProgressRail, { type RailSection } from '@/components/SectionProgressRail.vue'
import SiteLogo from '@/components/SiteLogo.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import type { FaqItem } from '@/data/faq'
import { vReveal } from '@/utils/reveal'
import { spreadWaves } from '@/utils/waves'
import { whatsappLink } from '@/utils/whatsapp'

// Página "Para sua empresa" (/empresas): reúne todas as soluções B2B da Duxnet em um só lugar.
// As seções neutras têm as fitas animadas no fundo; as faixas vermelhas ficam como estão.

// Uma semente diferente por seção, para as fitas não ficarem iguais umas às outras
const heroWaves = spreadWaves(7, 900, 21)
const overviewWaves = spreadWaves(6, 900, 22)
const infraWaves = spreadWaves(6, 900, 23)
const builderWaves = spreadWaves(7, 900, 24)
const faqWaves = spreadWaves(6, 900, 25)

// Setores mostrados na barra lateral (na ordem da página)
const railSections: RailSection[] = [
  { id: 'business-hero', label: 'Início' },
  { id: 'business-overview', label: 'Soluções' },
  { id: 'time-clock', label: 'Ponto + Secullum', dark: true },
  { id: 'telephony', label: 'Telefonia' },
  { id: 'business-plans', label: 'Planos Fibra' },
  { id: 'business-infra', label: 'Engenharia de rede' },
  { id: 'business-builder', label: 'Montar proposta' },
  { id: 'business-faq', label: 'Dúvidas' },
]

// Hero
const heroHighlights = [
  { value: 'Prioritário', label: 'suporte 7 dias/sem' },
  { value: 'Tudo junto', label: 'internet, voz e RH' },
  { value: 'RO e MT', label: 'equipe técnica local' },
]

const ecosystem = [
  { icon: 'lucide:wifi', title: 'Fibra até 880 Mega', text: 'Wi-Fi 6 e suporte premium' },
  { icon: 'lucide:fingerprint', title: 'Ponto + Secullum RH', text: 'Marcações automáticas' },
  { icon: 'lucide:router', title: 'RB / MikroTik', text: 'Firewall e divisão de banda' },
  { icon: 'lucide:phone-call', title: 'Telefonia e Ramais', text: 'Voz corporativa integrada' },
]

// Panorama das 5 soluções
const overview = [
  {
    icon: 'lucide:wifi',
    tag: 'A partir de R$ 280',
    title: 'Fibra Empresarial',
    text: '440, 660 e 880 Mega com Wi-Fi 6 e suporte prioritário.',
    hash: '#business-plans',
  },
  {
    icon: 'lucide:fingerprint',
    tag: 'Secullum RH',
    title: 'Ponto Eletrônico',
    text: 'Marcações direto no Secullum RH, com instalação e consultoria.',
    hash: '#time-clock',
  },
  {
    icon: 'lucide:phone-call',
    tag: 'Atendimento único',
    title: 'Telefonia & Ramais',
    text: 'Linhas fixas e ramais com a mesma empresa da internet.',
    hash: '#telephony',
  },
  {
    icon: 'lucide:router',
    tag: 'Rede profissional',
    title: 'RB / MikroTik & Wi-Fi',
    text: 'Controle de banda por setor, firewall, Mesh e Access Points.',
    hash: '#business-infra',
  },
  {
    icon: 'lucide:party-popper',
    tag: 'Sob demanda',
    title: 'Internet para Eventos',
    text: 'Estrutura temporária para feiras, palestras e transmissões.',
    hash: '#infra-events',
  },
]

// Engenharia de rede
const infra = [
  {
    id: 'infra-mikrotik',
    icon: 'lucide:router',
    title: 'RB / MikroTik configurada',
    text: 'Um roteador profissional no comando da rede da empresa, configurado pela nossa equipe.',
    items: [
      'Divisão de banda por setor ou equipamento',
      'Firewall e regras de acesso',
      'Rede de visitantes separada da interna',
    ],
  },
  {
    id: 'infra-wifi',
    icon: 'lucide:radio-tower',
    title: 'Mesh e Access Points',
    text: 'Wi-Fi forte em todos os ambientes: escritório, galpão, loja ou fazenda.',
    items: [
      'Projeto de cobertura para o seu espaço',
      'Troca automática entre pontos de acesso',
      'Sinal estável para caixas, câmeras e equipe',
    ],
  },
  {
    id: 'infra-events',
    icon: 'lucide:party-popper',
    title: 'Internet para eventos',
    text: 'Estrutura temporária montada para o seu evento corporativo funcionar sem susto.',
    items: [
      'Feiras, palestras, shows e transmissões ao vivo',
      'Montagem e acompanhamento técnico',
      'Rede dimensionada para o público esperado',
    ],
  },
]

// Configurador
const services = [
  { id: 'fibra', label: 'Fibra Empresarial', icon: 'lucide:wifi' },
  { id: 'ponto', label: 'Ponto Eletrônico (Secullum RH)', icon: 'lucide:fingerprint' },
  { id: 'telefonia', label: 'Telefonia e Ramais', icon: 'lucide:phone-call' },
  { id: 'mikrotik', label: 'RB / MikroTik', icon: 'lucide:router' },
  { id: 'wifi', label: 'Wi-Fi Mesh / Access Points', icon: 'lucide:radio-tower' },
  { id: 'eventos', label: 'Internet para Evento', icon: 'lucide:party-popper' },
]

const teamSizes = [
  { value: 'small', label: 'Até 10 pessoas', plan: 'Empresa 440', speed: '440 Mega' },
  { value: 'medium', label: '11 a 30 pessoas', plan: 'Empresa 660', speed: '660 Mega' },
  { value: 'large', label: 'Mais de 30 pessoas', plan: 'Empresa 880', speed: '880 Mega' },
]

const cities = [
  'Cacoal – RO',
  'Ministro Andreazza – RO',
  'Boa Vista do Pacarana – RO',
  'Nova Esperança – RO',
  'Rondolândia – MT',
  'Zona rural / outra região',
]

const selectedServices = ref<string[]>(['fibra'])
const teamSize = ref('medium')
const city = ref(cities[0]!)
const company = ref('')

function toggleService(id: string) {
  const active = selectedServices.value.includes(id)
  // Sempre fica pelo menos um serviço marcado
  if (active && selectedServices.value.length > 1) {
    selectedServices.value = selectedServices.value.filter((item) => item !== id)
  } else if (!active) {
    selectedServices.value = [...selectedServices.value, id]
  }
}

const selectedTeam = computed(
  () => teamSizes.find((size) => size.value === teamSize.value) ?? teamSizes[1]!,
)

const selectedLabels = computed(() =>
  services.filter((service) => selectedServices.value.includes(service.id)).map((s) => s.label),
)

const proposalLink = computed(() => {
  const name = company.value.trim()
  const companyPart = name ? ` para a empresa ${name}` : ''
  const message = [
    `Olá! Vim pela página Para Empresas do site da Duxnet e gostaria de uma proposta${companyPart}.`,
    `• Cidade/região: ${city.value}`,
    `• Porte da equipe: ${selectedTeam.value.label}`,
    `• Plano base sugerido: ${selectedTeam.value.plan} (${selectedTeam.value.speed})`,
    `• Soluções desejadas: ${selectedLabels.value.join(', ')}`,
  ].join('\n')
  return whatsappLink(message)
})

// Mini-FAQ empresarial
const businessFaq: FaqItem[] = [
  {
    question: 'Como funciona o atendimento prioritário para empresas?',
    answer: [
      {
        type: 'text',
        text: 'Clientes dos planos empresariais têm preferência na fila do suporte técnico todos os dias da semana, inclusive domingos e feriados. Empresa não pode ficar parada.',
      },
    ],
  },
  {
    question: 'A Duxnet também faz a implantação e o suporte do Secullum RH?',
    answer: [
      {
        type: 'text',
        text: 'Sim. Nossa equipe instala o ponto eletrônico, integra as marcações ao Secullum RH e continua com você depois:',
      },
      {
        type: 'list',
        items: [
          'Instalação e configuração do equipamento',
          'Integração das marcações com o Secullum RH',
          'Consultoria e suporte sempre que surgir uma dúvida',
        ],
      },
    ],
  },
  {
    question: 'Vocês atendem empresas e fazendas na zona rural?',
    answer: [
      {
        type: 'text',
        text: 'Sim. Atendemos empresas, fazendas e operações rurais em Cacoal, Ministro Andreazza, Boa Vista do Pacarana, Nova Esperança, Rondolândia e região, com fibra ou internet via rádio conforme o local.',
      },
    ],
  },
  {
    question: 'Como funciona a instalação gratuita mediante análise?',
    answer: [
      {
        type: 'text',
        text: 'Nossa equipe técnica avalia o endereço e a estrutura necessária para levar a internet até a sua empresa e, depois disso, confirma a viabilidade e o prazo da instalação.',
      },
      {
        type: 'link',
        label: 'Pedir uma análise',
        icon: 'lucide:message-circle',
        href: whatsappLink('Olá! Gostaria de uma análise de viabilidade para a minha empresa.'),
      },
    ],
  },
]
</script>

<template>
  <main class="overflow-x-clip">
    <SectionProgressRail :sections="railSections" />

    <!-- Hero corporativa -->
    <section
      id="business-hero"
      class="relative isolate flex min-h-dvh items-center overflow-hidden bg-page px-5 pt-24 pb-16 sm:px-10 sm:pt-28"
    >
      <AnimatedWaveBackground :waves="heroWaves" />

      <!-- Sem o header nesta página: só o logo (volta para a home) e o tema -->
      <div
        class="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-4 sm:px-6 lg:px-10"
      >
        <RouterLink to="/" aria-label="Voltar para a página inicial">
          <SiteLogo class="h-9 lg:h-10" />
        </RouterLink>
        <ThemeToggle />
      </div>

      <div class="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div class="flex flex-col items-start gap-6">
          <span
            v-reveal
            class="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-wider text-red-600 uppercase"
          >
            <Icon icon="lucide:briefcase" class="size-4" />
            Duxnet para sua empresa
          </span>

          <h1
            v-reveal="90"
            class="text-4xl leading-[1.08] font-bold tracking-tight text-neutral-900 sm:text-6xl"
          >
            Conectividade e tecnologia sob medida
            <span class="text-red-600">para o seu negócio.</span>
          </h1>

          <p v-reveal="180" class="max-w-xl text-neutral-600 sm:text-lg">
            Internet fibra empresarial, ponto eletrônico integrado ao Secullum RH, telefonia com
            ramais e gestão de rede profissional, com a mesma equipe técnica em Rondônia e Mato
            Grosso.
          </p>

          <div v-reveal="270" class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              href="#business-builder"
              variant="red"
              class="justify-center px-6 py-3 font-medium"
            >
              Montar solução ideal
              <Icon icon="lucide:arrow-right" class="size-4" />
            </Button>
            <Button
              href="#business-plans"
              variant="light"
              class="justify-center px-6 py-3 font-medium"
            >
              <Icon icon="lucide:wifi" class="size-4" />
              Ver planos fibra
            </Button>
          </div>

          <ul
            v-reveal="360"
            class="mt-2 grid w-full max-w-lg grid-cols-3 gap-3 border-t border-neutral-200 pt-5"
          >
            <li v-for="item in heroHighlights" :key="item.value">
              <p class="text-sm font-bold text-red-600 sm:text-base">{{ item.value }}</p>
              <p class="text-xs text-neutral-500 sm:text-sm">{{ item.label }}</p>
            </li>
          </ul>
        </div>

        <!-- Painel "Ecossistema Duxnet B2B" (escuro nos dois temas) -->
        <div
          v-reveal="180"
          class="eco-panel relative overflow-hidden rounded-3xl border border-red-900/50 p-6 text-white shadow-2xl shadow-red-950/30 sm:p-7"
        >
          <div class="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
            <div class="flex items-center gap-3">
              <span class="icon-chip size-11 rounded-2xl">
                <Icon icon="lucide:building-2" class="size-5" />
              </span>
              <div>
                <p class="font-bold">Ecossistema Duxnet B2B</p>
                <p class="text-xs text-white/75">Tudo gerenciado por uma única equipe</p>
              </div>
            </div>
            <span
              class="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30"
            >
              <span class="size-2 rounded-full bg-emerald-400"></span>
              Online
            </span>
          </div>

          <div class="mt-4 grid gap-3 sm:grid-cols-2">
            <div
              v-for="item in ecosystem"
              :key="item.title"
              class="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm"
            >
              <Icon :icon="item.icon" class="mt-0.5 size-5 shrink-0 text-red-300" />
              <div>
                <p class="text-sm font-semibold">{{ item.title }}</p>
                <p class="text-xs text-white/75">{{ item.text }}</p>
              </div>
            </div>
          </div>

          <div class="mt-4 rounded-2xl border border-white/15 bg-black/40 p-3.5">
            <div class="flex items-center justify-between gap-3 text-xs text-white/80">
              <span>Estabilidade para operação contínua</span>
              <span class="font-semibold text-white">Caixa · Câmeras · Equipe</span>
            </div>
            <div class="mt-2 flex h-2 overflow-hidden rounded-full bg-white/15">
              <span class="w-1/2 bg-red-500"></span>
              <span class="w-[30%] bg-white/80"></span>
              <span class="w-1/5 bg-red-300/80"></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Panorama das 5 soluções integradas -->
    <section
      id="business-overview"
      class="relative isolate overflow-hidden border-t border-neutral-200 bg-page px-5 py-16 sm:px-10 sm:py-24"
    >
      <AnimatedWaveBackground :waves="overviewWaves" />

      <div class="mx-auto flex max-w-6xl flex-col gap-10">
        <div class="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span v-reveal class="text-sm font-semibold tracking-wider text-red-600 uppercase">
            Soluções integradas
          </span>
          <h2 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Um único parceiro para toda a <span class="text-red-600">infraestrutura</span>
          </h2>
          <p v-reveal="180" class="text-neutral-600 sm:text-lg">
            Clique em uma solução para ver os detalhes.
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <RouterLink
            v-for="(item, index) in overview"
            :key="item.title"
            v-reveal="index * 70"
            :to="{ hash: item.hash }"
            class="group flex flex-col gap-3 rounded-3xl border border-neutral-200 bg-surface p-5 shadow-sm transition hover:-translate-y-1 hover:border-red-500 hover:shadow-xl hover:shadow-red-900/10 motion-reduce:hover:translate-y-0"
          >
            <span class="icon-chip size-11 rounded-2xl">
              <Icon :icon="item.icon" class="size-5" />
            </span>
            <span
              class="w-fit rounded-full bg-red-600/10 px-2.5 py-0.5 text-xs font-semibold text-red-600"
            >
              {{ item.tag }}
            </span>
            <h3 class="font-bold text-neutral-900 transition-colors group-hover:text-red-600">
              {{ item.title }}
            </h3>
            <p class="text-sm text-neutral-600">{{ item.text }}</p>
            <span
              class="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-medium text-red-600"
            >
              Ver detalhes
              <Icon
                icon="lucide:arrow-right"
                class="size-4 transition-transform group-hover:translate-x-1"
              />
            </span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Faixas completas: ponto eletrônico, telefonia e planos fibra empresarial.
         O padding de baixo cancela a margem negativa que o componente usa na home. -->
    <div class="pb-16 sm:pb-24">
      <BusinessSolutions />
    </div>

    <!-- Engenharia de rede -->
    <section
      id="business-infra"
      class="relative isolate scroll-mt-4 overflow-hidden border-t border-neutral-200 bg-page px-5 py-16 sm:px-10 sm:py-24"
    >
      <AnimatedWaveBackground :waves="infraWaves" />

      <div class="mx-auto flex max-w-6xl flex-col gap-10">
        <div class="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span
            v-reveal
            class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
          >
            <Icon icon="lucide:network" class="size-4" />
            Engenharia de rede
          </span>
          <h2 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Muito além da internet: <span class="text-red-600">a rede inteira funcionando</span>
          </h2>
          <p v-reveal="180" class="text-neutral-600 sm:text-lg">
            Projetamos, instalamos e acompanhamos a rede da sua empresa, do roteador ao último ponto
            de Wi-Fi.
          </p>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          <article
            v-for="(item, index) in infra"
            :id="item.id"
            :key="item.id"
            v-reveal="index * 90"
            class="flex scroll-mt-24 flex-col gap-4 rounded-3xl border border-neutral-200 bg-surface p-6 shadow-sm sm:p-7"
          >
            <span class="icon-chip size-12 rounded-2xl">
              <Icon :icon="item.icon" class="size-6" />
            </span>
            <h3 class="text-xl font-bold text-neutral-900">{{ item.title }}</h3>
            <p class="text-neutral-600">{{ item.text }}</p>
            <ul class="flex flex-col gap-2 border-t border-neutral-200 pt-4">
              <li
                v-for="line in item.items"
                :key="line"
                class="flex items-start gap-2 text-sm text-neutral-700"
              >
                <Icon icon="lucide:check" class="mt-0.5 size-4 shrink-0 text-red-600" />
                {{ line }}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- Configurador: monte a solução da sua empresa -->
    <section
      id="business-builder"
      class="relative isolate scroll-mt-4 overflow-hidden border-t border-neutral-200 bg-page px-5 py-16 sm:px-10 sm:py-24"
    >
      <AnimatedWaveBackground :waves="builderWaves" />

      <div class="mx-auto flex max-w-6xl flex-col gap-10">
        <div class="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span v-reveal class="text-sm font-semibold tracking-wider text-red-600 uppercase">
            Proposta sob medida
          </span>
          <h2 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Monte a solução da <span class="text-red-600">sua empresa</span>
          </h2>
          <p v-reveal="180" class="text-neutral-600 sm:text-lg">
            Escolha os serviços e o porte da equipe: a mensagem para o WhatsApp da Duxnet sai
            pronta.
          </p>
        </div>

        <div class="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <!-- Escolhas -->
          <div
            v-reveal
            class="flex flex-col gap-8 rounded-3xl border border-neutral-200 bg-surface p-6 shadow-sm sm:p-8"
          >
            <fieldset class="flex flex-col gap-3">
              <legend class="mb-3 font-bold text-neutral-900">
                1. Quais soluções você procura?
              </legend>
              <div class="grid gap-2.5 sm:grid-cols-2">
                <button
                  v-for="service in services"
                  :key="service.id"
                  type="button"
                  :aria-pressed="selectedServices.includes(service.id)"
                  class="flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
                  :class="
                    selectedServices.includes(service.id)
                      ? 'border-red-600 bg-red-600/10 text-neutral-900'
                      : 'border-neutral-200 bg-page text-neutral-600 hover:border-red-400'
                  "
                  @click="toggleService(service.id)"
                >
                  <Icon :icon="service.icon" class="size-5 shrink-0 text-red-600" />
                  <span class="flex-1">{{ service.label }}</span>
                  <Icon
                    :icon="
                      selectedServices.includes(service.id) ? 'lucide:circle-check' : 'lucide:circle'
                    "
                    class="size-5 shrink-0"
                    :class="selectedServices.includes(service.id) ? 'text-red-600' : 'opacity-40'"
                  />
                </button>
              </div>
            </fieldset>

            <fieldset class="flex flex-col gap-3">
              <legend class="mb-3 font-bold text-neutral-900">
                2. Quantas pessoas usam a rede no dia a dia?
              </legend>
              <div class="grid gap-2.5 sm:grid-cols-3">
                <button
                  v-for="size in teamSizes"
                  :key="size.value"
                  type="button"
                  :aria-pressed="teamSize === size.value"
                  class="cursor-pointer rounded-2xl border px-3 py-3 text-center text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
                  :class="
                    teamSize === size.value
                      ? 'border-red-600 bg-red-600 text-white'
                      : 'border-neutral-200 bg-page text-neutral-600 hover:border-red-400'
                  "
                  @click="teamSize = size.value"
                >
                  {{ size.label }}
                </button>
              </div>
            </fieldset>

            <div class="grid gap-4 sm:grid-cols-2">
              <label class="flex flex-col gap-2 font-bold text-neutral-900">
                3. Cidade ou região
                <select
                  v-model="city"
                  class="rounded-2xl border border-neutral-200 bg-page px-4 py-3 text-sm font-normal text-neutral-900 outline-none focus:border-red-500"
                >
                  <option v-for="option in cities" :key="option" :value="option">
                    {{ option }}
                  </option>
                </select>
              </label>
              <label class="flex flex-col gap-2 font-bold text-neutral-900">
                Nome da empresa (opcional)
                <input
                  v-model="company"
                  type="text"
                  maxlength="80"
                  placeholder="Ex.: Mercado Central"
                  class="rounded-2xl border border-neutral-200 bg-page px-4 py-3 text-sm font-normal text-neutral-900 outline-none placeholder:text-neutral-500 focus:border-red-500"
                />
              </label>
            </div>
          </div>

          <!-- Resumo (vermelho nos dois temas) -->
          <div
            v-reveal="120"
            class="summary-panel flex flex-col gap-6 rounded-3xl p-6 text-white shadow-2xl shadow-red-950/30 sm:p-8"
          >
            <div>
              <span class="text-xs font-semibold tracking-wider text-white/80 uppercase">
                Resumo da solicitação
              </span>
              <h3 class="text-2xl font-bold">Proposta personalizada</h3>
            </div>

            <div class="rounded-2xl bg-black/20 p-4 ring-1 ring-white/15">
              <p class="text-xs text-white/80">Sugestão de velocidade base</p>
              <p class="text-lg font-bold">
                {{ selectedTeam.plan }} ({{ selectedTeam.speed }})
              </p>
              <p class="text-xs text-white/80">
                Pensado para equipes de {{ selectedTeam.label.toLowerCase() }}
              </p>
            </div>

            <div class="flex flex-col gap-2">
              <p class="text-xs font-semibold tracking-wider text-white/80 uppercase">
                Itens selecionados ({{ selectedLabels.length }})
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="label in selectedLabels"
                  :key="label"
                  class="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium ring-1 ring-white/25"
                >
                  <Icon icon="lucide:check" class="size-3.5" />
                  {{ label }}
                </span>
              </div>
            </div>

            <p class="flex items-center gap-2 text-sm text-white/90">
              <Icon icon="lucide:map-pin" class="size-4" />
              {{ city }}
              <template v-if="company.trim()"> · {{ company.trim() }}</template>
            </p>

            <Button
              :href="proposalLink"
              external
              variant="white"
              class="mt-auto w-full justify-center py-3.5 font-semibold"
            >
              <Icon icon="mdi:whatsapp" class="size-5" />
              Solicitar proposta no WhatsApp
            </Button>
            <p class="-mt-3 text-center text-xs text-white/75">(69) 3441-6060</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mini-FAQ empresarial -->
    <section
      id="business-faq"
      class="relative isolate scroll-mt-4 overflow-hidden border-t border-neutral-200 bg-page px-5 py-16 sm:px-10 sm:py-24"
    >
      <AnimatedWaveBackground :waves="faqWaves" />

      <div class="mx-auto flex max-w-4xl flex-col gap-10">
        <div class="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span v-reveal class="text-sm font-semibold tracking-wider text-red-600 uppercase">
            Dúvidas frequentes
          </span>
          <h2 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Perguntas comuns de <span class="text-red-600">empresas</span>
          </h2>
        </div>

        <FaqAccordion v-reveal="180" :items="businessFaq" />

        <p v-reveal class="text-center text-neutral-600">
          Não achou sua dúvida?
          <RouterLink
            to="/common-questions"
            class="font-semibold text-red-600 underline-offset-4 hover:underline"
          >
            Veja todas as perguntas frequentes
          </RouterLink>
        </p>
      </div>
    </section>
  </main>
</template>

<style scoped>
/* Painel escuro do hero, com brilhos vermelhos e uma grade de pontinhos */
.eco-panel {
  background:
    radial-gradient(rgb(255 255 255 / 0.12) 1.5px, transparent 1.5px) 0 0 / 16px 16px,
    radial-gradient(26rem 24rem at 85% 15%, rgb(239 40 40 / 0.45), transparent 68%),
    radial-gradient(24rem 22rem at 10% 90%, rgb(185 28 28 / 0.4), transparent 70%),
    #0c0c0f;
}

/* Resumo do configurador: o mesmo vermelho das faixas */
.summary-panel {
  background:
    radial-gradient(28rem 22rem at 95% 10%, rgb(255 90 90 / 0.35), transparent 65%),
    radial-gradient(24rem 20rem at 5% 95%, rgb(122 0 8 / 0.7), transparent 70%),
    linear-gradient(135deg, #e7000b, #b90812);
}
</style>
