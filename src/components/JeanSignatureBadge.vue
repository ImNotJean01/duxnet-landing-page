<script lang="ts" setup>
withDefaults(
  defineProps<{
    variant?: 'auto' | 'dark'
    href?: string
  }>(),
  {
    variant: 'auto',
    href: 'https://github.com/ImNotJean01',
  },
)
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Crafted by Jean (@ImNotJean01 no GitHub)"
    class="jean-badge group inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs transition-colors"
    :class="
      variant === 'dark'
        ? 'text-[#a1a1aa] hover:bg-[#181820] hover:text-[#fafafa]'
        : 'text-neutral-600 hover:bg-page-hover hover:text-neutral-900'
    "
  >
    <!-- Medalhão escuro preserva o contraste branco + seda carmesim da Option 4 nos modos claro e escuro -->
    <span
      class="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#14141a] ring-1 ring-neutral-700/60 transition-all duration-200 group-hover:scale-110 group-hover:-rotate-6 group-hover:ring-[#ff2a33]/70 group-hover:shadow-[0_0_12px_-2px_rgba(255,42,51,0.55)] motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        class="size-[1.3rem] shrink-0 overflow-visible"
      >
        <!-- Fio de seda carmesim (atrás da máscara) -->
        <path
          class="silk-thread"
          d="M9.5 50.5C6.8 44.2 18.2 34.8 36.2 30.8C51.8 27.4 58.6 32.6 50.8 38.6"
          stroke="#FF2A33"
          stroke-width="2.8"
          stroke-linecap="round"
        />

        <!-- Traços do pescoço/manto -->
        <path
          d="M24.8 43.2Q23.8 48.4 20.4 52.8M32.6 43.6Q35.2 48.8 39.6 52.8"
          stroke="#FAFAFA"
          stroke-width="2.5"
          stroke-linecap="round"
        />

        <!-- Máscara da Hornet inclinada (Option 4) -->
        <g transform="translate(33 26) rotate(16) translate(-32 -26)">
          <path
            d="M23.5 6.5C17.4 17.2 17.6 33.8 27.6 42.4Q32 46 36.4 42.4C46.4 33.8 46.6 17.2 40.5 6.5C38.8 16.2 36.8 25.4 32 25.4C27.2 25.4 25.2 16.2 23.5 6.5Z"
            fill="#14141A"
            stroke="#FAFAFA"
            stroke-width="3"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
          <path
            d="M23.6 31.6C25.9 31.2 28.9 34.3 29.4 38.4C26.6 38.3 23.9 35.4 23.6 31.6Z"
            fill="#FAFAFA"
          />
          <path
            d="M40.4 31.6C38.1 31.2 35.1 34.3 34.6 38.4C37.4 38.3 40.1 35.4 40.4 31.6Z"
            fill="#FAFAFA"
          />
        </g>

        <!-- Fio de seda carmesim (frente e laço da agulha) -->
        <path
          class="silk-thread"
          d="M9.5 50.5C11.6 55 20.4 53.6 29.8 49.8"
          stroke="#FF2A33"
          stroke-width="2.8"
          stroke-linecap="round"
        />
        <path
          class="silk-tail"
          d="M50 40.4C53.8 43.8 46.6 48.8 51.8 52.8"
          stroke="#FF2A33"
          stroke-width="2.8"
          stroke-linecap="round"
        />

        <!-- Agulha -->
        <path
          d="M17.5 55.8L44.8 39.6L46.3 42.5L17.5 55.8Z"
          fill="#E4E4E7"
          stroke="#14141A"
          stroke-width="1.1"
          stroke-linejoin="round"
        />
        <circle
          cx="48.6"
          cy="39.4"
          r="2.9"
          fill="#14141A"
          stroke="#E4E4E7"
          stroke-width="2.3"
        />
      </svg>
    </span>

    <span>
      Crafted by
      <span
        class="font-semibold transition-colors"
        :class="
          variant === 'dark'
            ? 'text-[#fafafa] group-hover:text-[#ffd9d6]'
            : 'text-neutral-900 group-hover:text-red-600'
        "
        >Jean</span
      >
    </span>
  </a>
</template>

<style scoped>
.silk-thread,
.silk-tail {
  stroke-dasharray: 90;
  stroke-dashoffset: 0;
}

.jean-badge:hover .silk-thread {
  animation: silkDraw 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.jean-badge:hover .silk-tail {
  animation: silkDraw 0.65s 0.08s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes silkDraw {
  0% {
    stroke-dashoffset: 90;
  }
  100% {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jean-badge:hover .silk-thread,
  .jean-badge:hover .silk-tail {
    animation: none;
  }
}
</style>
