<script lang="ts" setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { isDark, themeColor } from '@/utils/theme'
import { waveAt, waveOutline, type WaveSpec, type WaveTone } from '@/utils/waves'

// Versão animada do WaveBackground: as fitas cinza ondulam devagar.
// Fica atrás do conteúdo: o elemento pai precisa de `relative isolate overflow-hidden`.
// `stackedWaves` são fitas a mais, só para telas estreitas (antes do breakpoint `tablet`).
const props = defineProps<{ waves: WaveSpec[]; stackedWaves?: WaveSpec[] }>()

// O mesmo valor de `--breakpoint-tablet` (index.css)
const STACKED_QUERY = '(width < 44rem)'

// O mesmo viewBox e os mesmos degradês do WaveBackground (cores do index.css)
const VIEW_WIDTH = 1440
const VIEW_HEIGHT = 900
const TONES: Record<
  WaveTone,
  { line: [number, number, number, number]; stops: [number, string][] }
> = {
  a: {
    line: [0, 0, 1, 1],
    stops: [
      [0, '--wave-light'],
      [0.55, '--wave-mid'],
      [1, '--wave-low'],
    ],
  },
  b: {
    line: [1, 0, 0, 1],
    stops: [
      [0, '--wave-low'],
      [0.5, '--wave-light'],
      [1, '--wave-mid'],
    ],
  },
  c: {
    line: [0, 1, 1, 0],
    stops: [
      [0, '--wave-light'],
      [0.6, '--wave-mid'],
      [1, '--wave-low'],
    ],
  },
}

// As fitas são desenhadas em baixa resolução e esticadas pelo CSS: sai barato e já fica suave
const WAVE_RESOLUTION = 0.4

// As cores do tema atual, lidas só quando ele muda (e não a cada quadro)
const colors: Record<string, string> = {}

function readColors() {
  for (const name of ['--wave-light', '--wave-mid', '--wave-low']) colors[name] = themeColor(name)
}

const canvas = ref<HTMLCanvasElement | null>(null)
let activeWaves: WaveSpec[] = []
let width = 0
let height = 0
let time = 0
let lastTimestamp = 0
let frame = 0
let visible = true
let reduceMotion: MediaQueryList | null = null
let resizeObserver: ResizeObserver | null = null
let visibilityObserver: IntersectionObserver | null = null

function resize() {
  if (!canvas.value) return
  const stacked = window.matchMedia(STACKED_QUERY).matches
  activeWaves = stacked ? [...(props.stackedWaves ?? []), ...props.waves] : props.waves
  width = canvas.value.clientWidth
  height = canvas.value.clientHeight
  canvas.value.width = Math.round(width * WAVE_RESOLUTION)
  canvas.value.height = Math.round(height * WAVE_RESOLUTION)
  draw()
}

function draw() {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx || !width || !height) return
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)

  // Equivale ao preserveAspectRatio="xMidYMid slice" do SVG
  const scale = Math.max(width / VIEW_WIDTH, height / VIEW_HEIGHT) * WAVE_RESOLUTION
  const offsetX = (ctx.canvas.width - VIEW_WIDTH * scale) / 2
  const offsetY = (ctx.canvas.height - VIEW_HEIGHT * scale) / 2

  for (const wave of activeWaves) {
    const outline = waveOutline(waveAt(wave, time))
    let [minX, minY, maxX, maxY] = [Infinity, Infinity, -Infinity, -Infinity]
    ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY)
    ctx.beginPath()
    for (const [x, y] of outline) {
      ctx.lineTo(x, y)
      minX = Math.min(minX, x)
      minY = Math.min(minY, y)
      maxX = Math.max(maxX, x)
      maxY = Math.max(maxY, y)
    }
    ctx.closePath()

    // O degradê vai de uma ponta à outra da fita
    const { line, stops } = TONES[wave.tone]
    const gradient = ctx.createLinearGradient(...line)
    for (const [position, color] of stops) {
      gradient.addColorStop(position, colors[color]!)
    }
    ctx.transform(maxX - minX, 0, 0, maxY - minY, minX, minY)
    ctx.fillStyle = gradient
    ctx.fill()
  }
}

function tick(timestamp: number) {
  // Limita o salto depois de uma pausa (aba escondida, por exemplo)
  time += Math.min(Math.max(timestamp - lastTimestamp, 0) / 1000, 0.05)
  lastTimestamp = timestamp
  draw()
  frame = requestAnimationFrame(tick)
}

// Anima só com o fundo na tela, e fica parado para quem prefere menos movimento
function updateAnimation() {
  cancelAnimationFrame(frame)
  if (!visible || reduceMotion?.matches) return
  lastTimestamp = performance.now()
  frame = requestAnimationFrame(tick)
}

watch(isDark, () => {
  readColors()
  draw()
})

onMounted(() => {
  readColors()
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduceMotion.addEventListener('change', updateAnimation)

  // Também dispara uma vez ao começar a observar, o que faz o primeiro desenho
  resizeObserver = new ResizeObserver(resize)
  visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true
    updateAnimation()
  })
  if (canvas.value) {
    resizeObserver.observe(canvas.value)
    visibilityObserver.observe(canvas.value)
  }
})

onUnmounted(() => {
  cancelAnimationFrame(frame)
  resizeObserver?.disconnect()
  visibilityObserver?.disconnect()
  reduceMotion?.removeEventListener('change', updateAnimation)
})
</script>

<template>
  <canvas
    ref="canvas"
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 -z-10 size-full"
  />
</template>
