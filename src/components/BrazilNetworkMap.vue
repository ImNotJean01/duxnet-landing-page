<script lang="ts" setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { isDark, themeColor } from '@/utils/theme'
import { brazilMap } from '@/data/brazilMap'

// O Brasil desenhado com quadradinhos que "conversam": sinais vermelhos andam de um quadradinho
// para outro, quase sempre saindo da região da Duxnet (em destaque) ou chegando nela.

const COLUMNS = brazilMap[0]!.length
const ROWS = brazilMap.length

interface Cell {
  column: number
  row: number
  /** "." Brasil, "r" Rondônia, "#" onde a Duxnet atua */
  kind: string
  /** Quadradinhos encostados neste (índices em `cells`) */
  neighbors: number[]
}

const cells: Cell[] = []
const cellAt = new Map<string, number>()
brazilMap.forEach((line, row) => {
  ;[...line].forEach((kind, column) => {
    if (kind === ' ') return
    cellAt.set(`${column},${row}`, cells.length)
    cells.push({ column, row, kind, neighbors: [] })
  })
})
for (const cell of cells) {
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ] as const) {
    const neighbor = cellAt.get(`${cell.column + dx},${cell.row + dy}`)
    if (neighbor !== undefined) cell.neighbors.push(neighbor)
  }
}

const hubs = cells.flatMap((cell, index) => (cell.kind === '#' ? [index] : []))
// Centro da região da Duxnet, em quadradinhos
const hubColumn = hubs.reduce((sum, i) => sum + cells[i]!.column + 0.5, 0) / hubs.length
const hubRow = hubs.reduce((sum, i) => sum + cells[i]!.row + 0.5, 0) / hubs.length

// Onde fica a legenda (no vazio a sudoeste do mapa), em quadradinhos
const LABEL = { column: 1, row: 33 }

interface Signal {
  path: number[]
  /** Quantos quadradinhos já andou */
  progress: number
  /** Quadradinhos por segundo */
  speed: number
}

/** Onda que se abre a partir de um ponto, acendendo os quadradinhos em volta */
interface Ripple {
  column: number
  row: number
  radius: number
  reach: number
  strength: number
}

const SIGNAL_COUNT = 11
const RIPPLE_SPEED = 8

const canvas = ref<HTMLCanvasElement | null>(null)
// A parte parada do mapa, desenhada uma vez só por tamanho de tela
const base = document.createElement('canvas')

/** Quanto cada quadradinho está aceso (0 a 1) */
const heat = new Float32Array(cells.length)
let signals: Signal[] = []
let ripples: Ripple[] = []
let time = 0
let nextPulse = 0
let size = 0
let frame = 0
let lastTimestamp = 0
let visible = true
let reduceMotion: MediaQueryList | null = null
let resizeObserver: ResizeObserver | null = null
let visibilityObserver: IntersectionObserver | null = null

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]!

/** Um dos caminhos mais curtos entre dois quadradinhos, sorteando a vez de virar */
function findPath(from: number, to: number): number[] {
  const distance = new Int16Array(cells.length).fill(-1)
  distance[to] = 0
  const queue = [to]
  for (let i = 0; i < queue.length && distance[from] === -1; i++) {
    const current = queue[i]!
    for (const neighbor of cells[current]!.neighbors) {
      if (distance[neighbor] !== -1) continue
      distance[neighbor] = distance[current]! + 1
      queue.push(neighbor)
    }
  }
  // Quadradinho isolado (pontinhas do litoral): não tem caminho
  if (distance[from] === -1) return [from]

  const path = [from]
  let current = from
  let previousStep = 0
  while (current !== to) {
    const options = cells[current]!.neighbors.filter(
      (neighbor) => distance[neighbor] === distance[current]! - 1,
    )
    // Prefere seguir reto, para o traço parecer um circuito e não uma escadinha
    const straight = options.find((neighbor) => neighbor - current === previousStep)
    const next = straight !== undefined && Math.random() < 0.8 ? straight : pick(options)
    previousStep = next - current
    path.push(next)
    current = next
  }
  return path
}

const isHub = (index: number) => cells[index]!.kind === '#'

/**
 * A região da Duxnet é ponta de caminho, nunca passagem: o sinal sai da borda dela (sem andar
 * por dentro) e termina no primeiro quadradinho dela em que encosta
 */
function stopAtRegion(path: number[]): number[] {
  let start = 0
  while (start + 1 < path.length && isHub(path[start]!) && isHub(path[start + 1]!)) start++
  const end = path.findIndex((cell, i) => i > start && isHub(cell))
  return path.slice(start, end === -1 ? undefined : end + 1)
}

function createSignal(): Signal {
  const outside = () => {
    let cell: number
    do cell = Math.floor(Math.random() * cells.length)
    while (isHub(cell))
    return cell
  }
  const kind = Math.random()
  const [from, to] =
    kind < 0.55
      ? [pick(hubs), outside()]
      : kind < 0.85
        ? [outside(), pick(hubs)]
        : [outside(), outside()]
  // Começa "atrasado", para os sinais não saírem todos juntos
  return {
    path: stopAtRegion(findPath(from, to)),
    progress: -Math.random() * 25,
    speed: 13 + Math.random() * 10,
  }
}

