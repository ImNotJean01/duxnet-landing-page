// Gera as "fitas" cinza do fundo (estilo seda dos posts da Duxnet).
// Cada fita entra pela direita, mais embaixo, e sai pela esquerda, mais em cima,
// ondulando pelo caminho. A largura afina e engrossa, como se a fita torcesse.

export type WaveTone = 'a' | 'b' | 'c'

export interface WaveSpec {
  /** Altura em que a fita entra pela direita (unidades do viewBox) */
  yRight: number
  /** Altura em que a fita sai pela esquerda */
  yLeft: number
  /** Deslocamento extra de cada um dos 6 pontos do caminho, para variar a ondulação */
  wobble: [number, number, number, number, number, number]
  /** Largura máxima da fita */
  width: number
  /** Quantas vezes a fita "torce" (afina) ao longo do caminho */
  twists: number
  /** Onde começam as torções */
  phase: number
  /** Qual degradê de cinza usar */
  tone: WaveTone
}

export type Point = [number, number]

// Pontos do caminho (da direita para a esquerda) e quanto do desnível já foi percorrido em cada um
const XS = [1540, 1180, 900, 620, 330, -80]
const PROFILE = [0, 0.07, 0.4, 0.44, 0.8, 1]

/** Curva suave (Catmull-Rom) passando pelos pontos */
function smoothCurve(points: Point[], samples = 80): Point[] {
  const ext = [points[0]!, ...points, points[points.length - 1]!]
  const segments = points.length - 1
  const out: Point[] = []
  for (let k = 0; k <= samples; k++) {
    const t = (k / samples) * segments
    const i = Math.min(Math.floor(t), segments - 1)
    const u = t - i
    const [p0, p1, p2, p3] = [ext[i]!, ext[i + 1]!, ext[i + 2]!, ext[i + 3]!]
    const f = (a: number, b: number, c: number, d: number) =>
      0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u ** 3)
    out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])])
  }
  return out
}

/** Contorno de uma fita */
export function waveOutline(spec: WaveSpec): Point[] {
  const points = XS.map(
    (x, i): Point => [x, spec.yRight + (spec.yLeft - spec.yRight) * PROFILE[i]! + spec.wobble[i]!],
  )
  const curve = smoothCurve(points)
  const n = curve.length
  const left: Point[] = []
  const right: Point[] = []

  curve.forEach(([x, y], i) => {
    const a = curve[Math.max(i - 1, 0)]!
    const b = curve[Math.min(i + 1, n - 1)]!
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const nx = -(b[1] - a[1]) / length
    const ny = (b[0] - a[0]) / length
    const t = i / (n - 1)
    const w = spec.width * (0.3 + 0.7 * Math.abs(Math.sin(Math.PI * spec.twists * t + spec.phase)))
    left.push([x + (nx * w) / 2, y + (ny * w) / 2])
    right.push([x - (nx * w) / 2, y - (ny * w) / 2])
  })

  return [...left, ...right.reverse()]
}

/** Caminho SVG (atributo `d`) de uma fita */
export function wavePath(spec: WaveSpec): string {
  return 'M' + waveOutline(spec).map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join(' L') + ' Z'
}

/** A fita no instante `time` (segundos): ondula devagar e as torções correm para a direita */
export function waveAt(spec: WaveSpec, time: number): WaveSpec {
  return {
    ...spec,
    wobble: spec.wobble.map(
      (offset, i) => offset + 24 * Math.sin(time * 0.55 + i * 1.3 + spec.phase * 2),
    ) as WaveSpec['wobble'],
    phase: spec.phase + time * 0.22,
  }
}

/** Gerador de números "aleatórios" sempre iguais para a mesma semente (o fundo não muda a cada visita) */
export function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Espalha `count` fitas por uma área de altura `height`, com pequenas variações entre elas */
export function spreadWaves(count: number, height: number, seed = 1): WaveSpec[] {
  const random = seededRandom(seed)
  const between = (min: number, max: number) => min + random() * (max - min)
  const tones: WaveTone[] = ['a', 'b', 'c']
  // A mesma inclinação das fitas da hero (cerca de 330 unidades de desnível)
  const drop = 330
  const gap = (height + drop) / count

  return Array.from({ length: count }, (_, i) => {
    const yRight = gap * (i + 0.5) + between(-gap * 0.15, gap * 0.15)
    const wobble = Array.from({ length: 6 }, (_, j) =>
      j === 0 || j === 5 ? 0 : Math.round(between(-25, 25)),
    ) as WaveSpec['wobble']
    return {
      yRight,
      yLeft: yRight - drop + between(-30, 30),
      wobble,
      width: Math.round(between(26, 50)),
      twists: between(1.1, 1.6),
      phase: between(0, 2),
      tone: tones[i % tones.length]!,
    }
  })
}
