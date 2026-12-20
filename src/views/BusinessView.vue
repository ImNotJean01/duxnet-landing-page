<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import JeanSignatureBadge from '@/components/JeanSignatureBadge.vue'
import SectionProgressRail, { type RailSection } from '@/components/SectionProgressRail.vue'
import { CLIENT_AREA_URL } from '@/utils/links'
import { vReveal } from '@/utils/reveal'
import { seededRandom } from '@/utils/waves'
import { whatsappLink } from '@/utils/whatsapp'

const currentYear = new Date().getFullYear()

type ScenarioKey = 'varejo' | 'escritorio' | 'agro' | 'eventos'
type ArteryKey = 'pdv' | 'secullum' | 'voz' | 'mesh' | 'visitantes' | 'eventos'
type TopologyNodeKey = Exclude<ArteryKey, 'eventos'>
type AttendanceMode = 'whatsapp' | 'visita' | 'email'

interface ScenarioSpec {
  key: ScenarioKey
  pillLabel: string
  badge: string
  title: string
  description: string
  modules: string[]
  arteries: ArteryKey[]
  lift: number
}

interface TopologyNodeSpec {
  key: TopologyNodeKey
  shortLabel: string
  tag: string
  title: string
  description: string
  deliverables: [string, string]
  y: number
  branchPath: string
}

interface RegionSpec {
  city: string
  shortLabel: string
  base: string
}

interface SizeTierSpec {
  id: string
  label: string
  architecture: string
}

const route = useRoute()
const darkLogoSrc = `${import.meta.env.BASE_URL}duxnet-dark.png`
const logoFailed = ref(false)
const mobileNavOpen = ref(false)

const railSections: RailSection[] = [
  { id: 'palco', label: 'Cenários', dark: true },
  { id: 'topologia', label: 'Topologia viva', dark: true },
  { id: 'concierge', label: 'Mesa concierge', dark: true },
  { id: 'continuidade', label: 'Operação 7 dias', dark: true },
]

const scenarios: ScenarioSpec[] = [
  {
    key: 'varejo',
    pillLabel: 'Comércio e supermercados',
    badge: 'Prioridade de caixa e TEF',
    title: 'Comércio, atacado e supermercados',
    description:
      'Isolamos PDVs, emissão de notas e câmeras em uma via blindada na RouterBoard, para que o Wi-Fi aberto aos clientes nunca atrase uma venda no horário de pico.',
    modules: ['Link Fibra Prioritário', 'RB MikroTik com fila de PDV', 'Ponto Secullum RH'],
    arteries: ['pdv', 'secullum', 'visitantes'],
    lift: 0,
  },
  {
    key: 'escritorio',
    pillLabel: 'Escritórios e clínicas',
    badge: 'Nuvem, voz e folha unificadas',
    title: 'Escritórios contábeis, clínicas e agências',
    description:
      'Videoconferências, sistemas em nuvem, ramais entre salas e relógio de ponto integrado ao Secullum RH atendidos por uma única equipe técnica.',
    modules: ['Link Fibra Prioritário', 'Ponto Secullum RH', 'Voz fixa e ramais'],
    arteries: ['pdv', 'secullum', 'voz'],
    lift: -34,
  },
  {
    key: 'agro',
    pillLabel: 'Agronegócio e galpões',
    badge: 'Operação urbana e rural RO/MT',
    title: 'Agronegócio, agroindústrias e galpões',
    description:
      'Levamos conectividade por fibra ou rádio corporativo até a propriedade e iluminamos escritório, balança, barracão e CFTV com malha Mesh contínua.',
    modules: ['Fibra ou Rádio Corporativo', 'Malha Mesh de pátio e CFTV', 'Ponto Secullum RH'],
    arteries: ['pdv', 'mesh', 'secullum'],
    lift: 32,
  },
  {
    key: 'eventos',
    pillLabel: 'Eventos e transmissões',
    badge: 'Implantação temporária assistida',
    title: 'Feiras, leilões, convenções e transmissões',
    description:
      'Montamos estrutura dedicada temporária para credenciamento, maquininhas, imprensa e live streaming, com acompanhamento técnico durante o evento.',
    modules: ['Link Dedicado de Evento', 'Malha Wi-Fi de alta densidade', 'Acompanhamento técnico'],
    arteries: ['eventos', 'mesh', 'visitantes'],
    lift: -18,
  },
]

const topologyNodes: TopologyNodeSpec[] = [
  {
    key: 'pdv',
    shortLabel: 'Via blindada PDV e ERP',
    tag: 'QoS + VLAN dedicada',
    title: 'Via blindada para PDV, notas e ERP',
    description:
      'Configuramos reserva mínima de banda e prioridade de pacotes na RouterBoard para que sistemas financeiros, maquininhas e emissão fiscal respondam em milissegundos, mesmo com a rede cheia.',
    deliverables: [
      'Entregue configurado pela equipe técnica Duxnet',
      'Monitoramento proativo e suporte 7 dias por semana',
    ],
    y: 34,
    branchPath: 'M 248 205 C 330 205, 348 56, 456 56',
  },
  {
    key: 'secullum',
    shortLabel: 'Ponto e Secullum RH',
    tag: 'Implantação + consultoria local',
    title: 'Ponto eletrônico direto no Secullum RH',
    description:
      'Instalamos o equipamento e sincronizamos as batidas direto na folha do Secullum RH, eliminando digitação manual e oferecendo suporte contínuo para dúvidas operacionais do seu RH.',
    deliverables: [
      'Instalação física e integração completa com o Secullum RH',
      'Consultoria contínua para fechamento de jornada e banco de horas',
    ],
    y: 108,
    branchPath: 'M 248 205 C 338 205, 356 130, 456 130',
  },
  {
    key: 'voz',
    shortLabel: 'Voz fixa e ramais IP',
    tag: 'Mesmo contrato e suporte',
    title: 'Telefonia fixa corporativa e ramais',
    description:
      'Linhas fixas e ramais internos para recepção, compras, financeiro e diretoria entregues sobre a mesma infraestrutura óptica da Duxnet.',
    deliverables: [
      'Internet e telefonia resolvidas em um único canal técnico',
      'Dimensionamento de ramais conforme os setores da empresa',
    ],
    y: 183,
    branchPath: 'M 248 205 C 344 205, 372 205, 456 205',
  },
  {
    key: 'mesh',
    shortLabel: 'Malha Mesh e CFTV',
    tag: 'Zero zona de sombra',
    title: 'Malha Mesh corporativa e CFTV',
    description:
      'Mapeamento físico com Access Points gerenciados para roaming sem queda entre salas, andares, galpões logísticos, clínicas e sedes rurais.',
    deliverables: [
      'Estudo de cobertura para escritório, loja, pátio ou fazenda',
      'Estabilidade contínua para coletores, câmeras IP e equipe móvel',
    ],
    y: 258,
    branchPath: 'M 248 205 C 338 205, 356 280, 456 280',
  },
  {
    key: 'visitantes',
    shortLabel: 'Wi-Fi público isolado',
    tag: 'Segurança de borda MikroTik',
    title: 'Wi-Fi público isolado da rede interna',
    description:
      'Seus clientes e visitantes navegam com velocidade controlada sem enxergar servidores, pastas financeiras, câmeras ou impressoras da operação.',
    deliverables: [
      'Firewall ativo com separação lógica entre rede interna e externa',
      'Limite inteligente de banda por visitante conectado',
    ],
    y: 332,
    branchPath: 'M 248 205 C 330 205, 348 354, 456 354',
  },
]

const arteryOptions: { key: ArteryKey; label: string }[] = [
  { key: 'pdv', label: 'Via blindada PDV e ERP' },
  { key: 'secullum', label: 'Ponto + Secullum RH' },
  { key: 'voz', label: 'Voz fixa e ramais' },
  { key: 'mesh', label: 'Malha Mesh e CFTV' },
  { key: 'visitantes', label: 'Wi-Fi público isolado' },
  { key: 'eventos', label: 'Link temporário p/ evento' },
]

