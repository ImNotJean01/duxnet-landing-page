<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import Tabs from '@/components/Tabs.vue'
import { faqCategories } from '@/data/faq'
import { whatsappLink } from '@/utils/whatsapp'
</script>

<template>
  <main class="min-h-[70vh] bg-[#f4f4f5] px-5 pt-28 pb-16 sm:px-10 sm:pt-36 sm:pb-24">
    <div class="mx-auto flex max-w-4xl flex-col gap-12">
      <!-- Título -->
      <div class="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <span class="text-sm font-semibold tracking-wider text-red-600 uppercase">
          Tire suas dúvidas
        </span>
        <h1 class="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Perguntas <span class="text-red-600">frequentes.</span>
        </h1>
        <p class="text-lg text-neutral-600">
          Escolha o setor e encontre a resposta para a sua dúvida.
        </p>
      </div>

      <!-- Uma aba por setor; perguntas e respostas ficam em src/data/faq.ts -->
      <Tabs :items="faqCategories">
        <template v-for="category in faqCategories" :key="category.value" #[category.value]>
          <FaqAccordion :items="category.items" />
        </template>
      </Tabs>

      <!-- Ainda com dúvida -->
      <div
        class="flex flex-col items-start gap-6 rounded-3xl bg-red-600 p-8 text-white shadow-xl shadow-red-900/15 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex flex-col gap-2">
          <h2 class="text-2xl font-bold tracking-tight">Não encontrou sua resposta?</h2>
          <p class="text-red-50">Fale com a nossa equipe pelo WhatsApp.</p>
        </div>
        <Button
          :href="whatsappLink('Olá! Vim pelo site da Duxnet e tenho uma dúvida.')"
          external
          class="shrink-0 bg-white px-6 py-3 font-medium text-red-700 shadow-md hover:bg-red-50"
        >
          <Icon icon="lucide:message-circle" class="size-4" />
          Falar com um atendente
        </Button>
      </div>
    </div>
  </main>
</template>
