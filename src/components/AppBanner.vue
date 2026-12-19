<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import { vReveal } from '@/utils/reveal'
import { spreadWaves, wavePath } from '@/utils/waves'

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

// Fitas do fundo do painel (o desenho é sempre o mesmo)
const ribbons = spreadWaves(6, 900, 11).map(wavePath)
</script>

<template>
  <!-- Aplicativo Duxnet: seção própria, com o painel vermelho encostado na lateral da tela -->
  <section
    id="nosso-app"
    class="grid scroll-mt-16 border-t border-neutral-200 bg-surface md:grid-cols-[2fr_3fr] lg:min-h-[calc(100dvh-4rem)]"
  >
    <!-- Painel vermelho com o celular; em telas pequenas vem depois do texto -->
    <div
      class="relative isolate order-last flex items-center justify-center overflow-hidden app-panel px-6 py-16 md:order-none"
    >
      <!-- Fitas como as da hero, em vermelho -->
      <svg
        aria-hidden="true"
        class="absolute inset-0 -z-10 size-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="app-ribbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ef4444" stop-opacity="0.05" />
            <stop offset="50%" stop-color="#ef4444" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#7f1d1d" stop-opacity="0.15" />
          </linearGradient>
        </defs>
        <path v-for="ribbon in ribbons" :key="ribbon" :d="ribbon" fill="url(#app-ribbon)" />
      </svg>
      <!-- Quadradinhos como os do mapa da hero, sumindo em direção ao centro -->
      <div aria-hidden="true" class="app-squares absolute inset-0 -z-10"></div>
      <img
        src="/duxnet-app.png"
        alt="Tela inicial do aplicativo Duxnet, com faturas, atendimentos e contratos"
        width="225"
        height="450"
        loading="lazy"
        class="app-float h-auto w-52 lg:w-64"
      />
    </div>

    <div
      class="flex flex-col items-start justify-center gap-6 px-5 py-16 sm:px-10 lg:px-20 lg:py-20 2xl:px-28"
    >
      <span
        v-reveal
        class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
      >
        <Icon icon="lucide:smartphone" class="size-4" />
        Aplicativo Duxnet
      </span>
      <h2
        v-reveal="90"
        class="text-3xl font-bold tracking-tight text-balance text-neutral-900 sm:text-5xl"
      >
        Praticidade na <span class="text-red-600">palma da sua mão</span>
      </h2>
      <p v-reveal="180" class="max-w-xl text-neutral-600 sm:text-lg">
        Com o aplicativo Duxnet você pode pagar suas faturas da internet e Duxmóvel, assinar seu
        contrato digital, abrir atendimento, monitorar seu consumo, e muito mais.
      </p>

      <ul v-reveal="270" class="grid gap-x-8 gap-y-3 sm:grid-cols-2">
        <li
          v-for="feature in features"
          :key="feature.text"
          class="flex items-center gap-3 text-sm text-neutral-700"
        >
          <span class="icon-chip size-9 rounded-xl">
            <Icon :icon="feature.icon" class="size-5" />
          </span>
          {{ feature.text }}
        </li>
      </ul>

      <div v-reveal="360" class="flex flex-wrap gap-3">
        <Button
          v-for="store in stores"
          :key="store.name"
          :href="store.href"
          external
          variant="dark"
          class="px-5"
        >
          <Icon :icon="store.icon" class="size-6 shrink-0" />
          <span class="flex flex-col text-left leading-tight">
            <span class="text-xs text-[#d4d4d4]">{{ store.prefix }}</span>
            <span class="font-semibold">{{ store.name }}</span>
          </span>
        </Button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Preto com brilho vermelho: o mais forte fica atrás do celular, para ele se destacar do fundo */
.app-panel {
  background:
    radial-gradient(22rem 26rem at 50% 50%, rgb(239 40 40 / 0.75), transparent 75%),
    radial-gradient(30rem 24rem at 0% 0%, rgb(185 28 28 / 0.5), transparent 70%),
    radial-gradient(30rem 24rem at 100% 100%, rgb(185 28 28 / 0.55), transparent 70%), #09090b;
}

/* Cada ladrilho de 15px tem um quadradinho de 9px */
.app-squares {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='15'%3E%3Crect width='9' height='9' fill='white' fill-opacity='.14'/%3E%3C/svg%3E");
  mask-image:
    radial-gradient(24rem 20rem at 100% 0%, black, transparent 80%),
    radial-gradient(24rem 20rem at 0% 100%, black, transparent 80%);
}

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
