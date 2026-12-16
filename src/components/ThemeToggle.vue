<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { isDark, toggleTheme } from '@/utils/theme'
</script>

<template>
  <button
    type="button"
    class="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-page text-neutral-700 transition-colors outline-none hover:border-red-500 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-red-500/60"
    :aria-label="isDark ? 'Usar modo claro' : 'Usar modo escuro'"
    :title="isDark ? 'Modo claro' : 'Modo escuro'"
    @click="toggleTheme"
  >
    <Icon :icon="isDark ? 'lucide:sun' : 'lucide:moon'" class="size-5" />
  </button>
</template>
