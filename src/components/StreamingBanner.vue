<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import DuxnetAtom from '@/components/DuxnetAtom.vue'
import RedBackdrop from '@/components/RedBackdrop.vue'
import { vReveal } from '@/utils/reveal'
import { whatsappLink } from '@/utils/whatsapp'
</script>

<template>
  <!-- Acesso a ITTV ou Watch + HBO Max: faixa de ponta a ponta no fim das abas de internet, com a
       ilustração encostada na lateral. A margem negativa cancela o respiro do fim da seção, para a
       faixa encostar na próxima. -->
  <div
    class="streaming-band mt-16 -mb-16 grid border-t border-neutral-200 bg-surface sm:-mb-24 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-2"
  >
    <!-- Texto -->
    <div
      class="streaming-text flex flex-col items-start justify-center gap-6 px-5 py-16 sm:px-10 lg:py-20"
    >
      <span
        v-reveal
        class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
      >
        <Icon icon="lucide:tv" class="size-4" />
        Fibra + entretenimento
      </span>
      <h3
        v-reveal="90"
        class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-5xl"
      >
        Internet fibra + TV.
        <span class="text-red-600">No seu plano Duxnet.</span>
      </h3>
      <p v-reveal="180" class="max-w-lg text-neutral-600 sm:text-lg">
        Com o plano fibra da Duxnet, você tem acesso aos canais ao vivo com o
        <strong class="text-neutral-900">ITTV</strong> ou a filmes e séries com o
        <strong class="text-neutral-900">Watch + HBO Max</strong>.
      </p>
      <div v-reveal="270" class="flex flex-wrap gap-3">
        <Button
          :href="
            whatsappLink('Olá! Tenho interesse em internet fibra com ITTV ou Watch + HBO Max.')
          "
          external
          variant="red"
          class="px-6 py-3 font-medium"
        >
          Quero internet + TV
        </Button>
        <Button
          :href="
            whatsappLink(
              'Olá! Gostaria de saber mais sobre o ITTV e o Watch + HBO Max nos planos Duxnet.',
            )
          "
          external
          variant="light"
          class="px-6 py-3 font-medium"
        >
          Saber mais
        </Button>
      </div>
    </div>

    <!-- Ilustração: a logo como o núcleo de um átomo -->
    <div
      class="relative isolate flex items-center justify-center overflow-hidden px-5 py-10 sm:px-10"
    >
      <RedBackdrop :seed="17" dark />
      <DuxnetAtom class="w-full max-w-md lg:max-w-xl" />
    </div>
  </div>
</template>

<style scoped>
/* De ponta a ponta, saindo do limite de largura da seção (que corta a sobra da barra de rolagem) */
.streaming-band {
  width: 100vw;
  margin-inline: calc(50% - 50vw);
}

/* O texto começa alinhado com o conteúdo do resto da seção (72rem, centralizado) */
@media (min-width: 64rem) {
  .streaming-text {
    padding-left: max(2.5rem, calc(50vw - 36rem));
    padding-right: 3rem;
  }
}
</style>