const regions: RegionSpec[] = [
  {
    city: 'Cacoal, RO',
    shortLabel: 'Cacoal, RO',
    base: 'Base Cacoal — Av. Belo Horizonte, 3781, Novo Cacoal',
  },
  {
    city: 'Ministro Andreazza, RO',
    shortLabel: 'M. Andreazza, RO',
    base: 'Base M. Andreazza — Av. Pau Brasil, 5707, Centro',
  },
  {
    city: 'Boa Vista do Pacarana, RO',
    shortLabel: 'B. V. Pacarana, RO',
    base: 'Base B. V. Pacarana — Av. Muiraquitã, 2234, Centro',
  },
  {
    city: 'Rondolândia, MT',
    shortLabel: 'Rondolândia, MT',
    base: 'Base Rondolândia — Av. André Maggi, 338, Centro',
  },
  {
    city: 'Nova Esperança, RO',
    shortLabel: 'Nova Esperança, RO',
    base: 'Atendimento técnico direto Duxnet em Nova Esperança, RO',
  },
  {
    city: 'Zona rural / Agro',
    shortLabel: 'Área rural / Agro',
    base: 'Engenharia rural via fibra óptica ou rádio corporativo',
  },
]

const sizeTiers: SizeTierSpec[] = [
  {
    id: 'small',
    label: 'Até 10 terminais',
    architecture: 'Tronco Fibra 440 Mega + Wi-Fi 6 Corporativo',
  },
  {
    id: 'medium',
    label: '11 a 30 terminais',
    architecture: 'Tronco Fibra 660 Mega + Wi-Fi 6 + Fila Prioritária',
  },
  {
    id: 'large',
    label: '30+ ou multiunidades',
    architecture: 'Tronco Fibra 880 Mega / Projeto Dedicado',
  },
]

const weekDays = [
  { day: 'Segunda', hours: '08h às 20h', weekend: false },
  { day: 'Terça', hours: '08h às 20h', weekend: false },
  { day: 'Quarta', hours: '08h às 20h', weekend: false },
  { day: 'Quinta', hours: '08h às 20h', weekend: false },
  { day: 'Sexta', hours: '08h às 20h', weekend: false },
  { day: 'Sábado', hours: '08h às 20h', weekend: false },
  { day: 'Dom e feriados', hours: '08h às 18h', weekend: true },
]

const activeScenarioKey = ref<ScenarioKey>('varejo')
const activeNodeKey = ref<TopologyNodeKey>('pdv')
const attendanceMode = ref<AttendanceMode>('whatsapp')
const visitShift = ref('Manhã (08h às 12h)')
const companyName = ref('')
const contactPerson = ref('')
const selectedRegion = ref<RegionSpec>(regions[0]!)
const selectedSize = ref<SizeTierSpec>(sizeTiers[1]!)
const selectedArteries = ref<ArteryKey[]>(['pdv', 'secullum'])
const copiedScope = ref(false)

const activeScenario = computed(
  () => scenarios.find((item) => item.key === activeScenarioKey.value) ?? scenarios[0]!,
)

const activeTopologyNode = computed(
  () => topologyNodes.find((item) => item.key === activeNodeKey.value) ?? topologyNodes[0]!,
)

const isActiveNodeIncluded = computed(() => selectedArteries.value.includes(activeNodeKey.value))

const selectedArteryLabels = computed(() =>
  arteryOptions
    .filter((option) => selectedArteries.value.includes(option.key))
    .map((option) => option.label),
)

const dossierDisplayCompany = computed(() => companyName.value.trim() || 'Sua operação empresarial')

const formattedDossierText = computed(() => {
  const company = companyName.value.trim()
  const person = contactPerson.value.trim()
  const who = company ? ` da empresa ${company}` : ''
  const responsible = person ? ` (responsável: ${person})` : ''

  const lines = [
    `Olá! Vim pelo canal Duxnet Corporate e montei o dossiê técnico${who}${responsible}.`,
    `• Localidade: ${selectedRegion.value.city} (${selectedRegion.value.base})`,
    `• Porte operacional: ${selectedSize.value.label}`,
    `• Arquitetura-base: ${selectedSize.value.architecture}`,
    `• Artérias selecionadas: ${selectedArteryLabels.value.join(', ')}`,
  ]

  if (attendanceMode.value === 'visita') {
    lines.push(
      `• Solicitação: Agendar análise/visita técnica gratuita no período da ${visitShift.value}.`,
    )
  }

  return lines.join('\n')
})

const dossierActionHref = computed(() => {
  if (attendanceMode.value === 'email') {
    const subject = `Dossiê Técnico B2B — ${companyName.value.trim() || 'Atendimento Duxnet Corporate'}`
    return `mailto:contato@duxnet.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedDossierText.value)}`
  }
  return whatsappLink(formattedDossierText.value)
})

const dossierActionLabel = computed(() => {
  if (attendanceMode.value === 'visita') return 'Solicitar agendamento de visita técnica'
  if (attendanceMode.value === 'email') return 'Abrir escopo formal no e-mail'
  return 'Enviar dossiê para consultor no WhatsApp'
})

