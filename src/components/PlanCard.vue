<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { computed } from 'vue'
import Button from '@/components/Button.vue'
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
</script>

<template>
  <div
    class="relative flex flex-col gap-4 rounded-3xl border bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0"
    :class="
      plan.featured
        ? 'border-red-500 shadow-lg shadow-red-900/10 ring-1 ring-red-500'
        : 'border-neutral-200 shadow-sm'
    "
  >
    <span
      v-if="plan.featured"
      class="absolute -top-3 left-7 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-md shadow-red-600/25"
    >
      Mais escolhido
    </span>

    <span class="text-sm font-medium text-neutral-500">{{ plan.name }}</span>
    <span class="flex items-baseline gap-1 text-neutral-900">
      <span class="text-5xl font-bold tracking-tight">{{ plan.amount }}</span>
      <span class="text-xl font-semibold">{{ plan.unit }}</span>
    </span>
    <span class="text-neutral-600">
      R$ <span class="text-2xl font-semibold text-neutral-900">{{ plan.price }}</span>/mês
    </span>

    <ul class="flex flex-col gap-2 border-t border-neutral-200 pt-5">
      <li
        v-for="feature in plan.features"
        :key="feature"
        class="flex items-center gap-2 text-sm text-neutral-700"
      >
        <Icon icon="lucide:check" class="size-4 shrink-0 text-red-600" />
        {{ feature }}
      </li>
    </ul>

    <Button
      :href="link"
      external
      class="mt-auto w-full justify-center py-3 font-medium"
      :class="
        plan.featured
          ? 'bg-red-600 text-white shadow-md shadow-red-600/25 hover:bg-red-700'
          : 'border border-neutral-300 bg-[#f4f4f5] text-neutral-800 hover:bg-[#e4e4e7]'
      "
    >
      {{ cta }}
    </Button>
  </div>
</template>
