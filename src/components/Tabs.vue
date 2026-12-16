<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { TabsContent, TabsIndicator, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'

export interface TabItem {
  value: string
  label: string
  /** Nome mais curto usado no celular, para as abas caberem na largura */
  shortLabel?: string
  icon?: string
  disabled?: boolean
}

const props = defineProps<{
  items: TabItem[]
}>()

// Aba ativa; use v-model para controlar de fora. Começa na primeira aba.
const active = defineModel<string>()
if (active.value === undefined) active.value = props.items[0]?.value
</script>

<template>
  <!--
    Uso:
      <Tabs v-model="aba" :items="[{ value: 'casa', label: 'Para você', icon: 'lucide:house' }]">
        <template #casa>conteúdo da aba</template>
      </Tabs>
    Cada aba mostra o slot com o mesmo nome do seu `value`.
  -->
  <TabsRoot v-model="active" class="flex flex-col gap-6">
    <TabsList
      class="relative inline-flex w-fit max-w-full items-center gap-0.5 self-center no-scrollbar overflow-x-auto rounded-full border border-neutral-200 bg-page/85 p-1 shadow-sm backdrop-blur-md"
    >
      <!-- Pílula vermelha que desliza até a aba ativa -->
      <TabsIndicator
        class="absolute inset-y-1 left-0 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position) rounded-full bg-linear-to-br from-[#f2323a] to-[#d20a14] shadow-md shadow-red-950/25 transition-[width,translate] duration-300 ease-out motion-reduce:transition-none"
      />

      <TabsTrigger
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        :disabled="item.disabled"
        class="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full px-2 py-1.5 text-xs font-medium sm:px-4 sm:py-2 sm:text-sm whitespace-nowrap text-neutral-600 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-red-500/60 disabled:cursor-not-allowed disabled:opacity-40 data-[state=active]:text-white"
      >
        <Icon v-if="item.icon" :icon="item.icon" class="hidden size-4 sm:block" />
        <template v-if="item.shortLabel">
          <span class="sm:hidden">{{ item.shortLabel }}</span>
          <span class="hidden sm:inline">{{ item.label }}</span>
        </template>
        <template v-else>{{ item.label }}</template>
      </TabsTrigger>
    </TabsList>

    <TabsContent
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      class="tabs-content outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 focus-visible:ring-offset-4 ring-offset-page"
    >
      <slot :name="item.value" />
    </TabsContent>
  </TabsRoot>
</template>

<style scoped>
/* O conteúdo da aba aparece com um leve fade subindo */
.tabs-content[data-state='active'] {
  animation: tab-in 0.3s ease-out;
}

@keyframes tab-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tabs-content[data-state='active'] {
    animation: none;
  }
}
</style>