function scrollToId(id: string) {
  mobileNavOpen.value = false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

function selectScenario(spec: ScenarioSpec, jumpToConcierge = false) {
  activeScenarioKey.value = spec.key
  targetLift = spec.lift * 0.55
  selectedArteries.value = [...spec.arteries]
  const firstTopo = spec.arteries.find((key): key is TopologyNodeKey => key !== 'eventos')
  if (firstTopo) activeNodeKey.value = firstTopo
  if (jumpToConcierge) scrollToId('concierge')
}

function toggleArtery(key: ArteryKey) {
  const exists = selectedArteries.value.includes(key)
  if (exists && selectedArteries.value.length <= 1) return
  selectedArteries.value = exists
    ? selectedArteries.value.filter((item) => item !== key)
    : [...selectedArteries.value, key]
}

async function copyScopeToClipboard() {
  try {
    await navigator.clipboard.writeText(formattedDossierText.value)
    copiedScope.value = true
    setTimeout(() => {
      copiedScope.value = false
    }, 2400)
  } catch {
    copiedScope.value = false
  }
}

function applyRouteHash(hash: string) {
  if (!hash) return
  const clean = hash.replace('#', '')
  if (clean === 'secullum' || clean === 'time-clock') {
    activeNodeKey.value = 'secullum'
    if (!selectedArteries.value.includes('secullum')) {
      selectedArteries.value = [...selectedArteries.value, 'secullum']
    }
    setTimeout(() => scrollToId('topologia'), 60)
  } else if (clean === 'telephony' || clean === 'voz') {
    activeNodeKey.value = 'voz'
    if (!selectedArteries.value.includes('voz')) {
      selectedArteries.value = [...selectedArteries.value, 'voz']
    }
    setTimeout(() => scrollToId('topologia'), 60)
  } else if (clean === 'business-builder') {
    setTimeout(() => scrollToId('concierge'), 60)
  } else if (clean === 'business-plans') {
    setTimeout(() => scrollToId('concierge'), 60)
  }
}

watch(
  () => route.hash,
  (newHash) => applyRouteHash(newHash),
)

/* ============================================================================
   Motor gráfico 60fps: Feixe Coeso de 32 Fios de Fibra Óptica pelo Site Todo
   (Todas as fibras unidas, deslizando suavemente no sentido do mouse)
   ============================================================================ */
const pageRootRef = ref<HTMLElement | null>(null)
const siteFiberCanvasRef = ref<HTMLCanvasElement | null>(null)

interface FiberStrand {
  off: number
  isCore: boolean
  sway: number
  freq: number
  ph: number
  col: string
  hasPhoton: boolean
  photonSpeed: number
  photonOffset: number
}

interface SiteCurvePoint {
  x: number
  y: number
  hw: number
  nx: number
  ny: number
}

const FIBER_PALETTE = [
  '#6e080e',
  '#a81019',
  '#dc2028',
  '#ff333d',
  '#ff6166',
  '#ff9b9b',
  '#ffe2df',
]

// 32 fios mantidos coesos (sway contido entre 0.045 e 0.115, sem fios soltos escapando)
const rndFiber = seededRandom(17)
const strands: FiberStrand[] = Array.from({ length: 32 }, (_, st) => {
  const off = (st / 31) * 2 - 1
  const isCore = Math.abs(off) < 0.36
  const colorIndex = isCore ? 5 + (st % 2) : Math.min(4, Math.floor((1 - Math.abs(off)) * 5))
  return {
    off,
    isCore,
    sway: 0.045 + rndFiber() * 0.07,
    freq: 0.004 + rndFiber() * 0.005,
    ph: rndFiber() * Math.PI * 2,
    col: FIBER_PALETTE[colorIndex]!,
    hasPhoton: st % 3 === 0,
    photonSpeed: 0.045 + (st % 4) * 0.014,
    photonOffset: rndFiber(),
  }
})

let springX = 0
let springY = 0
let velX = 0
let velY = 0
let targetX = 0
let targetY = 0
let cursorScreenY = 360
let smoothCursorY = 360
let scenarioLift = 0
let targetLift = 0
let velLift = 0
let cachedPageHeight = 3200

let rafId = 0
let elapsed = 0
let lastTs = 0
let reduceMotionQuery: MediaQueryList | null = null
let resizeObserver: ResizeObserver | null = null

function updatePageMetrics() {
  if (pageRootRef.value) {
    cachedPageHeight = Math.max(pageRootRef.value.offsetHeight, window.innerHeight * 2.4)
  }
}

function buildFullSiteCurve(
  W: number,
  viewH: number,
  pageH: number,
  sx: number,
  sy: number,
  lift: number,
): SiteCurvePoint[] {
  const heroH = Math.max(viewH, 740)
  const restH = Math.max(pageH - heroH, viewH * 1.6)

  // Cabo único e contínuo do topo até o rodapé, movendo-se como conjunto no sentido do mouse (+sx, +sy)
  const pts: [number, number, number][] = [
    [-55, heroH * 0.6 + lift * 0.25 + sy * 0.55, 16],
    [W * 0.24 + sx * 0.75, heroH * 0.69 - lift * 0.3 + sy * 0.8, 19],
    [W * 0.52 + sx * 0.95, heroH * 0.5 + sy * 0.95, 22],
    [W * 0.63 + sx * 1.0, heroH * 0.26 + lift * 0.38 + sy * 0.9, 20],
    [W * 0.83 + sx * 0.85, heroH * 0.19 - lift * 0.2 + sy * 0.75, 23],
    [W * 0.93 + sx * 0.75, heroH * 0.5 + sy * 0.8, 20],
    [W * 0.77 + sx * 0.9, heroH * 0.84 + sy * 0.85, 19],
    // Palco 2 — Topologia Viva
    [W * 0.48 + sx * 0.95, heroH + restH * 0.11 + sy * 0.9, 20],
    [W * 0.13 + sx * 0.85, heroH + restH * 0.23 + sy * 0.85, 22],
    [W * 0.21 + sx * 0.9, heroH + restH * 0.36 + sy * 0.9, 19],
    // Palco 3 — Mesa Concierge & Dossiê
    [W * 0.74 + sx * 0.95, heroH + restH * 0.49 + sy * 0.95, 21],
    [W * 0.88 + sx * 0.85, heroH + restH * 0.62 + sy * 0.85, 22],
    [W * 0.45 + sx * 0.95, heroH + restH * 0.74 + sy * 0.9, 19],
    // Palco 4 — Operação 7 Dias & Rodapé
    [W * 0.15 + sx * 0.85, heroH + restH * 0.85 + sy * 0.85, 21],
    [W * 0.58 + sx * 0.9, heroH + restH * 0.94 + sy * 0.8, 18],
    [W * 1.04, pageH + 55 + sy * 0.5, 15],
  ]

  const first = pts[0]!
  const second = pts[1]!
  const last = pts[pts.length - 1]!
  const prevLast = pts[pts.length - 2]!
  const ext: [number, number, number][] = [
    [2 * first[0] - second[0], 2 * first[1] - second[1], first[2]],
    ...pts,
    [2 * last[0] - prevLast[0], 2 * last[1] - prevLast[1], last[2]],
  ]

  const raw: [number, number, number][] = [first]
  const knot = (a: [number, number, number], b: [number, number, number]) =>
    Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])) || 1

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = ext[i]!
    const p1 = ext[i + 1]!
    const p2 = ext[i + 2]!
    const p3 = ext[i + 3]!
    const t1 = knot(p0, p1)
    const t2 = t1 + knot(p1, p2)
    const t3 = t2 + knot(p2, p3)
    const steps = Math.max(5, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 12))

    for (let s = 1; s <= steps; s++) {
      const t = t1 + ((t2 - t1) * s) / steps
      const at = (ax: 0 | 1) => {
        const mix = (a: number, b: number, ta: number, tb: number) =>
          ((tb - t) * a + (t - ta) * b) / (tb - ta)
        const a1 = mix(p0[ax], p1[ax], 0, t1)
        const a2 = mix(p1[ax], p2[ax], t1, t2)
        const a3 = mix(p2[ax], p3[ax], t2, t3)
        return mix(mix(a1, a2, 0, t2), mix(a2, a3, t1, t3), t1, t2)
      }
      const u = s / steps
      raw.push([at(0), at(1), p1[2] + (p2[2] - p1[2]) * u * u * (3 - 2 * u)])
    }
  }

  return raw.map((pt, idx) => {
    const a = raw[Math.max(idx - 1, 0)]!
    const b = raw[Math.min(idx + 1, raw.length - 1)]!
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return {
      x: pt[0],
      y: pt[1],
      hw: pt[2],
      nx: -(b[1] - a[1]) / len,
      ny: (b[0] - a[0]) / len,
    }
  })
}

function drawSiteBackground(time: number) {
  const canvas = siteFiberCanvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) return

  const W = Math.max(window.innerWidth || 360, 360)
  const H = Math.max(window.innerHeight || 540, 540)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const targetW = Math.round(W * dpr)
  const targetH = Math.round(H * dpr)
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW
    canvas.height = targetH
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, H)

  const scrollY = window.scrollY || 0
  const pageH = Math.max(cachedPageHeight, H * 2.2)

  // 1. Ondas de seda obsidian sutis por todo o fundo da viewport
  const silkX = springX * 0.32
  const silkY = springY * 0.28 - (scrollY * 0.14) % 160
  for (let rb = 0; rb < 6; rb++) {
    const y0 = -40 + rb * (H * 0.23) + Math.sin(time * 0.4 + rb * 1.1) * 14 + silkY
    ctx.beginPath()
    ctx.moveTo(-60 + silkX, y0 + 95)
    ctx.bezierCurveTo(
      W * 0.28 + silkX,
      y0 - 60,
      W * 0.65 + silkX,
      y0 + 130,
      W + 60 + silkX,
      y0 - 30,
    )
    ctx.lineTo(W + 60 + silkX, y0 + 24)
    ctx.bezierCurveTo(
      W * 0.65 + silkX,
      y0 + 184,
      W * 0.28 + silkX,
      y0 - 6,
      -60 + silkX,
      y0 + 146,
    )
    ctx.closePath()
    const gW = ctx.createLinearGradient(0, y0 - 60, W, y0 + 160)
    gW.addColorStop(0, '#0d0d12')
    gW.addColorStop(0.5, '#191922')
    gW.addColorStop(1, '#101016')
    ctx.globalAlpha = 0.6
    ctx.fillStyle = gW
    ctx.fill()
  }
  ctx.globalAlpha = 1

  // 2. Cabo coeso de 32 fibras ópticas atravessando o site inteiro (projetado na viewport)
  const fullCurve = buildFullSiteCurve(W, H, pageH, springX, springY, scenarioLift)
  const totalPts = fullCurve.length

  // Recorta apenas os pontos visíveis na viewport atual (com margem de 140px) para 60fps leves
  let visStart = totalPts
  let visEnd = -1
  const screenCurve: SiteCurvePoint[] = new Array(totalPts)

  for (let i = 0; i < totalPts; i++) {
    const p = fullCurve[i]!
    const sy = p.y - scrollY
    // Acompanhamento suave extra na faixa vertical próxima ao mouse (todas as fibras juntas!)
    const dyBand = (sy - smoothCursorY) / 420
    const bandWeight = Math.exp(-(dyBand * dyBand))
    const px = p.x + springX * 0.34 * bandWeight
    const py = sy + springY * 0.34 * bandWeight

    screenCurve[i] = {
      x: px,
      y: py,
      hw: p.hw,
      nx: p.nx,
      ny: p.ny,
    }

    if (py >= -140 && py <= H + 140) {
      if (i < visStart) visStart = i
      if (i > visEnd) visEnd = i
    }
  }

  if (visEnd <= visStart) return
  const drawFrom = Math.max(0, visStart - 2)
  const drawTo = Math.min(totalPts - 1, visEnd + 2)

  // Halo rubi suave mantendo o feixe visualmente unido como um único tronco óptico
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (let i = drawFrom; i <= drawTo; i++) {
    const p = screenCurve[i]!
    if (i === drawFrom) ctx.moveTo(p.x, p.y)
    else ctx.lineTo(p.x, p.y)
  }
  ctx.strokeStyle = 'rgba(220, 24, 34, 0.11)'
  ctx.lineWidth = 38
  ctx.stroke()

  ctx.strokeStyle = 'rgba(245, 42, 52, 0.14)'
  ctx.lineWidth = 18
  ctx.stroke()

  // 32 fios juntos e alinhados
  for (const st of strands) {
    ctx.beginPath()
    for (let i = drawFrom; i <= drawTo; i++) {
      const p = screenCurve[i]!
      const d = (st.off * 0.82 + Math.sin(i * st.freq * 6 + st.ph + time * 0.65) * st.sway) * p.hw
      const px = p.x + p.nx * d
      const py = p.y + p.ny * d
      if (i === drawFrom) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.strokeStyle = st.col
    ctx.globalAlpha = st.isCore ? 0.78 : 0.46
    ctx.lineWidth = st.isCore ? 1.5 : 1.75
    ctx.stroke()
  }

  // Pulsos fotônicos percorrendo continuamente toda a extensão do site
  if (totalPts > 18) {
    for (const st of strands) {
      if (!st.hasPhoton) continue
      const prog = (time * st.photonSpeed + st.photonOffset) % 1
      const idx = Math.floor(prog * (totalPts - 10))
      if (idx + 8 < drawFrom || idx > drawTo) continue

      const segStart = Math.max(drawFrom, idx)
      const segEnd = Math.min(drawTo, idx + 7)
      if (segEnd <= segStart) continue

      ctx.beginPath()
      for (let k = segStart; k <= segEnd; k++) {
        const pk = screenCurve[k]!
        const dk =
          (st.off * 0.82 + Math.sin(k * st.freq * 6 + st.ph + time * 0.65) * st.sway) * pk.hw
        const xk = pk.x + pk.nx * dk
        const yk = pk.y + pk.ny * dk
        if (k === segStart) ctx.moveTo(xk, yk)
        else ctx.lineTo(xk, yk)
      }
      ctx.strokeStyle = '#ffe5e2'
      ctx.globalAlpha = 0.92
      ctx.lineWidth = 2.4
      ctx.stroke()
    }
  }

  ctx.globalAlpha = 1
}

