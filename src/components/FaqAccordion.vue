<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import {
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from 'reka-ui'
import Button from '@/components/Button.vue'
import type { FaqItem } from '@/data/faq'

defineProps<{
  items: FaqItem[]
}>()
</script>

<template>
  <!-- Uma pergunta aberta por vez; clicar de novo fecha -->
  <AccordionRoot type="single" collapsible class="flex flex-col gap-3">
    <AccordionItem
      v-for="item in items"
      :key="item.question"
      :value="item.question"
      class="rounded-3xl border border-neutral-200 bg-white shadow-sm transition-colors hover:border-red-300 data-[state=open]:border-red-300"
    >
      <AccordionHeader as="h2">
        <AccordionTrigger
          class="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-3xl px-5 py-5 text-left font-semibold text-neutral-900 outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 sm:px-7"
        >
          {{ item.question }}
          <span
            class="flex size-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 transition-colors group-data-[state=open]:bg-red-600 group-data-[state=open]:text-white"
          >
            <Icon
              icon="lucide:chevron-down"
              class="size-5 transition-transform duration-300 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            />
          </span>
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionContent class="faq-content overflow-hidden">
        <div class="flex flex-col items-start gap-4 px-5 pb-6 text-neutral-600 sm:px-7">
          <template v-for="(block, index) in item.answer" :key="index">
            <p v-if="block.type === 'text'">{{ block.text }}</p>

            <ul v-else-if="block.type === 'list'" class="flex flex-col gap-2">
              <li v-for="line in block.items" :key="line" class="flex items-start gap-2">
                <Icon icon="lucide:check" class="mt-1 size-4 shrink-0 text-red-600" />
                {{ line }}
              </li>
            </ul>

            <ol v-else-if="block.type === 'steps'" class="flex flex-col gap-3">
              <li v-for="(line, step) in block.items" :key="line" class="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  class="flex size-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-red-600"
                  >{{ step + 1 }}</span
                >
                {{ line }}
              </li>
            </ol>

            <Button
              v-else-if="block.type === 'link'"
              :href="block.href"
              external
              class="bg-red-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-red-600/25 hover:bg-red-700"
            >
              <Icon :icon="block.icon" class="size-4" />
              {{ block.label }}
            </Button>

            <figure v-else class="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <img
                :src="block.src"
                :alt="block.alt"
                width="695"
                height="616"
                loading="lazy"
                class="h-auto w-full max-w-72 shrink-0 rounded-2xl border border-neutral-200"
              />
              <figcaption>{{ block.text }}</figcaption>
            </figure>
          </template>
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>

<style scoped>
.faq-content[data-state='open'] {
  animation: faq-open 0.25s ease-out;
}

.faq-content[data-state='closed'] {
  animation: faq-close 0.2s ease-out;
}

@keyframes faq-open {
  from {
    height: 0;
  }
  to {
    height: var(--reka-accordion-content-height);
  }
}

@keyframes faq-close {
  from {
    height: var(--reka-accordion-content-height);
  }
  to {
    height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq-content[data-state] {
    animation: none;
  }
}
</style>
