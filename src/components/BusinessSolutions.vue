<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import PlanCard, { type Plan } from '@/components/PlanCard.vue'
import { vReveal } from '@/utils/reveal'
import { whatsappLink } from '@/utils/whatsapp'

// Conteúdo da aba Empresas: ponto eletrônico, telefonia e planos, cada um na sua própria faixa,
// de ponta a ponta da tela e com a altura dela.

const pontoFeatures = [
  'Marcações enviadas direto para o Secullum RH',
  'Fim da digitação manual e dos erros de lançamento',
  'Relatórios de jornada, horas extras e banco de horas',
  'Instalação e configuração feitas pela nossa equipe',
  'Consultoria e suporte no Secullum RH sempre que precisar',
]

// Só ilustração: um dia de marcações de exemplo
const punches = [
  { icon: 'lucide:log-in', label: 'Entrada', time: '08:00' },
  { icon: 'lucide:utensils', label: 'Saída para almoço', time: '12:00' },
  { icon: 'lucide:undo-2', label: 'Volta do almoço', time: '13:00' },
  { icon: 'lucide:log-out', label: 'Saída', time: '18:00' },
]

const phoneFeatures = [
  { icon: 'lucide:phone', text: 'Linhas fixas e ramais para o seu negócio' },
  { icon: 'lucide:building-2', text: 'Internet e telefonia com a mesma empresa' },
  { icon: 'lucide:headset', text: 'Um só atendimento para resolver tudo' },
]

// Ramais em volta do telefone na ilustração (% da área)
const extensions = [
  { icon: 'lucide:headset', x: 50, y: 7 },
  { icon: 'lucide:store', x: 91, y: 36 },
  { icon: 'lucide:users', x: 76, y: 85 },
  { icon: 'lucide:briefcase', x: 24, y: 85 },
  { icon: 'lucide:building-2', x: 9, y: 36 },
]

// O que todos os planos empresariais têm
const businessFeatures = [
  'Internet fibra',
  'Roteador Wi-Fi 6',
  'Instalação gratuita mediante análise',
  'Suporte premium',
]

const businessPlans: Plan[] = [
  {
    name: 'Empresa 440',
    amount: '440',
    unit: 'Mega',
    price: '280,00',
    features: businessFeatures,
  },
  {
    name: 'Empresa 660',
    amount: '660',
    unit: 'Mega',
    price: '350,00',
    features: businessFeatures,
    featured: true,
  },
  {
    name: 'Empresa 880',
    amount: '880',
    unit: 'Mega',
    price: '420,00',
    features: businessFeatures,
  },
]
</script>