function tick(now: number) {
  const dt = Math.min(Math.max((now - lastTs) / 1000, 0), 0.05)
  lastTs = now
  elapsed += dt

  // Mola suave e contida (sem chacoalhar nem espalhar os fios) seguindo o sentido do mouse
  const OMEGA = 3.5
  const ZETA = 0.96
  const ax = -2 * ZETA * OMEGA * velX - OMEGA * OMEGA * (springX - targetX)
  const ay = -2 * ZETA * OMEGA * velY - OMEGA * OMEGA * (springY - targetY)
  const al = -2 * ZETA * OMEGA * velLift - OMEGA * OMEGA * (scenarioLift - targetLift)

  velX += ax * dt
  springX += velX * dt
  velY += ay * dt
  springY += velY * dt
  velLift += al * dt
  scenarioLift += velLift * dt
  smoothCursorY += (cursorScreenY - smoothCursorY) * Math.min(1, dt * 5)

  drawSiteBackground(elapsed)
  rafId = requestAnimationFrame(tick)
}

function syncAnimationLoop() {
  cancelAnimationFrame(rafId)
  if (document.hidden || reduceMotionQuery?.matches) {
    drawSiteBackground(elapsed)
    return
  }
  lastTs = performance.now()
  rafId = requestAnimationFrame(tick)
}

function onWindowPointerMove(event: PointerEvent) {
  const vw = Math.max(window.innerWidth, 1)
  const vh = Math.max(window.innerHeight, 1)
  // Movimento contido e elegante no exato sentido do mouse (+X para direita, +Y para baixo)
  targetX = (event.clientX / vw - 0.5) * 44
  targetY = (event.clientY / vh - 0.5) * 34
  cursorScreenY = event.clientY
}

function onWindowBlur() {
  targetX = 0
  targetY = 0
}

onMounted(() => {
  updatePageMetrics()

  reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduceMotionQuery.addEventListener('change', syncAnimationLoop)
  document.addEventListener('visibilitychange', syncAnimationLoop)
  window.addEventListener('pointermove', onWindowPointerMove, { passive: true })
  window.addEventListener('blur', onWindowBlur)

  resizeObserver = new ResizeObserver(() => {
    updatePageMetrics()
    drawSiteBackground(elapsed)
  })
  if (pageRootRef.value) resizeObserver.observe(pageRootRef.value)

  drawSiteBackground(0)
  syncAnimationLoop()
  applyRouteHash(route.hash)
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  reduceMotionQuery?.removeEventListener('change', syncAnimationLoop)
  document.removeEventListener('visibilitychange', syncAnimationLoop)
  window.removeEventListener('pointermove', onWindowPointerMove)
  window.removeEventListener('blur', onWindowBlur)
  resizeObserver?.disconnect()
})
</script>

