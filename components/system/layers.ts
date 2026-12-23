import { COS, S, box, flat, poly, px, type Point } from '@/lib/iso'

// Exploded isometric system: one plate per service, security is the shell around them.
const GAP = 5.3

function cylinder(x: number, y: number, z: number, r: number, h: number) {
  const rx = r * S * 1.2247
  const ry = r * S * 0.7071
  const [cx, top] = px(x, y, z + h)
  const [, bot] = px(x, y, z)
  const body = `<path class="l" d="M${cx - rx},${top} V${bot} A${rx},${ry} 0 0 0 ${cx + rx},${bot} V${top} Z"/>`
  const band = (k: number) => {
    const yy = bot + (top - bot) * k
    return `<path class="w" d="M${cx - rx},${yy} A${rx},${ry} 0 0 0 ${cx + rx},${yy}"/>`
  }
  return (
    body +
    band(0.34) +
    band(0.67) +
    `<ellipse class="t" cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}"/>`
  )
}

const link = (a: number[], b: number[], z: number) => {
  const [x1, y1] = px(a[0], a[1], z)
  const [x2, y2] = px(b[0], b[1], z)
  return `<line class="w" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`
}

type Item = { k: number; svg: string }
const byDepth = (items: Item[]) =>
  items
    .sort((a, b) => a.k - b.k)
    .map((i) => i.svg)
    .join('')

const content: Record<string, (z: number) => string> = {
  helpdesk(z: number) {
    const out: Item[] = []
    for (const x of [1, 4.1, 7.2])
      for (const y of [1.6, 5.9]) {
        const seat = x + 0.55
        out.push({
          k: x + y,
          svg:
            box(x, y, z, 2, 1.3, 0.55) +
            box(x + 0.3, y + 0.25, z + 0.7, 1.4, 0.14, 0.95) +
            poly('d', [
              [x + 0.42, y + 0.39, z + 0.82],
              [x + 1.58, y + 0.39, z + 0.82],
              [x + 1.58, y + 0.39, z + 1.53],
              [x + 0.42, y + 0.39, z + 1.53],
            ]) +
            box(seat, y + 1.75, z, 0.8, 0.7, 0.4),
        })
      }
    return byDepth(out)
  },
  software(z: number) {
    const h = 0.4
    const top = z + h
    let web = box(0.9, 0.9, z, 5.6, 8.2, h)
    web += flat('d', 1.2, 1.2, top, 5, 0.55)
    web += flat('d', 1.2, 2.2, top, 1.1, 6.5)
    for (const y of [2.2, 4.5])
      web += flat('w', 2.75, y, top, 1.55, 1.9) + flat('w', 4.65, y, top, 1.55, 1.9)
    for (const y of [6.9, 7.6, 8.3]) web += flat('d', 2.75, y, top, y === 8.3 ? 2.2 : 3.45, 0.32)
    const api = box(7.5, 0.9, z, 1.7, 1.7, 1.1)
    let phone = box(7.4, 4.3, z, 1.9, 3.9, h)
    phone +=
      flat('w', 7.6, 4.6, top, 1.5, 1.3) +
      flat('d', 7.6, 6.2, top, 1.5, 0.3) +
      flat('d', 7.6, 6.8, top, 1.1, 0.3) +
      flat('d', 7.95, 7.5, top, 0.8, 0.35)
    return web + api + phone
  },
  ai(z: number) {
    const hub = [5, 5]
    const nodes = [
      [1.5, 1.5],
      [5, 1.2],
      [8.5, 1.5],
      [1.2, 5],
      [8.8, 5],
      [1.5, 8.5],
      [5, 8.8],
      [8.5, 8.5],
    ]
    const links = nodes.map((n) => link(hub, n, z)).join('')
    const items = nodes.map(([x, y], i) => ({
      k: x + y,
      svg:
        i % 2
          ? box(x - 0.5, y - 0.5, z, 1, 1, 0.9)
          : [0, 0.24, 0.48].map((dz) => box(x - 0.6, y - 0.75, z + dz, 1.2, 1.5, 0.12)).join(''),
    }))
    items.push({
      k: 10,
      svg:
        box(3.5, 3.5, z, 3, 3, 0.45) +
        box(4, 4, z + 0.45, 2, 2, 1.25) +
        flat('d', 4.5, 4.5, z + 1.7, 1, 1),
    })
    return links + byDepth(items)
  },
  dati(z: number) {
    const items = [
      { k: 4.4, svg: cylinder(2.2, 2.2, z, 1.25, 1.9) },
      { k: 7.6, svg: cylinder(2.2, 5.4, z, 1.25, 1.9) },
      { k: 10.6, svg: cylinder(2.2, 8.4, z, 1.05, 1.1) },
    ]
    const heights = [
      [0.5, 0.9, 0.7, 1.2],
      [0.8, 1.3, 1.1, 1.7],
      [0.4, 0.7, 1.4, 2.1],
    ]
    heights.forEach((row, i) =>
      row.forEach((h, j) => {
        const x = 5 + j * 1.15
        const y = 1.4 + i * 2.7
        items.push({ k: x + y, svg: box(x, y, z, 0.8, 1.5, h) })
      })
    )
    return byDepth(items)
  },
  cloud(z: number) {
    const items: Item[] = []
    for (const y of [0.9, 5.6])
      for (let i = 0; i < 5; i++) {
        const x = 0.8 + i * 1.75
        let svg = box(x, y, z, 1.3, 3.3, 1.9)
        for (let k = 0; k < 4; k++) {
          const zz = z + 0.35 + k * 0.38
          svg += poly('d', [
            [x + 0.2, y + 3.3, zz],
            [x + 1.1, y + 3.3, zz],
            [x + 1.1, y + 3.3, zz + 0.13],
            [x + 0.2, y + 3.3, zz + 0.13],
          ])
        }
        items.push({ k: x + y, svg })
      }
    return byDepth(items)
  },
}

