<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

// Barra lateral minimalista: um trilho fino na direita com uma bolinha vermelha que acompanha a
// rolagem. O nome do setor atual aparece em texto puro na frente da bolinha, com fade suave, e some
// sozinho depois de alguns segundos parado.
export interface RailSection {
  /** id do elemento da seção na página */
  id: string
  /** Nome mostrado na frente da bolinha */
  label: string
  /** Seção com fundo vermelho/escuro: o texto fica branco */
  dark?: boolean
}

const props = defineProps<{ sections: RailSection[] }>()

// Tempo parado até o nome sumir
const HIDE_DELAY_MS = 2600
// Tempo do fade de troca de um nome para o outro
const SWAP_DELAY_MS = 160

const progress = ref(0)
const activeIndex = ref(0)
const shownIndex = ref(0)
const labelVisible = ref(true)

let hideTimer: ReturnType<typeof setTimeout> | undefined
let swapTimer: ReturnType<typeof setTimeout> | undefined
let frame = 0

const shownSection = computed(() => props.sections[shownIndex.value])

function showLabel() {
  labelVisible.value = true
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => (labelVisible.value = false), HIDE_DELAY_MS)
}

function update() {
  frame = 0
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  progress.value = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0

  // A seção atual é a última cujo topo já passou de ~1/3 da tela
  const probe = window.innerHeight * 0.36
  let current = 0
  props.sections.forEach((section, index) => {
    const element = document.getElementById(section.id)
    if (element && element.getBoundingClientRect().top <= probe) current = index
  })

  if (current !== activeIndex.value) {
    activeIndex.value = current
    // Some com o nome antigo e mostra o novo logo em seguida
    labelVisible.value = false
    clearTimeout(swapTimer)
    swapTimer = setTimeout(() => {
      shownIndex.value = activeIndex.value
      showLabel()
    }, SWAP_DELAY_MS)
  } else {
    showLabel()
  }
}

// Junta vários eventos de rolagem em um só cálculo por quadro
function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  update()
  shownIndex.value = activeIndex.value
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onUnmounted(() => {
  cancelAnimationFrame(frame)
  clearTimeout(hideTimer)
  clearTimeout(swapTimer)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <!-- Só de tablet para cima: no celular o nome cobriria o texto -->
  <aside
    aria-label="Navegação por seções"
    class="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 sm:block sm:right-6"
  >
    <div class="relative flex h-56 w-5 items-center justify-center" @mouseenter="showLabel">
      <!-- Trilho fino, preenchido até onde a página já rolou -->
      <div
        class="relative h-full w-[2px] overflow-hidden rounded-full transition-colors duration-300"
        :class="shownSection?.dark ? 'bg-white/20' : 'bg-neutral-300/70'"
      >
        <div
          class="w-full rounded-full bg-red-600 transition-[height] duration-150 ease-out"
          :style="{ height: `${progress * 100}%` }"
        ></div>
      </div>

      <!-- Pontos clicáveis (invisíveis) para pular direto para cada seção -->
      <button
        v-for="(section, index) in sections"
        :key="section.id"
        type="button"
        :title="section.label"
        :aria-label="`Ir para ${section.label}`"
        :aria-current="index === activeIndex ? 'true' : undefined"
        class="absolute left-1/2 size-4 -translate-1/2 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
        :style="{ top: `${(index / Math.max(sections.length - 1, 1)) * 100}%` }"
        @click="goTo(section.id)"
        @focus="showLabel"
      ></button>

      <!-- Bolinha limpa + nome do setor em texto puro -->
      <div
        class="pointer-events-none absolute left-1/2 flex -translate-1/2 items-center transition-[top] duration-150 ease-out"
        :style="{ top: `${progress * 100}%` }"
      >
        <span
          aria-live="polite"
          class="rail-label absolute right-6 text-sm font-semibold tracking-wide whitespace-nowrap drop-shadow-sm sm:text-base"
          :class="[
            shownSection?.dark ? 'text-white' : 'text-neutral-900',
            labelVisible ? 'is-visible' : '',
          ]"
        >
          {{ shownSection?.label }}
        </span>
        <span class="size-2.5 rounded-full bg-red-600 shadow-[0_0_10px_rgba(231,0,11,0.55)]"></span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
/* Fade suave com um leve desfoque */
.rail-label {
  opacity: 0;
  filter: blur(3px);
  translate: 0 4px;
  transition:
    opacity 0.3s ease-out,
    filter 0.3s ease-out,
    translate 0.3s ease-out,
    color 0.3s ease-out;
}

.rail-label.is-visible {
  opacity: 1;
  filter: blur(0);
  translate: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .rail-label {
    filter: none;
    translate: none;
    transition: opacity 0.2s linear;
  }
}
</style>