<template>
  <main ref="pageRootRef" class="corp-world relative overflow-x-clip">
    <canvas
      ref="siteFiberCanvasRef"
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-0 size-full"
    />

    <SectionProgressRail :sections="railSections" />

    <!-- =====================================================================
         PALCO 1: ABERTURA ORGÂNICA + FEIXE VIVO DE 32 FIOS DE FIBRA ÓPTICA
         ===================================================================== -->
    <section
      id="palco"
      class="hero-stage relative z-10 overflow-hidden pb-20 sm:pb-24"
    >

      <!-- Cápsula Flutuante Duxnet Corporate -->
      <div class="px-4 pt-4 sm:px-8 sm:pt-6">
        <header
          class="corp-capsule mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full px-4 sm:h-[4.25rem] sm:px-6"
        >
          <RouterLink
            to="/"
            class="inline-flex items-center gap-3.5 outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            aria-label="Voltar para a página inicial da Duxnet"
          >
            <span v-if="logoFailed" class="text-xl font-bold tracking-tight text-white">
              dux<span class="text-[#ff2a33]">net</span>
            </span>
            <img
              v-else
              :src="darkLogoSrc"
              alt="Duxnet"
              class="h-7 w-auto sm:h-8"
              @error="logoFailed = true"
            />
            <span
              class="hidden border-l border-[#383846] pl-3.5 text-xs font-medium text-[#b8b8c0] sm:inline"
            >
              Atendimento Executivo
            </span>
          </RouterLink>

          <nav class="hidden items-center gap-7 text-sm font-medium text-[#b8b8c0] lg:flex">
            <button
              type="button"
              class="cursor-pointer transition-colors hover:text-white"
              @click="scrollToId('palco')"
            >
              Cenários
            </button>
            <button
              type="button"
              class="cursor-pointer transition-colors hover:text-white"
              @click="scrollToId('topologia')"
            >
              Topologia viva
            </button>
            <button
              type="button"
              class="cursor-pointer transition-colors hover:text-white"
              @click="scrollToId('concierge')"
            >
              Mesa concierge
            </button>
            <button
              type="button"
              class="cursor-pointer transition-colors hover:text-white"
              @click="scrollToId('continuidade')"
            >
              Operação 7 dias
            </button>
          </nav>

          <div class="flex items-center gap-3">
            <a
              :href="whatsappLink('Olá! Vim pelo canal Duxnet Corporate e gostaria de atendimento empresarial.')"
              target="_blank"
              rel="noopener noreferrer"
              class="hidden text-xs font-semibold text-[#b8b8c0] tabular-nums transition-colors hover:text-white sm:inline-block sm:text-sm"
            >
              (69) 3441-6060
            </a>
            <button
              type="button"
              class="corp-primary-btn cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:px-5 sm:text-sm"
              @click="scrollToId('concierge')"
            >
              Iniciar atendimento
            </button>
            <button
              type="button"
              class="flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#383846] bg-[#14141a] text-white lg:hidden"
              :aria-expanded="mobileNavOpen"
              aria-label="Alternar navegação da página empresarial"
              @click="mobileNavOpen = !mobileNavOpen"
            >
              <Icon :icon="mobileNavOpen ? 'lucide:x' : 'lucide:menu'" class="size-4" />
            </button>
          </div>
        </header>

        <!-- Atalhos mobile -->
        <div
          v-if="mobileNavOpen"
          class="mx-auto mt-2 flex max-w-6xl flex-wrap gap-2 rounded-3xl border border-[#383846] bg-[#14141a]/95 p-3 backdrop-blur-xl lg:hidden"
        >
          <button
            type="button"
            class="rounded-full border border-[#262630] px-3.5 py-2 text-xs font-medium text-[#fafafa]"
            @click="scrollToId('palco')"
          >
            Cenários
          </button>
          <button
            type="button"
            class="rounded-full border border-[#262630] px-3.5 py-2 text-xs font-medium text-[#fafafa]"
            @click="scrollToId('topologia')"
          >
            Topologia viva
          </button>
          <button
            type="button"
            class="rounded-full border border-[#262630] px-3.5 py-2 text-xs font-medium text-[#fafafa]"
            @click="scrollToId('concierge')"
          >
            Mesa concierge
          </button>
          <button
            type="button"
            class="rounded-full border border-[#262630] px-3.5 py-2 text-xs font-medium text-[#fafafa]"
            @click="scrollToId('continuidade')"
          >
            Operação 7 dias
          </button>
        </div>
      </div>

      <!-- Conteúdo principal da Hero -->
      <div
        class="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12"
      >
        <div class="flex flex-col items-start gap-6">
          <h1
            class="text-4xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#fafafa] sm:text-5xl lg:text-[3.5rem]"
          >
            Engenharia local para empresas que não podem cair.
          </h1>

          <p class="max-w-xl text-base leading-relaxed text-[#b8b8c0] sm:text-lg">
            Um canal executivo direto com a equipe própria da Duxnet em Rondônia e Mato Grosso para
            desenhar conectividade, roteamento, voz e ponto eletrônico sob medida.
          </p>

          <div class="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              class="corp-primary-btn inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-6 text-sm font-semibold text-white"
              @click="scrollToId('concierge')"
            >
              Montar dossiê de atendimento
            </button>
            <button
              type="button"
              class="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-[#383846] bg-[#08080b]/85 px-6 text-sm font-semibold text-[#fafafa] backdrop-blur-md transition-colors hover:border-[#ff2a33]"
              @click="scrollToId('topologia')"
            >
              Ver topologia da operação
            </button>
          </div>
        </div>

        <!-- Lente Viva do Cenário Operacional -->
        <div class="glass-lens flex flex-col gap-5 rounded-[1.75rem] p-6 sm:p-8">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-medium text-[#a1a1aa]">Cenário em foco na engenharia</span>
            <span
              class="rounded-full bg-[#ff2a33]/25 px-3 py-1 text-xs font-semibold text-[#ffd9d6]"
            >
              {{ activeScenario.badge }}
            </span>
          </div>

          <h2 class="text-2xl leading-tight font-extrabold tracking-[-0.025em] text-[#fafafa]">
            {{ activeScenario.title }}
          </h2>

          <p class="text-sm leading-relaxed text-[#b8b8c0] sm:text-[0.9375rem]">
            {{ activeScenario.description }}
          </p>

          <div class="flex flex-wrap gap-2 pt-1">
            <span
              v-for="mod in activeScenario.modules"
              :key="mod"
              class="rounded-full border border-[#383846] bg-[#0b0b0f] px-3 py-1.5 text-xs font-semibold text-[#fafafa]"
            >
              {{ mod }}
            </span>
          </div>

          <div
            class="flex items-center justify-between gap-3 border-t border-[#262630] pt-3.5 text-xs"
          >
            <span class="text-[#a1a1aa] tabular-nums">Fila técnica 7 dias, inclusive domingos</span>
            <button
              type="button"
              class="cursor-pointer font-semibold text-[#fafafa] underline decoration-[#383846] underline-offset-4 transition-colors hover:text-[#ffd9d6] hover:decoration-[#ff2a33]"
              @click="selectScenario(activeScenario, true)"
            >
              Carregar no dossiê
            </button>
          </div>
        </div>
      </div>

      <!-- Barra orgânica protegida de seleção de cenários -->
      <div class="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
        <div
          class="inline-flex flex-wrap items-center gap-2.5 rounded-3xl border border-[#383846] bg-[#08080b]/85 px-4 py-2.5 backdrop-blur-xl sm:rounded-full sm:px-5"
        >
          <span class="mr-1 text-xs font-medium text-[#b8b8c0] sm:text-[0.8125rem]">
            Realidade da empresa:
          </span>
          <button
            v-for="spec in scenarios"
            :key="spec.key"
            type="button"
            :aria-pressed="activeScenarioKey === spec.key"
            class="scenario-pill cursor-pointer rounded-full px-4 py-2 text-xs font-medium sm:text-[0.8125rem]"
            :class="activeScenarioKey === spec.key ? 'is-selected' : ''"
            @click="selectScenario(spec)"
          >
            {{ spec.pillLabel }}
          </button>
        </div>
      </div>

    </section>

    <!-- =====================================================================
         PALCO 2: TOPOLOGIA VIVA DA OPERAÇÃO (1 TRONCO → 5 ARTÉRIAS)
         ===================================================================== -->
    <section
      id="topologia"
      class="relative z-10 scroll-mt-6 overflow-hidden border-t border-white/[0.06] px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-28"
    >

      <div class="mx-auto flex max-w-6xl flex-col gap-10">
        <div
          v-reveal
          class="grid items-end gap-6 lg:grid-cols-[1.08fr_1fr] lg:gap-12"
        >
          <h2
            class="text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] text-[#fafafa] sm:text-[2.75rem]"
          >
            Um único tronco óptico ramificado por toda a operação.
          </h2>
          <p class="text-base leading-relaxed text-[#b8b8c0] sm:text-lg">
            Selecione qualquer artéria abaixo para inspecionar como nossa engenharia isola e entrega
            cada frente configurada, sem depender de terceiros.
          </p>
        </div>

        <!-- Seletores rápidos em telas pequenas -->
        <div class="flex flex-wrap gap-2 md:hidden">
          <button
            v-for="node in topologyNodes"
            :key="node.key"
            type="button"
            :aria-pressed="activeNodeKey === node.key"
            class="cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
            :class="
              activeNodeKey === node.key
                ? 'border-[#ff2a33] bg-[#ff2a33]/20 text-white'
                : 'border-[#383846] bg-[#14141a] text-[#b8b8c0]'
            "
            @click="activeNodeKey = node.key"
          >
            {{ node.shortLabel }}
          </button>
        </div>

        <!-- Vaso Orgânico da Planta Viva de Rede -->
        <div
          v-reveal="90"
          class="topo-vessel grid items-center gap-8 rounded-[2.125rem] p-5 sm:p-9 lg:grid-cols-[1.52fr_1fr]"
        >
          <!-- Diagrama SVG Interativo -->
          <div class="hidden md:block">
            <svg
              viewBox="0 0 680 410"
              class="h-auto w-full overflow-visible"
              role="group"
              aria-label="Diagrama interativo das cinco artérias da rede empresarial Duxnet"
            >
              <defs>
                <linearGradient id="duxTrunkGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#8c0b13" />
                  <stop offset="55%" stop-color="#ff2a33" />
                  <stop offset="100%" stop-color="#ffd9d6" />
                </linearGradient>
                <radialGradient id="duxCoreHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#ff2a33" stop-opacity="0.46" />
                  <stop offset="100%" stop-color="#ff2a33" stop-opacity="0" />
                </radialGradient>
              </defs>

              <!-- Tronco principal -->
              <path
                d="M 12 205 C 66 205, 102 205, 156 205"
                fill="none"
                stroke="url(#duxTrunkGrad)"
                stroke-width="6"
                stroke-linecap="round"
              />
              <circle cx="20" cy="205" r="6" fill="#ffd9d6" />
              <text x="16" y="184" fill="#b8b8c0" font-size="12" font-weight="600">
                Backbone Duxnet RO/MT
              </text>

              <!-- 5 Artérias Bézier + Pulsos Fotônicos -->
              <template v-for="node in topologyNodes" :key="node.key">
                <path
                  class="topo-branch"
                  :class="{ 'is-active': activeNodeKey === node.key }"
                  :d="node.branchPath"
                />
                <path
                  class="topo-pulse"
                  :class="{ 'is-active': activeNodeKey === node.key }"
                  :d="node.branchPath"
                />
              </template>

              <!-- Núcleo RB Core MikroTik -->
              <circle cx="202" cy="205" r="68" fill="url(#duxCoreHalo)" />
              <circle
                cx="202"
                cy="205"
                r="46"
                fill="#0b0b0f"
                stroke="#ff2a33"
                stroke-width="2.5"
              />
              <text
                x="202"
                y="201"
                text-anchor="middle"
                fill="#fafafa"
                font-size="13"
                font-weight="800"
              >
                RB Core
              </text>
              <text
                x="202"
                y="216"
                text-anchor="middle"
                fill="#a1a1aa"
                font-size="9.5"
                font-weight="600"
              >
                MikroTik
              </text>

              <!-- Nós clicáveis e acessíveis via teclado -->
              <g
                v-for="node in topologyNodes"
                :key="`node-${node.key}`"
                class="cursor-pointer outline-none"
                :transform="`translate(456, ${node.y})`"
                tabindex="0"
                role="button"
                :aria-pressed="activeNodeKey === node.key"
                :aria-label="`Inspecionar artéria ${node.shortLabel}`"
                @click="activeNodeKey = node.key"
                @keydown.enter.prevent="activeNodeKey = node.key"
                @keydown.space.prevent="activeNodeKey = node.key"
              >
                <rect
                  width="212"
                  height="44"
                  rx="22"
                  :fill="activeNodeKey === node.key ? '#1b1b24' : '#0b0b0f'"
                  :stroke="activeNodeKey === node.key ? '#ff2a33' : '#383846'"
                  :stroke-width="activeNodeKey === node.key ? '1.8' : '1.2'"
                />
                <circle
                  cx="22"
                  cy="22"
                  :r="activeNodeKey === node.key ? 6 : 5"
                  :fill="activeNodeKey === node.key ? '#ffd9d6' : '#ff2a33'"
                />
                <text
                  x="38"
                  y="27"
                  :fill="activeNodeKey === node.key ? '#fafafa' : '#b8b8c0'"
                  font-size="13"
                  :font-weight="activeNodeKey === node.key ? '600' : '500'"
                >
                  {{ node.shortLabel }}
                </text>
              </g>
            </svg>
          </div>

          <!-- Painel Inspetor da Artéria Selecionada -->
          <div
            class="flex flex-col gap-4 rounded-[1.625rem] border border-[#383846] bg-[#0b0b0f] p-6 sm:p-7"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-semibold text-[#ff2a33]">Artéria selecionada</span>
              <span class="text-[#a1a1aa] tabular-nums">{{ activeTopologyNode.tag }}</span>
            </div>

            <h3 class="text-2xl leading-tight font-extrabold tracking-[-0.02em] text-[#fafafa]">
              {{ activeTopologyNode.title }}
            </h3>

            <p class="text-sm leading-relaxed text-[#b8b8c0] sm:text-[0.9375rem]">
              {{ activeTopologyNode.description }}
            </p>

            <ul
              class="flex flex-col gap-2 border-t border-[#262630] pt-3.5 text-xs text-[#b8b8c0] sm:text-[0.8125rem]"
            >
              <li
                v-for="line in activeTopologyNode.deliverables"
                :key="line"
                class="flex items-start gap-2"
              >
                <Icon icon="lucide:check" class="mt-0.5 size-4 shrink-0 text-[#ff2a33]" />
                <span>{{ line }}</span>
              </li>
            </ul>

            <button
              type="button"
              class="mt-1 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#ff2a33] px-5 text-sm font-semibold transition-colors"
              :class="
                isActiveNodeIncluded
                  ? 'bg-[#ff2a33] text-white'
                  : 'bg-[#ff2a33]/15 text-[#fafafa] hover:bg-[#ff2a33]/25'
              "
              @click="toggleArtery(activeNodeKey)"
            >
              <Icon
                :icon="isActiveNodeIncluded ? 'lucide:circle-check' : 'lucide:plus-circle'"
                class="size-4"
              />
              {{
                isActiveNodeIncluded
                  ? 'Incluído no seu dossiê executivo'
                  : 'Adicionar esta artéria ao dossiê'
              }}
            </button>
          </div>
        </div>
      </div>

    </section>

    <!-- =====================================================================
         PALCO 3: MESA CONCIERGE & DOSSIÊ TÉCNICO EXECUTIVO B2B
         ===================================================================== -->
    <section
      id="concierge"
      class="relative z-10 scroll-mt-6 overflow-hidden border-t border-white/[0.06] px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-28"
    >

      <div class="mx-auto flex max-w-6xl flex-col gap-11">
        <div v-reveal class="flex max-w-2xl flex-col gap-3.5">
          <h2
            class="text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] text-[#fafafa] sm:text-[2.75rem]"
          >
            Mesa concierge de engenharia e atendimento.
          </h2>
          <p class="text-base leading-relaxed text-[#b8b8c0] sm:text-lg">
            Monte o perfil da operação ao lado. Seu dossiê técnico é atualizado na hora para iniciar
            conversa direta, pedir análise presencial gratuita ou gerar escopo formal.
          </p>
        </div>

        <div class="grid items-start gap-8 lg:grid-cols-[1.26fr_1fr] lg:gap-9">
          <!-- Controles táteis consultivos -->
          <div
            v-reveal
            class="flex flex-col gap-6 rounded-[1.875rem] border border-[#383846] bg-[#14141a]/88 p-6 backdrop-blur-xl sm:p-8"
          >
            <!-- 1. Modalidade -->
            <div class="flex flex-col gap-2.5">
              <span class="text-sm font-semibold text-[#fafafa]">
                Como prefere iniciar o atendimento?
              </span>
              <div class="grid gap-2.5 sm:grid-cols-3">
                <button
                  type="button"
                  :aria-pressed="attendanceMode === 'whatsapp'"
                  class="tactile-choice flex cursor-pointer flex-col gap-0.5 rounded-2xl p-3.5 text-left"
                  :class="{ 'is-active': attendanceMode === 'whatsapp' }"
                  @click="attendanceMode = 'whatsapp'"
                >
                  <strong class="text-sm text-[#fafafa]">WhatsApp direto</strong>
                  <span class="text-xs text-[#a1a1aa]">Consultor B2B imediato</span>
                </button>
                <button
                  type="button"
                  :aria-pressed="attendanceMode === 'visita'"
                  class="tactile-choice flex cursor-pointer flex-col gap-0.5 rounded-2xl p-3.5 text-left"
                  :class="{ 'is-active': attendanceMode === 'visita' }"
                  @click="attendanceMode = 'visita'"
                >
                  <strong class="text-sm text-[#fafafa]">Visita técnica</strong>
                  <span class="text-xs text-[#a1a1aa]">Análise gratuita no local</span>
                </button>
                <button
                  type="button"
                  :aria-pressed="attendanceMode === 'email'"
                  class="tactile-choice flex cursor-pointer flex-col gap-0.5 rounded-2xl p-3.5 text-left"
                  :class="{ 'is-active': attendanceMode === 'email' }"
                  @click="attendanceMode = 'email'"
                >
                  <strong class="text-sm text-[#fafafa]">Escopo por e-mail</strong>
                  <span class="text-xs text-[#a1a1aa]">Compras e multiunidades</span>
                </button>
              </div>
            </div>

            <!-- 2. Identificação -->
            <div class="grid gap-3 sm:grid-cols-2">
              <label class="flex flex-col gap-1.5 text-xs font-medium text-[#b8b8c0]">
                Empresa ou operação
                <input
                  v-model="companyName"
                  type="text"
                  maxlength="80"
                  placeholder="Ex.: Supermercado Alvorada"
                  class="min-h-12 rounded-2xl border border-[#383846] bg-[#0b0b0f] px-4 text-sm font-normal text-[#fafafa] outline-none placeholder:text-[#71717a] focus:border-[#ff2a33]"
                />
              </label>
              <label class="flex flex-col gap-1.5 text-xs font-medium text-[#b8b8c0]">
                Responsável (TI, RH ou direção)
                <input
                  v-model="contactPerson"
                  type="text"
                  maxlength="80"
                  placeholder="Seu nome e setor"
                  class="min-h-12 rounded-2xl border border-[#383846] bg-[#0b0b0f] px-4 text-sm font-normal text-[#fafafa] outline-none placeholder:text-[#71717a] focus:border-[#ff2a33]"
                />
              </label>
            </div>

            <!-- Seletor de turno quando Visita Técnica -->
            <div
              v-if="attendanceMode === 'visita'"
              class="flex flex-col gap-2.5 rounded-2xl border border-[#262630] bg-[#0b0b0f] p-4"
            >
              <span class="text-xs font-semibold text-[#fafafa]">
                Melhor período para o técnico avaliar o endereço
              </span>
              <div class="grid gap-2.5 sm:grid-cols-2">
                <button
                  v-for="shift in ['Manhã (08h às 12h)', 'Tarde (14h às 18h)']"
                  :key="shift"
                  type="button"
                  :aria-pressed="visitShift === shift"
                  class="tactile-choice cursor-pointer rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                  :class="{ 'is-active': visitShift === shift }"
                  @click="visitShift = shift"
                >
                  {{ shift }}
                </button>
              </div>
            </div>

            <!-- 3. Localidade / Base Regional -->
            <div class="flex flex-col gap-2.5">
              <span class="text-sm font-semibold text-[#fafafa]">
                Onde está localizada a unidade?
              </span>
              <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <button
                  v-for="region in regions"
                  :key="region.city"
                  type="button"
                  :aria-pressed="selectedRegion.city === region.city"
                  class="tactile-choice cursor-pointer rounded-2xl px-3 py-2.5 text-xs font-semibold sm:text-[0.8125rem]"
                  :class="{ 'is-active': selectedRegion.city === region.city }"
                  @click="selectedRegion = region"
                >
                  {{ region.shortLabel }}
                </button>
              </div>
            </div>

            <!-- 4. Porte -->
            <div class="flex flex-col gap-2.5">
              <span class="text-sm font-semibold text-[#fafafa]">
                Dispositivos e equipe simultânea
              </span>
              <div class="grid gap-2 sm:grid-cols-3">
                <button
                  v-for="tier in sizeTiers"
                  :key="tier.id"
                  type="button"
                  :aria-pressed="selectedSize.id === tier.id"
                  class="tactile-choice cursor-pointer rounded-2xl px-3 py-3 text-xs font-semibold sm:text-[0.8125rem]"
                  :class="{ 'is-active': selectedSize.id === tier.id }"
                  @click="selectedSize = tier"
                >
                  {{ tier.label }}
                </button>
              </div>
            </div>

            <!-- 5. Artérias incluídas -->
            <div class="flex flex-col gap-2.5">
              <span class="text-sm font-semibold text-[#fafafa]">
                Artérias incluídas no projeto
              </span>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="art in arteryOptions"
                  :key="art.key"
                  type="button"
                  :aria-pressed="selectedArteries.includes(art.key)"
                  class="tactile-choice cursor-pointer rounded-full px-4 py-2 text-xs font-semibold sm:text-[0.8125rem]"
                  :class="{ 'is-active': selectedArteries.includes(art.key) }"
                  @click="toggleArtery(art.key)"
                >
                  {{ art.label }}
                </button>
              </div>
            </div>
          </div>

          <!-- Credencial / Dossiê Técnico VIP Duxnet -->
          <aside
            v-reveal="120"
            class="dossier-card flex flex-col gap-5 rounded-[1.875rem] p-6 sm:p-8 lg:sticky lg:top-8"
          >
            <div
              class="h-[3px] w-20 rounded-full bg-linear-to-r from-[#ff2a33] to-[#ffd9d6]"
            ></div>

            <div class="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 class="text-2xl font-extrabold tracking-[-0.02em] text-[#fafafa]">
                  Dossiê Técnico B2B
                </h3>
                <p class="text-sm text-[#b8b8c0]">{{ dossierDisplayCompany }}</p>
              </div>
              <span
                class="rounded-full bg-[#4ade80]/15 px-3 py-1 text-xs font-semibold text-[#4ade80]"
              >
                Viabilidade sem custo
              </span>
            </div>

            <div
              class="flex flex-col gap-3.5 rounded-2xl border border-[#262630] bg-[#0b0b0f]/80 p-5"
            >
              <div class="flex flex-col gap-1">
                <span class="text-xs text-[#a1a1aa]">Base regional responsável</span>
                <strong class="text-sm text-[#fafafa]">{{ selectedRegion.base }}</strong>
              </div>

              <div class="h-px bg-[#262630]"></div>

              <div class="flex flex-col gap-1">
                <span class="text-xs text-[#a1a1aa]">Arquitetura-base recomendada</span>
                <strong class="text-[0.9375rem] text-[#ffd9d6]">
                  {{ selectedSize.architecture }}
                </strong>
              </div>

              <div class="h-px bg-[#262630]"></div>

              <div class="flex flex-col gap-2">
                <span class="text-xs text-[#a1a1aa]">
                  Escopo integrado ({{ selectedArteryLabels.length }}
                  {{ selectedArteryLabels.length === 1 ? 'frente' : 'frentes' }})
                </span>
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="label in selectedArteryLabels"
                    :key="label"
                    class="rounded-full border border-[#383846] bg-[#1b1b24] px-3 py-1 text-xs font-semibold text-[#fafafa]"
                  >
                    {{ label }}
                  </span>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between px-1 text-xs text-[#b8b8c0] sm:text-sm">
              <span>Regime de suporte</span>
              <strong class="text-[#fafafa] tabular-nums">
                Prioritário 7 dias (domingos inclusos)
              </strong>
            </div>

            <a
              :href="dossierActionHref"
              :target="attendanceMode === 'email' ? undefined : '_blank'"
              :rel="attendanceMode === 'email' ? undefined : 'noopener noreferrer'"
              class="corp-primary-btn flex min-h-[3.375rem] w-full items-center justify-center gap-2 rounded-full px-6 text-center text-sm font-bold text-white sm:text-[0.9375rem]"
            >
              <Icon
                :icon="
                  attendanceMode === 'email'
                    ? 'lucide:mail'
                    : attendanceMode === 'visita'
                      ? 'lucide:calendar-check'
                      : 'mdi:whatsapp'
                "
                class="size-5 shrink-0"
              />
              {{ dossierActionLabel }}
            </a>

            <div class="flex flex-col items-center gap-2">
              <button
                type="button"
                class="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#b8b8c0] underline decoration-[#383846] underline-offset-4 transition-colors hover:text-white"
                @click="copyScopeToClipboard"
              >
                <Icon
                  :icon="copiedScope ? 'lucide:check' : 'lucide:copy'"
                  class="size-3.5 text-[#ff2a33]"
                />
                {{ copiedScope ? 'Escopo copiado para a área de transferência' : 'Copiar resumo técnico do dossiê' }}
              </button>
              <p class="text-center text-xs text-[#a1a1aa] tabular-nums">
                Mesa comercial: seg–sex 08h às 18h, sáb até 12h — (69) 3441-6060
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         PALCO 4: RÉGUA DE CONTINUIDADE 7 DIAS & RODAPÉ EXECUTIVO
         ===================================================================== -->
    <section
      id="continuidade"
      class="continuidade-stage relative z-10 scroll-mt-6 overflow-hidden border-t border-white/[0.06] px-5 pt-20 pb-14 sm:px-8 sm:pt-24"
    >
      <div class="mx-auto flex max-w-6xl flex-col gap-11">
        <div v-reveal class="grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
          <h2
            class="text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#fafafa] sm:text-[2.5rem]"
          >
            Enquanto operadoras comuns param na sexta, sua fila prioritária segue aberta.
          </h2>
          <p class="text-base leading-relaxed text-[#b8b8c0] sm:text-[1.0625rem]">
            Desde 2008 em Rondônia e Mato Grosso com rede, técnicos de campo e consultoria Secullum
            próprios — sem empurrar sua empresa para call center fora do estado.
          </p>
        </div>

        <!-- Régua Visual Viva dos 7 Dias -->
        <div
          v-reveal="90"
          class="flex flex-col gap-5 rounded-[1.625rem] border border-[#383846] bg-[#14141a]/88 p-6 backdrop-blur-xl sm:p-8"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <strong class="text-base font-bold text-[#fafafa]">
              Cobertura contínua do suporte técnico empresarial
            </strong>
            <span class="text-xs font-semibold text-[#ffd9d6] tabular-nums sm:text-[0.8125rem]">
              Preferência automática na fila todos os dias
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            <div
              v-for="item in weekDays"
              :key="item.day"
              class="flex flex-col gap-1.5 rounded-2xl border p-3.5"
              :class="
                item.weekend
                  ? 'border-[#ff2a33] bg-[#ff2a33]/15 sm:col-span-2 lg:col-span-1'
                  : 'border-[#262630] bg-[#0b0b0f]'
              "
            >
              <span class="text-[0.8125rem] font-bold text-[#fafafa]">{{ item.day }}</span>
              <span
                class="text-xs tabular-nums"
                :class="item.weekend ? 'text-[#ffd9d6]' : 'text-[#a1a1aa]'"
              >
                {{ item.hours }}
              </span>
              <div
                class="mt-1 h-1 rounded-full"
                :class="item.weekend ? 'bg-[#ffd9d6]' : 'bg-[#ff2a33]'"
              ></div>
            </div>
          </div>
        </div>

        <!-- Rodapé Executivo Integrado -->
        <footer
          class="flex flex-col gap-6 border-t border-[#262630] pt-8 text-xs text-[#a1a1aa]"
        >
          <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div class="flex flex-wrap items-center gap-5">
              <RouterLink to="/" aria-label="Voltar para a página principal da Duxnet">
                <span v-if="logoFailed" class="text-lg font-bold text-white">
                  dux<span class="text-[#ff2a33]">net</span>
                </span>
                <img
                  v-else
                  :src="darkLogoSrc"
                  alt="Duxnet"
                  class="h-7 w-auto"
                  @error="logoFailed = true"
                />
              </RouterLink>
              <div
                class="flex flex-wrap gap-x-5 gap-y-1 border-l border-[#262630] pl-5 text-[#a1a1aa]"
              >
                <span>DUX TELECOM LTDA</span>
                <span>CNPJ 09.443.451/0001-78</span>
                <span>Rondônia e Mato Grosso desde 2008</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-5 text-[0.8125rem] tabular-nums">
              <RouterLink
                to="/"
                class="text-[#b8b8c0] transition-colors hover:text-white"
              >
                Página residencial
              </RouterLink>
              <RouterLink
                to="/perguntas-frequentes"
                class="text-[#b8b8c0] transition-colors hover:text-white"
              >
                Perguntas frequentes
              </RouterLink>
              <RouterLink
                to="/documentos"
                class="text-[#b8b8c0] transition-colors hover:text-white"
              >
                Documentos
              </RouterLink>
              <a
                :href="CLIENT_AREA_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[#b8b8c0] transition-colors hover:text-white"
              >
                Área do cliente
              </a>
              <a
                :href="whatsappLink('Olá! Vim pelo canal Duxnet Corporate.')"
                target="_blank"
                rel="noopener noreferrer"
                class="font-semibold text-[#fafafa] underline decoration-[#383846] underline-offset-4 hover:decoration-[#ff2a33]"
              >
                (69) 3441-6060
              </a>
              <a
                href="mailto:contato@duxnet.com.br"
                class="font-semibold text-[#fafafa] underline decoration-[#383846] underline-offset-4 hover:decoration-[#ff2a33]"
              >
                contato@duxnet.com.br
              </a>
            </div>
          </div>

          <div
            class="flex flex-col items-center justify-between gap-3 border-t border-[#262630]/70 pt-5 sm:flex-row"
          >
            <span>© 2008–{{ currentYear }} Duxnet · Canal Executivo B2B</span>
            <JeanSignatureBadge variant="dark" />
          </div>
        </footer>
      </div>
    </section>
  </main>
</template>

<style scoped>
.corp-world {
  background-color: #0b0b0f;
  color: #fafafa;
}

.hero-stage {
  background: radial-gradient(44rem 28rem at 74% 38%, rgb(255 42 51 / 0.14), transparent 74%);
}

.continuidade-stage {
  background: radial-gradient(40rem 20rem at 50% 0%, rgb(255 42 51 / 0.12), transparent 72%);
}

.corp-world h1,
.corp-world h2 {
  text-shadow: 0 2px 24px rgb(8 8 11 / 0.85);
}

.corp-capsule {
  background: rgb(20 20 26 / 0.82);
  backdrop-filter: blur(18px);
  border: 1px solid #383846;
  box-shadow: 0 20px 50px -24px rgb(0 0 0 / 0.75);
}

.corp-primary-btn {
  background: linear-gradient(125deg, #f2323a, #d20a14);
  border: 1px solid #f2323a;
  box-shadow: 0 12px 28px -10px rgb(255 42 51 / 0.58);
  transition:
    transform 0.16s ease-out,
    box-shadow 0.18s ease-out;
}

.corp-primary-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 16px 34px -10px rgb(255 42 51 / 0.72);
}

.glass-lens {
  background: linear-gradient(155deg, rgb(27 27 36 / 0.9), rgb(8 8 11 / 0.93));
  backdrop-filter: blur(20px);
  border: 1px solid #383846;
  box-shadow:
    0 32px 70px -28px rgb(0 0 0 / 0.92),
    inset 0 1px 0 rgb(255 255 255 / 0.08);
}

.scenario-pill {
  border: 1px solid #383846;
  background: rgb(20 20 26 / 0.74);
  color: #b8b8c0;
  transition:
    transform 0.18s ease-out,
    border-color 0.18s ease-out,
    color 0.18s ease-out,
    background-color 0.18s ease-out;
}

.scenario-pill:hover {
  color: #fafafa;
  border-color: #71717a;
  transform: translateY(-1px);
}

.scenario-pill.is-selected {
  border-color: #ff2a33;
  background: rgb(255 42 51 / 0.2);
  color: #fafafa;
  font-weight: 600;
  box-shadow: 0 10px 28px -12px rgb(255 42 51 / 0.6);
}

.topo-vessel {
  background:
    radial-gradient(33rem 22rem at 18% 50%, rgb(255 42 51 / 0.13), transparent 72%),
    rgb(20 20 26 / 0.88);
  backdrop-filter: blur(18px);
  border: 1px solid #383846;
}

.topo-branch {
  fill: none;
  stroke: #383846;
  stroke-width: 2.2;
  transition:
    stroke 0.22s ease-out,
    stroke-width 0.22s ease-out;
}

.topo-branch.is-active {
  stroke: #ff2a33;
  stroke-width: 3.4;
}

.topo-pulse {
  fill: none;
  stroke: #ffd9d6;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-dasharray: 14 190;
  animation: pulseFlow 3.4s linear infinite;
  opacity: 0.35;
}

.topo-pulse.is-active {
  opacity: 1;
  stroke-width: 3.4;
}

@keyframes pulseFlow {
  from {
    stroke-dashoffset: 204;
  }
  to {
    stroke-dashoffset: 0;
  }
}

.tactile-choice {
  border: 1px solid #383846;
  background: #14141a;
  color: #b8b8c0;
  transition:
    border-color 0.16s ease-out,
    background-color 0.16s ease-out,
    color 0.16s ease-out;
}

.tactile-choice:hover {
  border-color: #525263;
  color: #fafafa;
}

.tactile-choice.is-active {
  border-color: #ff2a33;
  background: rgb(255 42 51 / 0.16);
  color: #fafafa;
}

.dossier-card {
  background:
    radial-gradient(24rem 16rem at 92% 8%, rgb(255 42 51 / 0.26), transparent 70%),
    linear-gradient(165deg, #1b1b24, #08080b);
  border: 1px solid #383846;
  box-shadow: 0 34px 80px -30px rgb(0 0 0 / 0.92);
}

@media (prefers-reduced-motion: reduce) {
  .topo-pulse {
    animation: none;
    opacity: 0.7;
  }

  .corp-primary-btn,
  .scenario-pill,
  .tactile-choice {
    transition: none;
  }

  .corp-primary-btn:hover,
  .scenario-pill:hover {
    transform: none;
  }
}
</style>
