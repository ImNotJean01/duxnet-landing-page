<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import { vReveal } from '@/utils/reveal'
import { whatsappLink } from '@/utils/whatsapp'

// São opções: o cliente tem acesso a um ou a outro, não necessariamente aos dois
const options = [
  { icon: 'lucide:radio', name: 'ITTV', description: 'Canais ao vivo' },
  { icon: 'lucide:clapperboard', name: 'Watch + HBO Max', description: 'Filmes e séries' },
]
</script>

<template>
  <!-- Acesso a ITTV ou Watch + HBO Max: faixa de ponta a ponta no fim das abas de internet, com a
       "tela" encostada na lateral. A margem negativa cancela o respiro do fim da seção, para a
       faixa encostar na próxima. -->
  <div
    class="streaming-band mt-16 -mb-16 grid border-t border-red-100 bg-linear-to-br from-red-100/70 via-[#f7f2f2] to-[#f4f4f5] sm:-mb-24 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-2"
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
          class="bg-red-600 px-6 py-3 font-medium text-white shadow-lg shadow-red-600/25 hover:bg-red-700"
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
          class="border border-neutral-300 bg-[#f4f4f5] px-6 py-3 font-medium text-neutral-800 hover:bg-[#e4e4e7]"
        >
          Saber mais
        </Button>
      </div>
    </div>

    <!-- Ilustração: uma "tela" de streaming, com as duas opções embaixo -->
    <div
      aria-hidden="true"
      class="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950 sm:aspect-video lg:aspect-auto"
    >
      <!-- Brilho vermelho de fundo -->
      <div class="absolute -top-1/4 -left-1/4 size-3/4 rounded-full bg-red-600/40 blur-3xl"></div>
      <div
        class="absolute -right-1/4 -bottom-1/3 size-2/3 rounded-full bg-red-900/50 blur-3xl"
      ></div>

      <!-- Destaque em reprodução -->
      <div
        class="absolute inset-x-5 top-5 flex items-center gap-2 text-xs lg:inset-x-12 lg:top-12 lg:text-base font-medium text-white/70"
      >
        <span class="relative flex size-2">
          <span
            class="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none"
          ></span>
          <span class="relative inline-flex size-2 rounded-full bg-red-500"></span>
        </span>
        Ao vivo
      </div>

      <!-- Play centralizado no espaço acima das capas (no celular as capas somem, então fica acima das etiquetas) -->
      <div
        class="absolute inset-x-0 top-0 bottom-12 flex items-center justify-center sm:bottom-24 lg:bottom-56"
      >
        <span
          class="flex size-16 items-center lg:size-28 justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur"
        >
          <Icon icon="lucide:play" class="size-7 translate-x-0.5 lg:size-12" />
        </span>
      </div>

      <!-- Fileira de "capas", como num catálogo de streaming -->
      <div
        class="absolute inset-x-5 bottom-20 hidden gap-3 sm:flex lg:inset-x-12 lg:bottom-32 lg:gap-4"
      >
        <span
          v-for="n in 5"
          :key="n"
          class="h-14 flex-1 rounded-xl lg:h-36 bg-white/10 ring-1 ring-white/10"
        ></span>
      </div>

      <!-- As duas opções -->
      <div
        class="absolute inset-x-4 bottom-4 flex lg:inset-x-12 lg:bottom-12 flex-wrap items-center gap-2"
      >
        <span
          v-for="option in options"
          :key="option.name"
          class="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-neutral-900 shadow-md"
        >
          <Icon :icon="option.icon" class="size-4 text-red-600" />
          {{ option.name }}
          <span class="hidden font-normal text-neutral-500 sm:inline"
            >· {{ option.description }}</span
          >
        </span>
      </div>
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
