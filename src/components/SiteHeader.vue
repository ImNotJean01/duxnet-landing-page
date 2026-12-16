<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import Button from '@/components/Button.vue'
import { plansTab, type PlansTab } from '@/utils/plansTab'
import { whatsappLink } from '@/utils/whatsapp'
import { onMounted, onUnmounted, ref, watch } from 'vue'

defineProps<{
  clientAreaUrl: string
}>()

const plansSection = { path: '/', hash: '#what-we-offer' }

// Opções de "Planos para você": cada uma abre a seção dos planos na aba correspondente
const planOptions: { label: string; icon: string; tab: PlansTab }[] = [
  { label: 'Planos área urbana', icon: 'lucide:building', tab: 'urbana' },
  { label: 'Planos área rural', icon: 'lucide:tractor', tab: 'rural' },
  { label: 'Duxmóvel', icon: 'lucide:smartphone', tab: 'chip' },
]

// `tab` é a aba dos planos que o link abre
const navLinks: { label: string; to: { path: string; hash?: string }; tab?: PlansTab }[] = [
  { label: 'Para sua empresa', to: plansSection, tab: 'empresas' },
  { label: 'Sobre nossa internet', to: { path: '/', hash: '#our-internet' } },
  { label: 'Sobre nós', to: { path: '/', hash: '#about-us' } },
  { label: 'Perguntas frequentes', to: { path: '/common-questions' } },
]

// Fica true assim que a página rola um pouco, para dar cor ao header
const scrolled = ref(false)
// Menu do celular aberto/fechado
const menuOpen = ref(false)
// Opções de "Planos para você" abertas no menu do celular
const plansOpen = ref(false)

// Dropdown de "Planos para você" no desktop: abre ao passar o mouse; no toque e no teclado, com
// um clique
const dropdown = ref<HTMLElement | null>(null)
const dropdownButton = ref<HTMLButtonElement | null>(null)
const dropdownOpen = ref(false)
let closeTimer: ReturnType<typeof setTimeout> | undefined

function onDropdownEnter(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  clearTimeout(closeTimer)
  dropdownOpen.value = true
}

// Espera um instante, para não fechar se o mouse só escapar um pouco
function onDropdownLeave(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => (dropdownOpen.value = false), 150)
}

function onDropdownClick(event: MouseEvent) {
  // Com o mouse em cima já está aberto: clicar não deve fechar
  const withMouse = (event as PointerEvent).pointerType === 'mouse'
  dropdownOpen.value = withMouse || !dropdownOpen.value
}

function onDropdownFocusOut(event: FocusEvent) {
  // Sem destino (clique numa área vazia ou troca de janela), quem fecha é o mouse ou o toque fora
  const target = event.relatedTarget as Node | null
  if (target && !dropdown.value?.contains(target)) dropdownOpen.value = false
}

function closeDropdownWithEscape() {
  if (!dropdownOpen.value) return
  dropdownOpen.value = false
  dropdownButton.value?.focus()
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!dropdown.value?.contains(event.target as Node)) dropdownOpen.value = false
}

function openPlansTab(tab?: PlansTab) {
  if (tab) plansTab.value = tab
}

function onScroll() {
  scrolled.value = window.scrollY > 10
}

// Com o menu aberto (tela cheia), a página atrás não rola
watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (!open) plansOpen.value = false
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
  document.addEventListener('pointerdown', onDocumentPointerDown)
})

onUnmounted(() => {
  document.documentElement.style.overflow = ''
  window.removeEventListener('scroll', onScroll)
  desktop.removeEventListener('change', onBreakpoint)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  clearTimeout(closeTimer)
})
</script>

