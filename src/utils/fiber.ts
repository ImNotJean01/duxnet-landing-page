// Geometria e desenho da "fibra" da hero: um cabo feito de fios de luz vermelhos, parado, que
// segue um caminho curvo e passa por cima dele mesmo nos laços.

import { seededRandom } from '@/utils/waves'

/** Ponto do caminho: posição (px) e meia largura do cabo (px) naquele trecho */
export type FiberAnchor = [x: number, y: number, halfWidth: number]

interface FiberPoint {
  x: number
  y: number
  halfWidth: number
  /** Normal (perpendicular ao caminho), para afastar os fios do centro */
  nx: number
  ny: number
}

/** Distância (px) entre dois pontos da curva */
const STEP = 6

// Do vermelho escuro ao quase branco, como luz em longa exposição
const COLORS = ['#7f0d12', '#b91c1c', '#dc2626', '#ef2b2b', '#ff4a4a', '#ff8f8f', '#ffd9d6']

/** Curva suave (Catmull-Rom centrípeta, que não cria bicos nas curvas fechadas) pelas âncoras */
function fiberCurve(anchors: FiberAnchor[]): FiberPoint[] {
  const first = anchors[0]!
  const last = anchors[anchors.length - 1]!
  // Pontos extras nas pontas, continuando a direção do caminho
  const extend = (a: FiberAnchor, b: FiberAnchor): FiberAnchor => [
    2 * a[0] - b[0],
    2 * a[1] - b[1],
    a[2],
  ]
  const ext = [extend(first, anchors[1]!), ...anchors, extend(last, anchors[anchors.length - 2]!)]
  const knot = (a: FiberAnchor, b: FiberAnchor) =>
    Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])) || 1

  const raw: FiberAnchor[] = [first]
  for (let i = 0; i < anchors.length - 1; i++) {
    const [p0, p1, p2, p3] = [ext[i]!, ext[i + 1]!, ext[i + 2]!, ext[i + 3]!]
    const t1 = knot(p0, p1)
    const t2 = t1 + knot(p1, p2)
    const t3 = t2 + knot(p2, p3)
    const steps = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / STEP))

    for (let k = 1; k <= steps; k++) {
      const t = t1 + ((t2 - t1) * k) / steps
      const at = (axis: 0 | 1) => {
        const mix = (a: number, b: number, ta: number, tb: number) =>
          ((tb - t) * a + (t - ta) * b) / (tb - ta)
        const a1 = mix(p0[axis], p1[axis], 0, t1)
        const a2 = mix(p1[axis], p2[axis], t1, t2)
        const a3 = mix(p2[axis], p3[axis], t2, t3)
        return mix(mix(a1, a2, 0, t2), mix(a2, a3, t1, t3), t1, t2)
      }
      const u = k / steps
      raw.push([at(0), at(1), p1[2] + (p2[2] - p1[2]) * u * u * (3 - 2 * u)])
    }
  }

  return raw.map(([x, y, halfWidth], i) => {
    const a = raw[Math.max(i - 1, 0)]!
    const b = raw[Math.min(i + 1, raw.length - 1)]!
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return { x, y, halfWidth, nx: -(b[1] - a[1]) / length, ny: (b[0] - a[0]) / length }
  })
}

/** Desenha o cabo do começo ao fim: nos cruzamentos, o trecho de depois passa por cima */
export function drawFiber(
  ctx: CanvasRenderingContext2D,
  anchors: FiberAnchor[],
  strandCount = 30,
  seed = 7,
) {
  // Mesma semente, mesmo desenho: a fibra não muda ao redimensionar a janela
  const random = seededRandom(seed)
  const between = (min: number, max: number) => min + random() * (max - min)
  const points = fiberCurve(anchors)
  const end = points.length - 1
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  /** Faixa que acompanha a largura do cabo, entre dois pontos da curva */
  const fillBand = (from: number, to: number, scale: number, extra: number, color: string) => {
    ctx.beginPath()
    const side = (p: FiberPoint, sign: 1 | -1) => {
      const w = (p.halfWidth * scale + extra) * sign
      ctx.lineTo(p.x + p.nx * w, p.y + p.ny * w)
    }
    for (let i = from; i <= to; i++) side(points[i]!, 1)
    for (let i = to; i >= from; i--) side(points[i]!, -1)
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  }

  const strands = Array.from({ length: strandCount }, (_, i) => {
    // Fios claros no miolo e vermelhos nas bordas
    const offset = (i / (strandCount - 1)) * 2 - 1
    const light = random() > Math.abs(offset) * 0.9 + 0.25
    // Alguns fios escapam do cabo
    const loose = random() < 0.2
    return {
      offset: offset * 0.85,
      sway: loose ? between(0.5, 1.2) : between(0.05, 0.3),
      frequency: between(0.003, 0.011),
      phase: between(0, Math.PI * 2),
      tone: Math.floor(light ? between(4, 7) : between(0, 5)),
      width: light ? between(0.8, 1.7) : between(0.9, 2.3),
      // Riscos de luz quase brancos (menos nos fios soltos, que sumiriam no fundo claro)
      glints: Array.from({ length: loose ? 0 : 5 }, () => {
        const from = Math.floor(between(0, end))
        return { from, to: from + Math.floor(between(8, 30)) }
      }),
    }
  }).sort((a, b) => a.tone - b.tone)

  // Brilho em volta, antes de tudo, para não manchar os cruzamentos
  for (let i = 8; i >= 1; i--) fillBand(0, end, 1, i * 2.5, 'rgba(239, 35, 35, 0.018)')

  // Em trechos curtos, para cada laço cobrir (e sombrear) o que já passou por baixo
  const piece = 24
  for (let from = 0; from < end; from += piece) {
    const to = Math.min(from + piece, end)
    for (let i = 3; i >= 1; i--) fillBand(from, to, 1, i * 1.8, 'rgba(90, 0, 5, 0.07)')
    fillBand(from, to, 0.8, 0, 'rgba(200, 16, 22, 0.35)')
    fillBand(from, to, 0.55, 0, 'rgba(225, 20, 26, 0.45)')

    for (const strand of strands) {
      const trace = (start: number, stop: number) => {
        if (start >= stop) return
        ctx.beginPath()
        for (let i = start; i <= stop; i++) {
          const p = points[i]!
          const wave = Math.sin(i * STEP * strand.frequency + strand.phase)
          const shift = p.halfWidth * (strand.offset + strand.sway * wave)
          ctx.lineTo(p.x + p.nx * shift, p.y + p.ny * shift)
        }
        ctx.stroke()
      }
      ctx.strokeStyle = COLORS[strand.tone]!
      ctx.lineWidth = strand.width
      trace(from, to)
      ctx.strokeStyle = 'rgba(255, 250, 245, 0.75)'
      for (const glint of strand.glints) trace(Math.max(from, glint.from), Math.min(to, glint.to))
    }
  }
}
