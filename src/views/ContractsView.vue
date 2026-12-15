<script lang="ts" setup>
import { Icon } from '@iconify/vue'

// Para publicar um contrato novo: adicione em "Atuais" e mova o anterior para "Antigos"
const groups = [
  {
    title: 'Atuais',
    contracts: [
      {
        name: 'Contrato de telecomunicações 2025',
        description: 'Prestação de serviços de telecomunicações',
        href: 'https://drive.google.com/file/d/1qCHUXy-jVLtqAQUdjnZILdMv9RFPHoc0/view?usp=sharing',
      },
      {
        name: 'Contrato de serviços de TI 2025',
        description: 'Prestação de serviços de TI',
        href: 'https://drive.google.com/file/d/1MmH-EgZunRBGdg1ifYJntKDs9DbQaRr4/view?usp=sharing',
      },
    ],
  },
  {
    title: 'Antigos',
    contracts: [
      {
        name: 'Contrato de telecomunicações 2021',
        description: 'Prestação de serviços de telecomunicações',
        href: 'https://drive.google.com/file/d/1Qp2TCq5S38jsJtVMptlRKB0wrurKO5Ht/view?usp=sharing',
      },
      {
        name: 'Contrato de telecomunicações 2020',
        description: 'Prestação de serviços de telecomunicações',
        href: 'https://drive.google.com/file/d/1m1-LXjEK4Q1jEXHvwm1fzChvFRk3PfR_/view?usp=sharing',
      },
    ],
  },
]
</script>

<template>
  <main class="min-h-[70vh] bg-[#f4f4f5] px-5 pt-28 pb-16 sm:px-10 sm:pt-36 sm:pb-24">
    <div class="mx-auto flex max-w-6xl flex-col gap-12">
      <!-- Título -->
      <div class="flex flex-col items-start gap-4">
        <span
          class="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-red-600 uppercase"
        >
          <Icon icon="lucide:file-text" class="size-4" />
          Documentos
        </span>
        <h1 class="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Nossos <span class="text-red-600">contratos.</span>
        </h1>
        <p class="text-lg text-neutral-600">Tudo público, para você ler antes de assinar.</p>
      </div>

      <section v-for="group in groups" :key="group.title" class="flex flex-col gap-5">
        <h2 class="text-xl font-bold text-neutral-900">{{ group.title }}</h2>
        <ul class="grid gap-4 md:grid-cols-2">
          <li v-for="contract in group.contracts" :key="contract.href">
            <a
              :href="contract.href"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex h-full items-center gap-4 rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-red-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-red-500/60 focus-visible:outline-none"
            >
              <span
                class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-red-500 to-red-700 text-xs font-bold tracking-wide text-white"
              >
                PDF
              </span>
              <span class="flex min-w-0 flex-col gap-1">
                <span class="font-bold text-neutral-900">{{ contract.name }}</span>
                <span class="text-sm text-neutral-600">{{ contract.description }}</span>
              </span>
              <Icon
                icon="lucide:external-link"
                class="ml-auto size-5 shrink-0 text-neutral-400 transition-colors group-hover:text-red-600"
              />
            </a>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>
