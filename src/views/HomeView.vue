<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import { whatsappLink } from '@/utils/whatsapp'
import HeroSection from '@/components/HeroSection.vue'
import LocationsSection from '@/components/LocationsSection.vue'
import WhatWeOfferSection from '@/components/WhatWeOfferSection.vue'
import OurInternetSection from '@/components/OurInternetSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { onMounted, onUnmounted, ref, watch } from 'vue'

// Central do assinante (abre em outra aba)
const clientAreaUrl = 'https://ixc.duxnet.com.br/central_assinante_web/login'

const navLinks = [
  { label: 'Planos para você', href: '#what-we-offer' },
  { label: 'Para sua empresa', href: '#what-we-offer' },
  { label: 'Sobre nossa internet', href: '#our-internet' },
  { label: 'Onde atuamos', href: '#where-we-are' },
  { label: 'Sobre nós', href: '#about-us' },
]

// Fica true assim que a página rola um pouco, para dar cor ao header
const scrolled = ref(false)
// Menu do celular aberto/fechado
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 10
}

// Com o menu aberto (tela cheia), a página atrás não rola
watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})

// Fecha o menu do celular se a tela crescer até o tamanho do desktop
const desktop = window.matchMedia('(min-width: 1280px)')
function onBreakpoint(event: MediaQueryListEvent) {
  if (event.matches) menuOpen.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  desktop.addEventListener('change', onBreakpoint)
})

onUnmounted(() => {
  document.documentElement.style.overflow = ''
  window.removeEventListener('scroll', onScroll)
  desktop.removeEventListener('change', onBreakpoint)
})
</script>

<template>
  <main>
    <header
      class="fixed inset-x-0 top-0 z-50 border-b border-neutral-200/70 text-neutral-700 transition-colors duration-300"
      :class="
        menuOpen
          ? 'bg-[#f4f4f5]'
          : scrolled
            ? 'bg-[#f4f4f5]/95 shadow-sm backdrop-blur-md'
            : 'bg-transparent'
      "
    >
      <div class="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10 lg:py-4">
        <a href="#hero-section" class="shrink-0" @click="menuOpen = false">
          <img src="/duxnet.png" alt="Duxnet - Internet Ultra Rápida" class="h-9 w-auto lg:h-10" />
        </a>

        <!-- Desktop: links e botões na mesma linha -->
        <nav class="hidden gap-5 text-sm whitespace-nowrap xl:flex 2xl:gap-6 2xl:text-base">
          <a
            v-for="link in navLinks"
            :key="link.label"
            :href="link.href"
            class="transition-colors hover:text-red-600"
          >
            {{ link.label }}
          </a>
        </nav>

        <div class="hidden gap-3 text-sm whitespace-nowrap xl:flex 2xl:gap-4 2xl:text-base">
          <Button
            :href="clientAreaUrl"
            external
            class="border border-neutral-300 bg-[#f4f4f5] transition hover:bg-[#e4e4e7]"
            ><Icon icon="lucide:user" class="size-4" />Área do cliente</Button
          >
          <Button
            :href="whatsappLink('Olá! Vim pelo site da Duxnet e gostaria de falar com vocês.')"
            external
            class="bg-red-600 font-medium text-white shadow-md shadow-red-600/25 transition hover:bg-red-700"
            ><Icon icon="lucide:message-circle" class="size-4" />Fale conosco</Button
          >
        </div>

        <!-- Celular/tablet: botão que abre o menu -->
        <button
          type="button"
          class="flex size-10 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-[#f4f4f5] xl:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
          @click="menuOpen = !menuOpen"
        >
          <Icon :icon="menuOpen ? 'lucide:x' : 'lucide:menu'" class="size-5" />
        </button>
      </div>

      <!-- Menu do celular: ocupa a tela toda abaixo da barra do header (que tem 4rem) -->
      <div
        v-show="menuOpen"
        id="mobile-menu"
        class="flex h-[calc(100dvh-4rem)] flex-col gap-2 overflow-y-auto border-t bg-[#f4f4f5] border-neutral-200/70 px-4 pt-6 pb-8 sm:px-6 xl:hidden"
      >
        <a
          v-for="link in navLinks"
          :key="link.label"
          :href="link.href"
          class="flex items-center justify-between rounded-2xl px-3 py-4 text-xl font-semibold text-neutral-900 transition-colors hover:bg-[#e4e4e7] hover:text-red-600"
          @click="menuOpen = false"
        >
          {{ link.label }}
          <Icon icon="lucide:chevron-right" class="size-5 text-red-600" />
        </a>
        <div class="mt-auto flex flex-col gap-3 sm:flex-row">
          <Button
            :href="clientAreaUrl"
            external
            class="w-full justify-center border border-neutral-300 bg-[#f4f4f5] py-3 transition hover:bg-[#e4e4e7]"
            ><Icon icon="lucide:user" class="size-4" />Área do cliente</Button
          >
          <Button
            :href="whatsappLink('Olá! Vim pelo site da Duxnet e gostaria de falar com vocês.')"
            external
            class="w-full justify-center bg-red-600 py-3 font-medium text-white shadow-md shadow-red-600/25 transition hover:bg-red-700"
            ><Icon icon="lucide:message-circle" class="size-4" />Fale conosco</Button
          >
        </div>
      </div>
    </header>
    <HeroSection />

    <LocationsSection />

    <WhatWeOfferSection />

    <OurInternetSection />

    <AboutSection />
  </main>

  <SiteFooter :client-area-url="clientAreaUrl" />
</template>