const layers: [string, string, string][] = [
  ['helpdesk', 'Help desk', 'Utenti, postazioni, asset'],
  ['software', 'Software', 'Web, portali, app mobile'],
  ['ai', 'Intelligenza artificiale', 'RAG, agenti, server MCP'],
  ['dati', 'Dati e analytics', 'Data warehouse, dashboard'],
  ['cloud', 'Cloud e infrastruttura', 'Kubernetes, IaC, CI/CD'],
]

const zOf = (i: number) => -i * GAP
const lo = -0.9
const hi = 10.9
const zTop = zOf(0) + 2.6
const zBot = zOf(4) - 1.1
const edge = (a: Point, b: Point) => {
  const [x1, y1] = px(...a)
  const [x2, y2] = px(...b)
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`
}

let svg = `<defs><radialGradient id="fall"><stop offset="0" stop-color="#8fe3fb" stop-opacity=".5"/><stop offset="1" stop-color="#2cc3ee" stop-opacity="0"/></radialGradient></defs>`

svg += `<g class="shell" data-layer="sicurezza">${edge([lo, lo, zTop], [lo, lo, zBot])}${edge([lo, lo, zBot], [hi, lo, zBot])}${edge([lo, lo, zBot], [lo, hi, zBot])}</g>`

for (let i = layers.length - 1; i >= 0; i--) {
  const [id] = layers[i]
  const z = zOf(i)
  let spill = ''
  if (i > 0) {
    const [cx, cy] = px(5, 5, z)
    spill = `<ellipse class="spill" data-floor="${i}" data-layer="${layers[i - 1][0]}" cx="${cx}" cy="${cy}" rx="${5.6 * S * COS}" ry="${5.6 * S * 0.5}" fill="url(#fall)"/>`
  }
  const base = `<g class="base">${box(0, 0, z - 0.35, 10, 10, 0.35)}</g>`
  svg += `<g class="layer" data-floor="${i}" data-layer="${id}">${base}</g>${spill}<g class="layer" data-floor="${i}" data-layer="${id}">${content[id](z)}</g>`
  if (i > 0)
    for (const [x, y] of [
      [0.35, 9.65],
      [9.65, 0.35],
    ]) {
      const [x1, y1] = px(x, y, z)
      const [, y2] = px(x, y, zOf(i - 1) - 0.35)
      svg += `<line class="riser" data-floor="${i}" data-y="${y1}" data-len="${y1 - y2}" x1="${x1}" y1="${y1}" x2="${x1}" y2="${y2}"/>`
    }
}

svg += `<g class="shell" data-layer="sicurezza">
  ${poly('', [
    [lo, hi, zBot],
    [hi, hi, zBot],
    [hi, hi, zTop],
    [lo, hi, zTop],
  ])}
  ${poly('', [
    [hi, lo, zBot],
    [hi, hi, zBot],
    [hi, hi, zTop],
    [hi, lo, zTop],
  ])}
  ${edge([lo, hi, zTop], [lo, hi, zBot])}${edge([hi, hi, zTop], [hi, hi, zBot]).replace('<line', '<line class="front"')}${edge([hi, lo, zTop], [hi, lo, zBot])}
  ${edge([lo, hi, zBot], [hi, hi, zBot])}${edge([hi, hi, zBot], [hi, lo, zBot])}
  ${edge([lo, hi, zTop], [hi, hi, zTop])}${edge([hi, hi, zTop], [hi, lo, zTop])}
  ${edge([lo, lo, zTop], [hi, lo, zTop])}${edge([lo, lo, zTop], [lo, hi, zTop])}
</g>`

// Still targets over the moving floors, so a floor never slides away from under the pointer.
for (let i = layers.length - 1; i >= 0; i--) {
  const up = zOf(i) + 1.6
  const down = zOf(i) - 0.35
  svg += poly('hit', [
    [0, 0, up],
    [10, 0, up],
    [10, 0, down],
    [10, 10, down],
    [0, 10, down],
    [0, 10, up],
  ]).replace('<polygon', `<polygon data-pick="${layers[i][0]}"`)
}

const LABEL_X = 566
const tag = (
  id: string,
  label: string,
  note: string,
  from: number[],
  y: number,
  floor: number | '' = ''
) =>
  `<a class="tag" href="#s-${id}" data-floor="${floor}" data-pick="${id}" data-layer="${id}"><rect x="${LABEL_X - 8}" y="${y - 22}" width="222" height="54" rx="6"/><line x1="${from[0]}" y1="${from[1]}" x2="${LABEL_X - 10}" y2="${y}"/><text x="${LABEL_X}" y="${y + 6}">${label}</text><text class="note" x="${LABEL_X}" y="${y + 27}">${note}</text></a>`

layers.forEach(([id, label, note], i) => {
  const p = px(10, 0, zOf(i) - 0.15)
  svg += tag(id, label, note, p, p[1], i)
})
const corner = px(hi, lo, zTop)
svg += tag('sicurezza', 'Sicurezza', 'Penetration test, hardening', corner, corner[1])

export const drawing = svg

// Vertical centre of each layer in drawing units, used by the mobile camera.
export const layerCentre: Record<string, number> = Object.fromEntries(
  layers.map(([id], i) => [id, px(5, 5, zOf(i) + 0.4)[1]])
)