<template>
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
      <RouterLink to="/#hero-section" class="shrink-0" @click="menuOpen = false">
        <img src="/duxnet.png" alt="Duxnet - Internet Ultra Rápida" class="h-9 w-auto lg:h-10" />
      </RouterLink>

      <!-- Desktop: links e botões na mesma linha -->
      <nav class="hidden gap-5 text-sm whitespace-nowrap xl:flex 2xl:gap-6 2xl:text-base">
        <div
          ref="dropdown"
          class="relative"
          @pointerenter="onDropdownEnter"
          @pointerleave="onDropdownLeave"
          @focusout="onDropdownFocusOut"
          @keydown.esc="closeDropdownWithEscape"
        >
          <button
            ref="dropdownButton"
            type="button"
            class="inline-flex cursor-pointer items-center gap-1 rounded-sm transition-colors outline-none hover:text-red-600 focus-visible:ring-2 focus-visible:ring-red-500/60"
            :class="{ 'text-red-600': dropdownOpen }"
            :aria-expanded="dropdownOpen"
            aria-controls="plans-dropdown"
            @click="onDropdownClick"
          >
            Planos para você
            <Icon
              icon="lucide:chevron-down"
              class="size-4 transition-transform duration-200 motion-reduce:transition-none"
              :class="{ 'rotate-180': dropdownOpen }"
            />
          </button>

          <!-- O espaço acima do painel (pt-3) faz parte dele: o mouse passa do link às opções sem fechar -->
          <Transition name="plans-dropdown">
            <div v-show="dropdownOpen" id="plans-dropdown" class="absolute top-full -left-4 pt-3">
              <div
                class="flex min-w-56 flex-col rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-xl shadow-neutral-900/10"
              >
                <RouterLink
                  v-for="option in planOptions"
                  :key="option.tab"
                  :to="plansSection"
                  class="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors outline-none hover:bg-red-50 hover:text-red-600 focus-visible:bg-red-50 focus-visible:text-red-600"
                  @click="(openPlansTab(option.tab), (dropdownOpen = false))"
                >
                  <Icon :icon="option.icon" class="size-4 text-red-600" />
                  {{ option.label }}
                </RouterLink>
              </div>
            </div>
          </Transition>
        </div>

        <RouterLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="transition-colors hover:text-red-600"
          @click="openPlansTab(link.tab)"
        >
          {{ link.label }}
        </RouterLink>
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
      <button
        type="button"
        class="flex cursor-pointer items-center justify-between rounded-2xl px-3 py-4 text-xl font-semibold text-neutral-900 transition-colors hover:bg-[#e4e4e7] hover:text-red-600"
        :aria-expanded="plansOpen"
        aria-controls="mobile-plans"
        @click="plansOpen = !plansOpen"
      >
        Planos para você
        <Icon
          icon="lucide:chevron-down"
          class="size-5 text-red-600 transition-transform duration-200 motion-reduce:transition-none"
          :class="{ 'rotate-180': plansOpen }"
        />
      </button>
      <div v-show="plansOpen" id="mobile-plans" class="flex flex-col gap-1 pl-3">
        <RouterLink
          v-for="option in planOptions"
          :key="option.tab"
          :to="plansSection"
          class="flex items-center gap-3 rounded-2xl px-3 py-3 text-lg font-medium text-neutral-700 transition-colors hover:bg-[#e4e4e7] hover:text-red-600"
          @click="(openPlansTab(option.tab), (menuOpen = false))"
        >
          <Icon :icon="option.icon" class="size-5 text-red-600" />
          {{ option.label }}
        </RouterLink>
      </div>
      <RouterLink
        v-for="link in navLinks"
        :key="link.label"
        :to="link.to"
        class="flex items-center justify-between rounded-2xl px-3 py-4 text-xl font-semibold text-neutral-900 transition-colors hover:bg-[#e4e4e7] hover:text-red-600"
        @click="(openPlansTab(link.tab), (menuOpen = false))"
      >
        {{ link.label }}
        <Icon icon="lucide:chevron-right" class="size-5 text-red-600" />
      </RouterLink>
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
</template>

<style scoped>
/* O dropdown de planos aparece descendo de leve */
.plans-dropdown-enter-active,
.plans-dropdown-leave-active {
  transition:
    opacity 0.16s ease-out,
    translate 0.16s ease-out;
}

.plans-dropdown-enter-from,
.plans-dropdown-leave-to {
  opacity: 0;
  translate: 0 -6px;
}

@media (prefers-reduced-motion: reduce) {
  .plans-dropdown-enter-active,
  .plans-dropdown-leave-active {
    transition: none;
  }
}
</style>
