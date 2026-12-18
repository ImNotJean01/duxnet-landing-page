<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { useRouter } from 'vue-router'
import Button from '@/components/Button.vue'
import RedBackdrop from '@/components/RedBackdrop.vue'
import { whatsappLink } from '@/utils/whatsapp'
import { plansTab } from '@/utils/plansTab'
import { vReveal } from '@/utils/reveal'

// Formas de levar o Wi-Fi a todos os ambientes
const coverage = [
  {
    icon: 'lucide:wifi',
    title: 'Rede mesh',
    text: 'Vários pontos de Wi-Fi funcionando como uma rede só, sem precisar trocar de rede.',
  },
  {
    icon: 'lucide:radio-tower',
    title: 'Access Points (AP)',
    text: 'Instalação e configuração de APs para ampliar a cobertura onde você precisar.',
  },
  {
    icon: 'lucide:cable',
    title: 'Ponto secundário',
    text: 'Um ponto adicional de conexão para levar a internet a outro ambiente.',
  },
]

// Por que usar uma RB
const rbBenefits = [
  {
    icon: 'lucide:gauge',
    title: 'Controle da velocidade',
    text: 'Divida a internet entre setores e aparelhos e dê prioridade ao que é mais importante.',
  },
  {
    icon: 'lucide:shield-check',
    title: 'Mais segurança',
    text: 'Firewall próprio e redes separadas, como a dos clientes e a da empresa.',
  },
  {
    icon: 'lucide:activity',
    title: 'Estabilidade',
    text: 'Feita para ficar ligada o tempo todo e aguentar muitos aparelhos conectados.',
  },
  {
    icon: 'lucide:house-wifi',
    title: 'Atende todo ambiente',
    text: 'Residências, empresas e espaços de evento: consegue atender a todos ao mesmo tempo.',
  },
]

// Só ilustração: a RB dividindo a internet de uma empresa
const rbTraffic = [
  { icon: 'lucide:monitor', label: 'Caixa e sistema', share: 50 },
  { icon: 'lucide:cctv', label: 'Câmeras', share: 30 },
  { icon: 'lucide:users', label: 'Wi-Fi dos clientes', share: 20 },
]

// Destinos da ilustração da fibra (coordenadas no viewBox 0 0 400 340)
const fiberTargets = [
  { icon: 'lucide:building-2', label: 'Cidade', y: 45 },
  { icon: 'lucide:tractor', label: 'Campo', y: 125 },
  { icon: 'lucide:briefcase', label: 'Empresas', y: 205 },
  { icon: 'lucide:radio-tower', label: 'Via rádio', y: 295, radio: true },
]

const router = useRouter()

function showFiberPlans() {
  plansTab.value = 'urbana'
  router.push({ path: '/', hash: '#planos-cidade' })
}