function resize() {
  const element = canvas.value
  if (!element || !element.clientWidth) return
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  size = (element.clientWidth * ratio) / COLUMNS
  for (const target of [element, base]) {
    target.width = Math.round(size * COLUMNS)
    target.height = Math.round(size * ROWS)
  }

  const ctx = base.getContext('2d')
  if (!ctx) return
  const squareColor = themeColor('--map-square')
  const regionColor = themeColor('--map-region')
  for (const cell of cells) {
    ctx.fillStyle = cell.kind === '.' ? squareColor : regionColor
    square(ctx, cell, 0.66)
  }

  // Linha da legenda até a região
  const labelX = (LABEL.column + 4) * size
  ctx.strokeStyle = '#dc2626'
  ctx.lineWidth = ratio
  ctx.beginPath()
  ctx.moveTo(hubColumn * size, hubRow * size)
  ctx.lineTo(labelX, hubRow * size + (hubColumn * size - labelX) * 0.45)
  ctx.lineTo(labelX, (LABEL.row - 0.5) * size)
  ctx.stroke()
  draw()
}

/** Quadradinho centralizado na casa dele; `scale` é a fração da casa que ele ocupa */
function square(ctx: CanvasRenderingContext2D, cell: Cell, scale: number) {
  const side = size * scale
  const inset = (size - side) / 2
  ctx.fillRect(cell.column * size + inset, cell.row * size + inset, side, side)
}

function update(seconds: number) {
  time += seconds
  const fade = Math.exp(-seconds * 2.8)
  for (let i = 0; i < heat.length; i++) heat[i]! *= fade

  signals = signals.map((signal) => {
    const before = Math.max(Math.floor(signal.progress), -1)
    signal.progress += signal.speed * seconds
    const now = Math.min(Math.floor(signal.progress), signal.path.length - 1)
    for (let i = before + 1; i <= now; i++) heat[signal.path[i]!] = 1
    if (signal.progress < signal.path.length) return signal

    // Chegou: o destino responde com uma ondinha, e outro sinal sai
    const { column, row } = cells[signal.path[signal.path.length - 1]!]!
    ripples.push({ column, row, radius: 0, reach: 3, strength: 0.75 })
    return createSignal()
  })

  // A região da Duxnet pulsa de tempos em tempos
  if (time >= nextPulse) {
    nextPulse = time + 3
    ripples.push({
      column: hubColumn - 0.5,
      row: hubRow - 0.5,
      radius: 0,
      reach: 9,
      strength: 0.8,
    })
  }

  for (const ripple of ripples) {
    const before = ripple.radius
    ripple.radius += RIPPLE_SPEED * seconds
    const glow = ripple.strength * (1 - ripple.radius / ripple.reach)
    cells.forEach((cell, i) => {
      const distance = Math.hypot(cell.column - ripple.column, cell.row - ripple.row)
      if (distance >= before && distance < ripple.radius) heat[i] = Math.max(heat[i]!, glow)
    })
  }
  ripples = ripples.filter((ripple) => ripple.radius < ripple.reach)
}

function draw() {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx || !size) return
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)

  // Brilho atrás da região da Duxnet
  const [x, y] = [hubColumn * size, hubRow * size]
  const radius = size * (6.5 + Math.sin(time * 2.4) * 0.8)
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius)
  glow.addColorStop(0, 'rgba(220, 38, 38, 0.38)')
  glow.addColorStop(1, 'rgba(220, 38, 38, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)

  ctx.drawImage(base, 0, 0)

  ctx.fillStyle = '#dc2626'
  cells.forEach((cell, i) => {
    const warmth = heat[i]!
    if (warmth < 0.03) return
    ctx.globalAlpha = warmth
    square(ctx, cell, 0.66 + warmth * 0.2)
  })
  ctx.globalAlpha = 1
  for (const hub of hubs) square(ctx, cells[hub]!, 0.66)
}

function tick(timestamp: number) {
  // Limita o salto depois de uma pausa (aba escondida, por exemplo)
  const seconds = Math.min(Math.max(timestamp - lastTimestamp, 0) / 1000, 0.05)
  lastTimestamp = timestamp
  update(seconds)
  draw()
  frame = requestAnimationFrame(tick)
}

// Anima só com o mapa na tela, e fica parado para quem prefere menos movimento
function updateAnimation() {
  cancelAnimationFrame(frame)
  if (!visible || reduceMotion?.matches) return
  lastTimestamp = performance.now()
  frame = requestAnimationFrame(tick)
}

watch(isDark, resize)

onMounted(() => {
  signals = Array.from({ length: SIGNAL_COUNT }, createSignal)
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
  <div
    role="img"
    aria-label="Mapa do Brasil com destaque para a região de Cacoal, em Rondônia, e Rondolândia, em Mato Grosso, onde a Duxnet atua"
    class="relative"
    :style="{ aspectRatio: `${COLUMNS} / ${ROWS}` }"
  >
    <canvas ref="canvas" class="absolute inset-0 size-full" />
    <div
      class="absolute flex flex-col leading-tight"
      :style="{
        left: `${(LABEL.column / COLUMNS) * 100}%`,
        top: `${(LABEL.row / ROWS) * 100}%`,
      }"
    >
      <span class="text-sm font-semibold text-neutral-900 sm:text-lg tablet:text-sm lg:text-lg"
        >Cacoal e região</span
      >
      <span
        class="text-xs text-neutral-500 sm:text-sm tablet:max-w-24 tablet:text-xs lg:max-w-none lg:text-sm"
        >Rondônia e Mato Grosso</span
      >
    </div>
  </div>
</template>
