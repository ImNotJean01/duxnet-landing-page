<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { computed, onUnmounted, ref } from 'vue'
import Button from '@/components/Button.vue'
import PlanBackdrop from '@/components/PlanBackdrop.vue'
import RedBackdrop from '@/components/RedBackdrop.vue'
import { whatsappLink } from '@/utils/whatsapp'

export interface Plan {
  name: string
  /** Número em destaque: velocidade (300, 1) ou franquia (20) */
  amount: string
  /** Unidade do número: Mega, Giga, GB */
  unit: string
  price: string
  features: string[]
  featured?: boolean
}

const props = withDefaults(defineProps<{ plan: Plan; cta?: string }>(), {
  cta: 'Quero esse plano',
})

// A conversa no WhatsApp já começa dizendo qual plano a pessoa escolheu
const link = computed(() =>
  whatsappLink(
    `Olá! Tenho interesse no plano ${props.plan.name} (${props.plan.amount} ${props.plan.unit}).`,
  ),
)

// Ao passar o mouse, o plano "carrega": a barrinha enche enquanto o número conta de 1 até o valor
const LOAD_TIME = 1100
/** De 0 a 1; em repouso fica em 1 (barra cheia e número final) */
const loaded = ref(1)
const countedAmount = computed(() => {
  const total = Number(props.plan.amount)
  return Math.round(1 + (total - 1) * loaded.value)
})
let frame = 0

function startLoading(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  cancelAnimationFrame(frame)
  const start = performance.now()
  loaded.value = 0
  const step = (now: number) => {
    const time = Math.min(Math.max(now - start, 0) / LOAD_TIME, 1)
    // Arranca rápido e desacelera no fim
    loaded.value = 1 - (1 - time) ** 3
    if (time < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}

function finishLoading() {
  cancelAnimationFrame(frame)
  loaded.value = 1
}

onUnmounted(() => cancelAnimationFrame(frame))
</script>

<template>
  <!-- O plano em destaque é o card inteiro em vermelho; os outros são claros, com o mesmo desenho
       de fundo em cinza -->
  <div
    @pointerenter="startLoading"
    @pointerleave="finishLoading"
    class="relative isolate flex flex-col gap-4 rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
    :class="
      plan.featured
        ? 'border-red-600 text-white shadow-2xl shadow-red-950/25'
        : 'border-neutral-300 bg-surface text-neutral-900 shadow-xl shadow-black/8 hover:border-red-500 hover:shadow-xl hover:shadow-red-900/10'
    "
  >
    <!-- Barrinha de carregamento na borda de cima, cortada pelos cantos arredondados do card -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -inset-px overflow-hidden rounded-[inherit]"
    >
      <div class="h-2" :class="plan.featured ? 'bg-white/25' : 'bg-neutral-200'">
        <div
          class="h-full origin-left"
          :class="plan.featured ? 'bg-[#7a0008]' : 'bg-linear-to-r from-[#f2323a] to-[#d20a14]'"
          :style="{ transform: `scaleX(${loaded})` }"
        ></div>
      </div>
    </div>

    <template v-if="plan.featured">
      <!-- O corte fica aqui, e não no card, para o selo poder passar da borda -->
      <div class="absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
        <RedBackdrop />
      </div>
      <span
        class="absolute -top-3.5 left-7 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-red-700 shadow-lg shadow-red-900/25"
      >
        <Icon icon="lucide:star" class="size-3.5" />
        Recomendado
      </span>
    </template>
    <PlanBackdrop v-else />

    <span class="font-semibold" :class="plan.featured ? 'text-white' : 'text-red-600'">
      {{ plan.name }}
    </span>
    <span class="flex items-baseline gap-1">
      <!-- O valor final continua ali, invisível, durante a contagem: guarda o espaço e é o que os
           leitores de tela leem -->
      <span class="relative text-6xl font-bold tracking-tight">
        <span :class="{ 'opacity-0': loaded < 1 }">{{ plan.amount }}</span>
        <span v-if="loaded < 1" aria-hidden="true" class="absolute right-0 bottom-0 tabular-nums">{{
          countedAmount
        }}</span>
      </span>
      <span class="text-xl font-semibold">{{ plan.unit }}</span>
    </span>
    <span :class="plan.featured ? 'text-white' : 'text-neutral-600'">
      R$
      <span class="text-3xl font-bold" :class="plan.featured ? 'text-white' : 'text-red-600'">{{
        plan.price
      }}</span>/mês
    </span>

    <ul
      class="flex flex-col gap-3 border-t pt-5"
      :class="plan.featured ? 'border-white/25' : 'border-neutral-200'"
    >
      <li v-for="feature in plan.features" :key="feature" class="flex items-start gap-2.5 text-sm">
        <span
          class="flex size-5 shrink-0 items-center justify-center rounded-full"
          :class="plan.featured ? 'bg-white text-red-600' : 'bg-red-600 text-white'"
        >
          <Icon icon="lucide:check" class="size-3" />
        </span>
        {{ feature }}
      </li>
    </ul>

    <Button
      :href="link"
      external
      :variant="plan.featured ? 'white' : 'red'"
      class="mt-auto w-full justify-center py-3 font-medium"
    >
      {{ cta }}
    </Button>
  </div>
</template>