<template>
  <!-- A margem negativa cancela o respiro do fim da seção: a última faixa encosta na próxima seção -->
  <div class="-mb-16 sm:-mb-24">
    <!-- Ponto eletrônico integrado com o Secullum RH -->
    <div class="band bg-linear-to-br from-red-600 to-red-800 text-white">
      <Icon
        icon="lucide:fingerprint"
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-24 -left-24 size-[26rem] text-white/[0.07]"
      />
      <div
        class="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16"
      >
        <div class="flex flex-col items-start gap-6">
          <span
            v-reveal
            class="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium"
          >
            <Icon icon="lucide:badge-check" class="size-4" />
            Integrado com o Secullum RH
          </span>
          <h3 v-reveal="90" class="text-3xl font-bold tracking-tight sm:text-5xl">
            Sistema de ponto eletrônico integrado com o Secullum RH
          </h3>
          <div v-reveal="180" class="flex flex-col gap-3 text-red-50 sm:text-lg">
            <p>
              Seus funcionários registram o ponto e as marcações caem automaticamente no Secullum
              RH. Menos trabalho para o RH, menos erros e o controle de jornada da sua equipe sempre
              em dia.
            </p>
            <p>
              E você não fica sozinho com o sistema: oferecemos consultoria e suporte no Secullum RH
              para ajudar sempre que surgir uma dúvida ou necessidade.
            </p>
          </div>
          <ul v-reveal="270" class="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <li
              v-for="feature in pontoFeatures"
              :key="feature"
              class="flex items-start gap-2 text-sm"
            >
              <Icon icon="lucide:check" class="mt-0.5 size-4 shrink-0" />
              {{ feature }}
            </li>
          </ul>
          <Button
            v-reveal="360"
            :href="
              whatsappLink('Olá! Tenho interesse no ponto eletrônico integrado com o Secullum RH.')
            "
            external
            class="bg-white px-6 py-3 font-medium text-red-700 shadow-md hover:bg-red-50"
          >
            Quero o ponto integrado
            <Icon icon="lucide:arrow-right" class="size-4" />
          </Button>
        </div>

        <!-- Ilustração: as marcações do dia caindo no Secullum RH -->
        <div
          v-reveal="180"
          aria-hidden="true"
          class="mx-auto flex w-full max-w-sm flex-col items-center"
        >
          <div
            class="w-full rounded-3xl bg-white p-6 text-neutral-900 shadow-2xl shadow-red-950/40"
          >
            <div class="flex items-center gap-4 border-b border-neutral-200 pb-5">
              <span
                class="flex size-14 items-center justify-center rounded-2xl bg-red-600 text-white"
              >
                <Icon icon="lucide:fingerprint" class="size-8" />
              </span>
              <span class="text-lg font-bold">Ponto do dia</span>
            </div>
            <ul class="flex flex-col gap-4 pt-5">
              <li
                v-for="punch in punches"
                :key="punch.label"
                class="flex items-center gap-3 text-sm"
              >
                <Icon :icon="punch.icon" class="size-5 text-red-600" />
                {{ punch.label }}
                <span class="ml-auto text-base font-semibold tabular-nums">{{ punch.time }}</span>
              </li>
            </ul>
          </div>
          <span class="h-10 border-l-2 border-dashed border-white/60"></span>
          <span
            class="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 font-semibold ring-1 ring-white/30"
          >
            <Icon icon="lucide:refresh-cw" class="size-5" />
            Secullum RH
          </span>
        </div>
      </div>
    </div>

    <!-- Telefonia -->
    <div class="band bg-white">
      <div class="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div class="flex flex-col items-start gap-6">
          <span
            v-reveal
            class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
          >
            <Icon icon="lucide:phone-call" class="size-4" />
            Telefonia
          </span>
          <h3 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            A Duxnet também tem serviços de telefonia
          </h3>
          <p v-reveal="180" class="text-neutral-600 sm:text-lg">
            Internet e telefonia com a mesma empresa e o mesmo atendimento. Fale com a gente e monte
            a solução ideal para o seu negócio.
          </p>
          <ul v-reveal="270" class="flex flex-col gap-4">
            <li
              v-for="feature in phoneFeatures"
              :key="feature.text"
              class="flex items-center gap-3 text-neutral-800"
            >
              <span
                class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"
              >
                <Icon :icon="feature.icon" class="size-5" />
              </span>
              {{ feature.text }}
            </li>
          </ul>
          <Button
            v-reveal="360"
            :href="whatsappLink('Olá! Gostaria de conhecer os serviços de telefonia da Duxnet.')"
            external
            class="bg-red-600 px-6 py-3 font-medium text-white shadow-md shadow-red-600/25 hover:bg-red-700"
          >
            Conhecer a telefonia
            <Icon icon="lucide:arrow-right" class="size-4" />
          </Button>
        </div>

        <!-- Ilustração: o telefone da empresa ligado aos ramais -->
        <div
          v-reveal="180"
          aria-hidden="true"
          class="relative mx-auto aspect-square w-full max-w-md lg:order-first"
        >
          <span
            class="absolute inset-[7%] rounded-full border-2 border-dashed border-red-200"
          ></span>
          <span class="absolute inset-[20%] rounded-full bg-red-50"></span>
          <span
            class="absolute inset-[32%] flex items-center justify-center rounded-full bg-red-600 text-white shadow-2xl shadow-red-600/40"
          >
            <span class="ring-wave absolute inset-0 rounded-full border-2 border-red-500"></span>
            <Icon icon="lucide:phone-call" class="size-1/2" />
          </span>
          <span
            v-for="extension in extensions"
            :key="extension.icon"
            class="absolute flex size-14 -translate-1/2 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-red-600 shadow-lg shadow-neutral-900/10 sm:size-16"
            :style="{ left: `${extension.x}%`, top: `${extension.y}%` }"
          >
            <Icon :icon="extension.icon" class="size-6 sm:size-7" />
          </span>
        </div>
      </div>
    </div>

    <!-- Planos empresariais e atendimento -->
    <div class="band bg-[#ededee]">
      <div class="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div class="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span
            v-reveal
            class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
          >
            <Icon icon="lucide:briefcase" class="size-4" />
            Planos empresariais
          </span>
          <h3 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Internet fibra para a sua empresa
          </h3>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          <PlanCard
            v-for="(plan, index) in businessPlans"
            :key="plan.name"
            v-reveal="index * 90"
            :plan="plan"
          />
        </div>

        <div
          v-reveal
          class="flex flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 md:flex-row md:items-center"
        >
          <span
            class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600"
          >
            <Icon icon="lucide:headset" class="size-6" />
          </span>
          <div class="flex flex-col gap-1">
            <h4 class="text-xl font-bold text-neutral-900">
              Atendimento especializado para empresas
            </h4>
            <p class="text-neutral-600">
              Empresa não pode ficar parada: por isso, clientes empresariais têm preferência no
              nosso atendimento.
            </p>
          </div>
          <Button
            :href="
              whatsappLink(
                'Olá! Gostaria de falar com um atendente sobre soluções para a minha empresa.',
              )
            "
            external
            class="w-fit shrink-0 border border-neutral-300 bg-[#f4f4f5] px-6 py-3 font-medium text-neutral-800 hover:bg-[#e4e4e7] md:ml-auto"
          >
            <Icon icon="lucide:message-circle" class="size-4 text-red-600" />
            Falar com um atendente
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Faixa de ponta a ponta, saindo do limite de largura da seção. 100vw conta a barra de rolagem; a
   sobra é cortada pelo overflow-x-clip da seção. */
.band {
  position: relative;
  display: flex;
  align-items: center;
  width: 100vw;
  margin-inline: calc(50% - 50vw);
  padding: 4rem 1.25rem;
  overflow: hidden;
}

@media (min-width: 40rem) {
  .band {
    padding: 5rem 2.5rem;
  }
}

/* No computador, cada faixa ocupa a tela toda abaixo do header */
@media (min-width: 64rem) {
  .band {
    min-height: calc(100dvh - 4rem);
  }
}

/* O telefone "tocando" */
.ring-wave {
  animation: ring-wave 2s ease-out infinite;
}

@keyframes ring-wave {
  from {
    opacity: 0.7;
    scale: 1;
  }
  to {
    opacity: 0;
    scale: 1.6;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ring-wave {
    animation: none;
  }
}
</style>