function showRadioPlans() {
  plansTab.value = 'rural'
  router.push({ path: '/', hash: '#planos-via-radio' })
}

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
  <section id="nossa-internet" class="scroll-mt-16 border-t border-neutral-200 bg-page">
    <!-- Título -->
    <div
      class="mx-auto flex max-w-3xl flex-col items-center gap-4 px-5 py-16 text-center sm:px-10 sm:py-24"
    >
      <span
        v-reveal
        class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
      >
        <Icon icon="lucide:wifi" class="size-4" />
        Nossa internet
      </span>
      <h2 v-reveal="90" class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Muito além <span class="text-red-600">da conexão</span>
      </h2>
      <p v-reveal="180" class="text-lg text-neutral-600">
        Soluções de rede para a sua casa, a sua empresa e o seu evento: Wi-Fi forte em todo lugar,
        com equipamentos de qualidade e quem entende do assunto.
      </p>
    </div>

    <!-- Cobertura (mesh, AP e ponto secundário): faixa de ponta a ponta, com a ilustração
         encostada na lateral -->
    <div id="melhorar-wifi" class="scroll-mt-16 grid bg-surface lg:min-h-[34rem] lg:grid-cols-2">
      <div class="coverage-text flex flex-col items-start justify-center gap-8 px-5 py-16 sm:px-10">
        <h3
          v-reveal
          class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-4xl"
        >
          Wi-Fi forte <span class="text-red-600">em todos os ambientes</span>
        </h3>
        <ul class="flex flex-col gap-6">
          <li
            v-for="(item, index) in coverage"
            :key="item.title"
            v-reveal="(index + 1) * 90"
            class="flex max-w-lg gap-4"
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

      <!-- Ilustração: pontos da rede conectados entre si -->
      <div
        class="relative isolate flex items-center justify-center overflow-hidden px-5 py-14 sm:px-10"
      >
        <RedBackdrop :seed="3" />
        <svg viewBox="0 0 400 220" aria-hidden="true" class="w-full max-w-2xl">
          <line
            v-for="([a, b], index) in meshLinks"
            :key="index"
            :x1="meshNodes[a]!.x"
            :y1="meshNodes[a]!.y"
            :x2="meshNodes[b]!.x"
            :y2="meshNodes[b]!.y"
            class="mesh-link"
            stroke="white"
            stroke-opacity="0.7"
            stroke-width="2"
            stroke-dasharray="6 6"
          />
          <g v-for="(node, index) in meshNodes" :key="index">
            <circle
              :cx="node.x"
              :cy="node.y"
              :r="node.main ? 34 : 24"
              fill="white"
              stroke="white"
              stroke-opacity="0.35"
              :stroke-width="node.main ? 16 : 8"
            />
            <foreignObject
              :x="node.x - (node.main ? 14 : 10)"
              :y="node.y - (node.main ? 14 : 10)"
              :width="node.main ? 28 : 20"
              :height="node.main ? 28 : 20"
            >
              <Icon
                :icon="node.main ? 'lucide:router' : 'lucide:wifi'"
                class="size-full text-red-600"
              />
            </foreignObject>
          </g>
        </svg>
      </div>
    </div>

    <!-- RB / MikroTik: faixa com os lados invertidos em relação à de cima -->
    <div id="mikrotik" class="scroll-mt-16 grid bg-page lg:min-h-[34rem] lg:grid-cols-2">
      <div class="rb-text flex flex-col items-start justify-center gap-6 px-5 py-16 sm:px-10">
        <span
          v-reveal
          class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
        >
          <Icon icon="lucide:router" class="size-4" />
          RB / MikroTik
        </span>
        <h3
          v-reveal="90"
          class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-4xl"
        >
          Sua rede <span class="text-red-600">sob controle</span>
        </h3>
        <p v-reveal="180" class="max-w-xl text-neutral-600">
          RB é a RouterBOARD, a linha de roteadores profissionais da MikroTik. Ela organiza toda a
          rede em um só equipamento, ideal para empresas e lugares com muita gente conectada. A
          Duxnet instala e configura para você.
        </p>
        <ul class="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          <li
            v-for="(benefit, index) in rbBenefits"
            :key="benefit.title"
            v-reveal="(index % 2) * 90"
            class="flex gap-3"
          >
            <span class="icon-chip size-10 rounded-xl">
              <Icon :icon="benefit.icon" class="size-5" />
            </span>
            <div>
              <h4 class="font-bold text-neutral-900">{{ benefit.title }}</h4>
              <p class="text-sm text-neutral-600">{{ benefit.text }}</p>
            </div>
          </li>
        </ul>
        <Button
          v-reveal
          :href="whatsappLink('Olá! Gostaria de saber mais sobre RB / MikroTik para a minha rede.')"
          external
          variant="red"
          class="px-6 py-3 font-medium"
        >
          Quero uma RB
          <Icon icon="lucide:arrow-right" class="size-4" />
        </Button>
      </div>

      <!-- Ilustração: a RB dividindo a internet entre os setores -->
      <div
        aria-hidden="true"
        class="relative isolate flex items-center justify-center overflow-hidden px-5 py-14 sm:px-10 lg:order-first"
      >
        <RedBackdrop :seed="7" dark />
        <div v-reveal class="flex w-full max-w-sm flex-col items-center">
          <div class="w-full rounded-3xl bg-surface p-6 shadow-2xl shadow-black/50">
            <span class="text-lg font-bold text-neutral-900">Divisão da internet</span>
            <ul class="flex flex-col gap-5 pt-5">
              <li v-for="item in rbTraffic" :key="item.label" class="flex flex-col gap-2">
                <span class="flex items-center gap-2 text-sm text-neutral-700">
                  <Icon :icon="item.icon" class="size-4 text-red-600" />
                  {{ item.label }}
                  <span class="ml-auto font-bold text-neutral-900">{{ item.share }}%</span>
                </span>
                <span class="h-2 overflow-hidden rounded-full bg-neutral-200">
                  <span
                    class="block h-full rounded-full bg-linear-to-r from-[#f2323a] to-[#d20a14]"
                    :style="{ width: `${item.share}%` }"
                  ></span>
                </span>
              </li>
            </ul>
          </div>
          <span class="h-8 border-l-2 border-dashed border-white/70"></span>
          <!-- O equipamento, com as portas de rede e as luzes piscando -->
          <div
            class="flex w-full items-center gap-4 rounded-2xl border border-white/15 bg-[#262626] px-5 py-4 shadow-2xl shadow-black/60"
          >
            <span class="text-xl font-bold text-white">RB</span>
            <span class="ml-auto flex gap-2">
              <span v-for="port in 5" :key="port" class="flex flex-col items-center gap-1.5">
                <span
                  class="rb-light size-1.5 rounded-full bg-red-500"
                  :style="{ animationDelay: `${port * -0.37}s` }"
                ></span>
                <span class="h-6 w-7 rounded-sm border-2 border-[#737373] bg-black"></span>
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Eventos: faixa vermelha de ponta a ponta -->
    <div
      id="eventos"
      class="scroll-mt-16 relative isolate overflow-hidden px-5 py-16 text-white sm:px-10 sm:py-24"
    >
      <RedBackdrop :seed="8" />
      <Icon
        icon="lucide:party-popper"
        aria-hidden="true"
        class="pointer-events-none absolute -right-10 -bottom-16 -z-10 size-80 text-white/10"
      />
      <div
        class="mx-auto flex max-w-6xl flex-col items-start gap-8 md:flex-row md:items-center md:justify-between"
      >
        <div class="flex max-w-2xl flex-col items-start gap-5">
          <span v-reveal class="flex size-14 items-center justify-center rounded-2xl bg-white/20">
            <Icon icon="lucide:party-popper" class="size-7" />
          </span>
          <h3 v-reveal="90" class="text-3xl font-bold tracking-tight sm:text-5xl">
            Internet para eventos
          </h3>
          <p v-reveal="180" class="text-white sm:text-lg">
            Montamos a estrutura de internet e Wi-Fi do seu evento, para os convidados e para a sua
            operação ficarem sempre conectados.
          </p>
        </div>
        <Button
          v-reveal="270"
          :href="whatsappLink('Olá! Gostaria de um orçamento de internet para um evento.')"
          external
          variant="white"
          class="shrink-0 px-7 py-3.5 text-lg font-medium"
        >
          Orçar meu evento
          <Icon icon="lucide:arrow-right" class="size-5" />
        </Button>
      </div>
    </div>

    <!-- Fibra, com o rádio como opção a mais -->
    <div id="nossa-fibra" class="scroll-mt-16 grid bg-surface lg:min-h-[34rem] lg:grid-cols-2">
      <div class="coverage-text flex flex-col items-start justify-center gap-6 px-5 py-16 sm:px-10">
        <span
          v-reveal
          class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
        >
          <Icon icon="lucide:zap" class="size-4" />
          Nossa fibra
        </span>
        <h3
          v-reveal="90"
          class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-4xl"
        >
          Fibra em <span class="text-red-600">todas as regiões em que atuamos</span>
        </h3>
        <p v-reveal="180" class="max-w-lg text-neutral-600 sm:text-lg">
          Na cidade, no campo ou na sua empresa: onde a Duxnet está, tem internet fibra, com
          velocidade e estabilidade para o dia a dia.
        </p>
        <div
          v-reveal="270"
          class="flex max-w-lg gap-4 rounded-2xl border border-neutral-200 bg-page p-5"
        >
          <span class="icon-chip size-12 rounded-2xl">
            <Icon icon="lucide:radio-tower" class="size-6" />
          </span>
          <div>
            <h4 class="text-lg font-bold text-neutral-900">Prefere via rádio?</h4>
            <p class="text-neutral-600">
              Também oferecemos soluções de internet via rádio, com a mesma qualidade Duxnet.
            </p>
          </div>
        </div>
        <div v-reveal="360" class="flex flex-wrap gap-3">
          <Button variant="red" class="px-6 py-3 font-medium" @click="showFiberPlans">
            Ver planos de fibra
            <Icon icon="lucide:arrow-right" class="size-4" />
          </Button>
          <Button variant="light" class="px-6 py-3 font-medium" @click="showRadioPlans">
            <Icon icon="lucide:radio-tower" class="size-4" />
            Ver planos via rádio
          </Button>
        </div>
      </div>

      <!-- Ilustração: linhas cheias são a fibra; a tracejada é o rádio -->
      <div
        aria-hidden="true"
        class="relative isolate flex items-center justify-center overflow-hidden px-5 py-14 sm:px-10"
      >
        <RedBackdrop :seed="14" dark />
        <svg viewBox="0 0 400 340" class="w-full max-w-lg">
          <g v-for="target in fiberTargets" :key="target.label">
            <path
              :d="`M70 170 C 170 170, 150 ${target.y}, 250 ${target.y}`"
              fill="none"
              :stroke="target.radio ? 'white' : '#ef4444'"
              :stroke-opacity="target.radio ? 0.6 : 1"
              :stroke-width="target.radio ? 2 : 4"
              :stroke-dasharray="target.radio ? '3 8' : undefined"
              stroke-linecap="round"
            />
            <!-- Luz correndo por dentro da fibra -->
            <path
              v-if="!target.radio"
              :d="`M70 170 C 170 170, 150 ${target.y}, 250 ${target.y}`"
              pathLength="100"
              class="fiber-light"
              fill="none"
              stroke="white"
              stroke-width="3"
              stroke-linecap="round"
              stroke-dasharray="8 92"
              :style="{ animationDelay: `${target.y * -0.011}s` }"
            />
            <circle :cx="262" :cy="target.y" r="26" fill="white" />
            <foreignObject x="249" :y="target.y - 13" width="26" height="26">
              <Icon :icon="target.icon" class="size-full text-red-600" />
            </foreignObject>
            <text x="300" :y="target.y + 6" fill="white" font-size="18" font-weight="600">
              {{ target.label }}
            </text>
          </g>
          <circle
            cx="70"
            cy="170"
            r="42"
            fill="#e7000b"
            stroke="white"
            stroke-opacity="0.35"
            stroke-width="10"
          />
          <foreignObject x="49" y="149" width="42" height="42">
            <Icon icon="lucide:router" class="size-full text-white" />
          </foreignObject>
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* O texto começa alinhado com o conteúdo do resto da página (72rem, centralizado) */
@media (min-width: 64rem) {
  .coverage-text {
    padding-left: max(2.5rem, calc(50vw - 36rem));
  }

  .rb-text {
    padding-left: 4rem;
    padding-right: max(2.5rem, calc(50vw - 36rem));
  }
}

/* As linhas tracejadas "correm" entre os pontos, como dados passando pela rede */
.mesh-link {
  animation: mesh-flow 1.2s linear infinite;
}

@keyframes mesh-flow {
  to {
    stroke-dashoffset: -12;
  }
}

/* Luzes das portas da RB */
.rb-light {
  animation: rb-light 0.9s steps(2, jump-none) infinite alternate;
}

@keyframes rb-light {
  from {
    opacity: 1;
  }
  to {
    opacity: 0.25;
  }
}

/* A luz percorre a fibra do começo ao fim */
.fiber-light {
  animation: fiber-light 2.4s linear infinite;
}

@keyframes fiber-light {
  from {
    stroke-dashoffset: 8;
  }
  to {
    stroke-dashoffset: -92;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fiber-light,
  .rb-light,
  .mesh-link {
    animation: none;
  }
}
</style>
