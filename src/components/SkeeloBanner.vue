<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import RedBackdrop from '@/components/RedBackdrop.vue'
import { vReveal } from '@/utils/reveal'
import { whatsappLink } from '@/utils/whatsapp'

// Só ilustração: capas de livros inventadas na estante do celular, que tem as mesmas cores nos dois
// temas (por isso `zinc`, que não se inverte no modo escuro, e não `neutral`)
const covers = [
  { icon: 'lucide:rocket', class: 'bg-red-600 text-white' },
  { icon: 'lucide:feather', class: 'bg-zinc-200 text-zinc-900' },
  { icon: 'lucide:moon-star', class: 'bg-zinc-900 text-white' },
  { icon: 'lucide:sprout', class: 'bg-zinc-900 text-white' },
  { icon: 'lucide:compass', class: 'bg-red-600 text-white' },
  { icon: 'lucide:chef-hat', class: 'bg-zinc-200 text-zinc-900' },
]
</script>

<template>
  <!-- Skeelo, o aplicativo de livros dos planos fibra residenciais: como o StreamingBanner, só que
       com a ilustração do outro lado -->
  <div
    class="skeelo-band grid border-t border-neutral-200 bg-surface lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-2"
  >
    <!-- Texto -->
    <div
      class="skeelo-text flex flex-col items-start justify-center gap-6 px-5 py-16 sm:px-10 lg:order-last lg:py-20"
    >
      <span
        v-reveal
        class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
      >
        <Icon icon="lucide:book-open" class="size-4" />
        Fibra + leitura
      </span>
      <h3
        v-reveal="90"
        class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-5xl"
      >
        Seus livros no celular.
        <span class="text-red-600">Com o Skeelo.</span>
      </h3>
      <p v-reveal="180" class="max-w-lg text-neutral-600 sm:text-lg">
        Nos planos fibra residenciais da Duxnet, na cidade ou no campo, você também ganha acesso ao
        <strong class="text-neutral-900">Skeelo</strong>, um aplicativo de livros para ler onde e
        quando quiser.
      </p>
      <div v-reveal="270" class="flex flex-wrap gap-3">
        <Button
          :href="whatsappLink('Olá! Tenho interesse em um plano fibra com acesso ao Skeelo.')"
          external
          variant="red"
          class="px-6 py-3 font-medium"
        >
          Quero internet + livros
        </Button>
        <Button
          :href="whatsappLink('Olá! Gostaria de saber mais sobre o Skeelo nos planos Duxnet.')"
          external
          variant="light"
          class="px-6 py-3 font-medium"
        >
          Saber mais
        </Button>
      </div>
    </div>

    <!-- Ilustração: a estante de livros no celular -->
    <div
      class="relative isolate flex items-center justify-center overflow-hidden px-5 py-14 sm:px-10"
      aria-hidden="true"
    >
      <RedBackdrop :seed="23" />
      <div v-reveal="180" class="relative">
        <div
          class="relative z-10 w-60 rounded-[2.5rem] border-8 border-zinc-900 bg-white p-4 pb-6 shadow-2xl shadow-red-950/50 sm:w-72"
        >
          <span class="mx-auto mb-5 block h-1.5 w-16 rounded-full bg-zinc-900"></span>
          <div class="mb-4 flex items-center gap-2 font-bold text-zinc-900">
            <Icon icon="lucide:library" class="size-5 text-red-600" />
            Minha estante
          </div>
          <div class="grid grid-cols-3 gap-x-3 gap-y-4">
            <span
              v-for="cover in covers"
              :key="cover.icon"
              class="relative flex aspect-[2/3] flex-col items-center justify-center gap-2 overflow-hidden rounded-r-md rounded-l-xs shadow-md shadow-black/20"
              :class="cover.class"
            >
              <!-- Lombada -->
              <span class="absolute inset-y-0 left-0 w-1 bg-black/20"></span>
              <Icon :icon="cover.icon" class="size-6 sm:size-7" />
              <span class="h-0.5 w-1/2 rounded-full bg-current opacity-60"></span>
            </span>
          </div>
          <!-- Leitura em andamento -->
          <div class="mt-5 rounded-2xl bg-zinc-100 p-3">
            <div class="flex items-center gap-2 text-sm font-semibold text-zinc-900">
              <Icon icon="lucide:bookmark" class="size-4 text-red-600" />
              Continuar lendo
            </div>
            <span class="mt-3 block h-1.5 overflow-hidden rounded-full bg-zinc-300">
              <span class="block h-full w-3/5 rounded-full bg-red-600"></span>
            </span>
          </div>
        </div>

        <span
          class="floating absolute top-16 -left-10 z-20 flex size-16 -rotate-12 items-center justify-center rounded-2xl bg-white text-red-600 shadow-xl shadow-red-950/40 sm:-left-14 sm:size-20"
        >
          <Icon icon="lucide:book-open" class="size-8 sm:size-10" />
        </span>
        <span
          class="floating floating-late absolute -right-9 bottom-20 z-20 flex size-14 rotate-12 items-center justify-center rounded-2xl bg-zinc-900 text-white shadow-xl shadow-red-950/40 sm:-right-12 sm:size-16"
        >
          <Icon icon="lucide:book-heart" class="size-7 sm:size-8" />
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* De ponta a ponta, saindo do limite de largura da seção (que corta a sobra da barra de rolagem) */
.skeelo-band {
  width: 100vw;
  margin-inline: calc(50% - 50vw);
}

/* O texto termina alinhado com o conteúdo do resto da seção (72rem, centralizado) */
@media (min-width: 64rem) {
  .skeelo-text {
    padding-left: 4rem;
    padding-right: max(2.5rem, calc(50vw - 36rem));
  }
}

.floating {
  animation: floating 5s ease-in-out infinite alternate;
}

.floating-late {
  animation-delay: -2.5s;
}

@keyframes floating {
  from {
    translate: 0 -6px;
  }
  to {
    translate: 0 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating {
    animation: none;
  }
}
</style>
