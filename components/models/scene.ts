import { CX, CY, box, flat, px } from '@/lib/iso'

type Spot = [number, number, number?]
type Place = { x: number; y: number; z: number; o: number }
type Goals = Record<string, Omit<Place, 'z'>>
type Part = { id: string; cls: string; inner: string; ground?: boolean }
type Piece = Place & {
  ground?: boolean
  el: SVGGElement
  tween: {
    from: Place
    to: Place
    instant: boolean
    done: () => void
    start: number
    hop: number
  } | null
}

// Small isometric scenes whose pieces move between arrangements.
// Positions are the centre of each piece, in plate units.
const place = (inner: string) => `<g transform="translate(${-CX} ${-CY})">${inner}</g>`
const dashed = (x: number, y: number, w: number, d: number, cls = '') =>
  flat(`slot ${cls}`, x, y, 0, w, d)
const wire = (a: [number, number], b: [number, number]) => {
  const [x1, y1] = px(...a, 0)
  const [x2, y2] = px(...b, 0)
  return `<g class="wire">${place(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`)}</g>`
}
const cube = place(box(-0.8, -0.8, 0, 1.6, 1.6, 1.1))
const quad = (x: number, y: number): Spot[] => [
  [x - 0.87, y - 0.87],
  [x + 0.87, y - 0.87],
  [x - 0.87, y + 0.87],
  [x + 0.87, y + 0.87],
]
const pawn = `<ellipse class="shade" cx="3" cy="1" rx="13" ry="6"/><path class="body" d="M-10-2C-10-22-7-29 0-29S10-22 10-2A10 5.5 0 0 1-10-2Z"/><path class="side" d="M1-29C7-28 10-21 10-2A10 5.5 0 0 1 1 3.4Z"/><circle class="head" cy="-36" r="8.5"/>`
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// list: { id, cls, inner, ground } where ground pieces stay under everything else.
function createScene(svg: SVGSVGElement, back: string, list: Part[]) {
  svg.innerHTML =
    back + list.map((p) => `<g class="${p.cls}" data-piece="${p.id}">${p.inner}</g>`).join('')
  const pieces: Record<string, Piece> = {}
  for (const p of list)
    pieces[p.id] = {
      x: 0,
      y: 0,
      z: 0,
      o: 1,
      ground: p.ground,
      tween: null,
      el: svg.querySelector<SVGGElement>(`[data-piece="${p.id}"]`)!,
    }
  const movers = Object.values(pieces).filter((p) => !p.ground)
  const floor = movers[0].el.previousElementSibling!
  let raf = 0

  function draw() {
    for (const p of Object.values(pieces)) {
      const [x, y] = px(p.x, p.y, p.z)
      p.el.setAttribute('transform', `translate(${(x - CX).toFixed(1)} ${(y - CY).toFixed(1)})`)
      p.el.style.opacity = String(p.o)
    }
    // Whatever stands nearer the viewer is painted last.
    const sorted = [...movers].sort((a, b) => a.x + a.y - b.x - b.y)
    sorted.forEach((p, i) => {
      const before = i ? sorted[i - 1].el : floor
      if (before.nextSibling !== p.el) before.after(p.el)
    })
  }

  function tick(now: number) {
    let busy = false
    for (const p of Object.values(pieces)) {
      const t = p.tween
      if (!t) continue
      const k = t.instant ? 1 : Math.min(1, Math.max(0, (now - t.start) / 850))
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2
      for (const key of ['x', 'y', 'z', 'o'] as const)
        p[key] = t.from[key] + (t.to[key] - t.from[key]) * e
      p.z += Math.sin(Math.PI * e) * t.hop
      if (k < 1) busy = true
      else {
        p.tween = null
        t.done()
      }
    }
    draw()
    raf = busy ? requestAnimationFrame(tick) : 0
  }

  // Resolves when every piece has arrived. A piece sent elsewhere meanwhile leaves the old promise pending.
  function arrange(goals: Goals, instant = calm()) {
    const now = performance.now()
    const all = Object.entries(goals).map(([id, goal], i) => {
      const p = pieces[id]
      const from = { x: p.x, y: p.y, z: p.z, o: p.o }
      const to = { ...from, z: 0, ...goal }
      const far = Math.hypot(to.x - from.x, to.y - from.y) > 0.3
      return new Promise<void>((done) => {
        p.tween = {
          from,
          to,
          instant,
          done,
          start: now + (p.ground ? 0 : i * 45),
          hop: far && !p.ground ? 1.3 : 0,
        }
      })
    })
    cancelAnimationFrame(raf)
    tick(now)
    return Promise.all(all)
  }
  return { arrange, stop: () => cancelAnimationFrame(raf) }
}

export type Mode = 'progetto' | 'team' | 'professionisti' | 'gestione'
type State = { ours: Spot; w: Spot[]; t: Spot[]; u: Spot[] }

const ring = (k: number): Spot => [
  4.5 + 3.3 * Math.cos((k * 2 * Math.PI) / 7 + 0.35),
  4.5 + 3.3 * Math.sin((k * 2 * Math.PI) / 7 + 0.35),
]
const around: Spot[] = [
  [1.2, 1.6],
  [4.4, 1.1],
  [7.7, 1.8],
  [1.3, 7.5],
]
const modes: Record<Mode, State[]> = {
  // The work is built inside its perimeter on our side, then delivered.
  progetto: [
    {
      ours: [11.5, 1],
      w: quad(14, 5.5),
      t: around,
      u: [
        [12.4, 2.1],
        [14, 2],
        [15.6, 2.2],
      ],
    },
    {
      ours: [11.5, 1],
      w: quad(4.5, 4.5),
      t: around,
      u: [
        [12.4, 2.1],
        [14, 2],
        [15.6, 2.2],
      ],
    },
  ],
  // Our team docks to the client's and the roadmap runs across both.
  team: [
    {
      ours: [9.3, 1],
      w: [
        [1.5, 7],
        [4, 7],
        [6.5, 7],
        [10.6, 7],
      ],
      t: [
        [1.6, 3.4],
        [3.6, 2],
        [6.2, 4.6],
        [7.5, 2.2],
      ],
      u: [
        [10.4, 3.2],
        [12, 1.9],
        [13.3, 4],
      ],
    },
  ],
  // Our people sit inside the client's team.
  professionisti: [
    {
      ours: [11.5, 1, 0],
      w: quad(4.5, 4.5),
      t: [ring(0), ring(2), ring(4), ring(6)],
      u: [ring(1), ring(3), ring(5)],
    },
  ],
  // The system stays with the client, we keep watch over it.
  gestione: [
    {
      ours: [11.5, 1],
      w: quad(4.5, 4.5),
      t: [
        [1.2, 1.2],
        [3, 1],
        [1, 3],
        [4.9, 1],
      ],
      u: [
        [4.6, 7.8],
        [7.8, 3.2],
        [13.6, 5.3],
      ],
    },
  ],
}

const goals = (state: State): Goals => {
  const all: Record<string, Spot> = { ours: state.ours }
  for (const kind of ['w', 't', 'u'] as const) state[kind].forEach((at, i) => (all[kind + i] = at))
  return Object.fromEntries(Object.entries(all).map(([id, [x, y, o = 1]]) => [id, { x, y, o }]))
}

// "Come lavoriamo": one scene, four arrangements of the same people and the same work.
export function startModels(svg: SVGSVGElement) {
  const people = createScene(
    svg,
    `<g class="them plate">${place(box(0, 0, -0.35, 9, 9, 0.35) + flat('lane', 0, 6, 0, 9, 2) + dashed(2.45, 2.45, 4.1, 4.1, 's-system'))}</g>` +
      wire([6.55, 4.5], [11.5, 4.5]),
    [
      {
        id: 'ours',
        cls: 'us plate',
        ground: true,
        inner: place(
          box(0, 0, -0.35, 5, 7, 0.35) +
            flat('lane', 0, 5, 0, 5, 2) +
            dashed(0.45, 2.45, 4.1, 4.1, 's-project') +
            dashed(2.9, 5.2, 1.6, 1.6, 's-road')
        ),
      },
      ...[0, 1, 2, 3].map((i) => ({ id: `w${i}`, cls: 'work', inner: cube })),
      ...[0, 1, 2, 3].map((i) => ({ id: `t${i}`, cls: 'them', inner: pawn })),
      ...[0, 1, 2].map((i) => ({ id: `u${i}`, cls: 'us', inner: pawn })),
    ]
  )
  let current: Mode = 'progetto'

  async function show(mode: Mode) {
    current = mode
    const steps = calm() ? modes[mode].slice(-1) : modes[mode]
    for (const s of steps) await people.arrange(goals(s))
  }

  // The first delivery waits until the scene is on screen.
  people.arrange(goals(modes.progetto[calm() ? 1 : 0]), true)
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (current === 'progetto') show('progetto')
    },
    { threshold: 0.6 }
  )
  io.observe(svg)

  return {
    show,
    stop() {
      io.disconnect()
      people.stop()
    },
  }
}
