<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import WaveBackground from '@/components/WaveBackground.vue'
import { spreadWaves } from '@/utils/waves'
import Button from '@/components/Button.vue'
import { whatsappLink } from '@/utils/whatsapp'

const shortcuts = [
  { label: 'Planos', icon: 'lucide:wifi', to: { path: '/', hash: '#planos' } },
  {
    label: 'Perguntas frequentes',
    icon: 'lucide:circle-help',
    to: { path: '/perguntas-frequentes' },
  },
  { label: 'Contratos', icon: 'lucide:file-text', to: { path: '/documentos' } },
]

// Mesmo fundo de fitas da hero
const pageWaves = spreadWaves(7, 900, 9)
</script>

<template>
  <main
    class="relative isolate overflow-hidden flex min-h-[80vh] items-center bg-page px-5 pt-28 pb-16 sm:px-10 sm:pt-36 sm:pb-24"
  >
    <WaveBackground :waves="pageWaves" :height="900" />

    <div class="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
      <!-- "404" com o ícone de sem conexão no lugar do zero -->
      <div
        aria-hidden="true"
        class="flex items-center gap-3 text-8xl font-bold tracking-tight text-neutral-900 sm:gap-4 sm:text-9xl"
      >
        4
        <span
          class="flex size-24 items-center justify-center rounded-full bg-linear-to-br from-red-500 to-red-700 text-white shadow-xl shadow-red-950/25 sm:size-32"
        >
          <Icon icon="lucide:wifi-off" class="size-12 sm:size-16" />
        </span>
        4
      </div>

      <span class="text-sm font-semibold tracking-wider text-red-600 uppercase">Erro 404</span>
      <h1 class="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Página não <span class="text-red-600">encontrada.</span>
      </h1>
      <p class="text-lg text-neutral-600">
        O endereço pode estar errado ou a página pode ter mudado de lugar.
      </p>

      <div class="flex flex-wrap justify-center gap-3">
        <RouterLink
          to="/"
          class="btn btn-red inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition duration-200 hover:scale-105 active:scale-95 motion-reduce:hover:scale-100"
        >
          <Icon icon="lucide:house" class="size-4" />
          Voltar ao início
        </RouterLink>
        <Button
          :href="
            whatsappLink('Olá! Vim pelo site da Duxnet e não encontrei a página que procurava.')
          "
          external
          variant="light"
          class="px-6 py-3 font-medium"
        >
          <Icon icon="lucide:message-circle" class="size-4" />
          Fale conosco
        </Button>
      </div>

      <!-- Atalhos -->
      <nav
        aria-label="Páginas mais procuradas"
        class="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-neutral-600"
      >
        <RouterLink
          v-for="shortcut in shortcuts"
          :key="shortcut.label"
          :to="shortcut.to"
          class="inline-flex items-center gap-2 transition-colors hover:text-red-600"
        >
          <Icon :icon="shortcut.icon" class="size-4 text-red-600" />
          {{ shortcut.label }}
        </RouterLink>
      </nav>
    </div>
  </main>
</template>
