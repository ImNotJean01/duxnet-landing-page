<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'

const features = [
  { icon: 'lucide:receipt-text', text: 'Pague suas faturas' },
  { icon: 'lucide:file-pen-line', text: 'Assine seu contrato digital' },
  { icon: 'lucide:headset', text: 'Abra atendimentos' },
  { icon: 'lucide:chart-column', text: 'Monitore seu consumo' },
  { icon: 'lucide:card-sim', text: 'Pague seu chip Duxmóvel' },
  { icon: 'lucide:circle-plus', text: 'E muito mais' },
]

const stores = [
  {
    icon: 'logos:google-play-icon',
    prefix: 'Disponível na',
    name: 'Google Play',
    href: 'https://play.google.com/store/apps/details?id=br.com.clicknetfacil.clicknettelecom',
  },
  {
    icon: 'simple-icons:apple',
    prefix: 'Disponível na',
    name: 'App Store',
    href: 'https://apps.apple.com/br/app/duxnet/id1567397705',
  },
]
</script>

<template>
  <!-- Banner do aplicativo Duxnet: fica fora das abas, então aparece em todas elas -->
  <div
    class="grid items-center gap-8 rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-[2fr_3fr] lg:gap-14"
  >
    <!-- Painel vermelho com o celular; em telas pequenas vem depois do texto -->
    <div
      class="relative isolate order-last flex justify-center overflow-hidden rounded-3xl bg-linear-to-br from-red-500 to-red-700 px-6 py-10 md:order-none"
    >
      <!-- Círculos de fundo: claros no centro e somem aos poucos até a borda -->
      <div
        aria-hidden="true"
        class="absolute top-1/2 left-1/2 -z-10 size-[26rem] -translate-1/2 rounded-full bg-radial from-white/25 to-transparent to-70%"
      ></div>
      <div
        aria-hidden="true"
        class="absolute top-1/2 left-1/2 -z-10 size-[40rem] -translate-1/2 rounded-full bg-radial from-white/30 to-transparent to-70%"
      ></div>
      <img
        src="/duxnet-app.png"
        alt="Tela inicial do aplicativo Duxnet, com faturas, atendimentos e contratos"
        width="225"
        height="450"
        loading="lazy"
        class="app-float h-auto w-48 lg:w-52"
      />
    </div>

    <div class="flex flex-col items-start gap-6">
      <span
        class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
      >
        <Icon icon="lucide:smartphone" class="size-4" />
        Aplicativo Duxnet
      </span>
      <h3 class="text-3xl leading-tight font-bold tracking-tight text-neutral-900 sm:text-4xl">
        Praticidade na palma da sua mão
      </h3>
      <p class="max-w-xl text-neutral-600">
        Com o aplicativo Duxnet você pode pagar suas faturas da internet e Duxmóvel, assinar seu
        contrato digital, abrir atendimento, monitorar seu consumo, e muito mais.
      </p>

      <ul class="grid gap-x-8 gap-y-3 sm:grid-cols-2">
        <li
          v-for="feature in features"
          :key="feature.text"
          class="flex items-center gap-3 text-sm text-neutral-700"
        >
          <Icon :icon="feature.icon" class="size-5 shrink-0 text-red-600" />
          {{ feature.text }}
        </li>
      </ul>

      <div class="flex flex-wrap gap-3">
        <Button
          v-for="store in stores"
          :key="store.name"
          :href="store.href"
          external
          class="bg-neutral-900 px-5 text-white shadow-md hover:bg-neutral-800"
        >
          <Icon :icon="store.icon" class="size-6 shrink-0" />
          <span class="flex flex-col text-left leading-tight">
            <span class="text-xs text-neutral-300">{{ store.prefix }}</span>
            <span class="font-semibold">{{ store.name }}</span>
          </span>
        </Button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* O celular flutua suavemente para cima e para baixo */
.app-float {
  animation: app-float 1.6s ease-in-out infinite alternate;
  will-change: transform;
}

/* A rotação é imperceptível: evita que o navegador arredonde a posição para pixels inteiros,
   o que faria a imagem andar aos "pulinhos" */
@keyframes app-float {
  from {
    transform: translateY(12px) rotate(0.02deg);
  }
  to {
    transform: translateY(-12px) rotate(0.02deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-float {
    animation: none;
  }
}
</style>
