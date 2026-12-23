// Isometric projection shared by the drawings. Units are plate units, z is up.
export type Point = [number, number, number]

export const S = 25.5
export const CX = 275
export const CY = 128
export const COS = 0.866
export const px = (x: number, y: number, z: number): [number, number] => [
  CX + (x - y) * COS * S,
  CY + (x + y) * 0.5 * S - z * S,
]
const pts = (list: Point[]) =>
  list
    .map((p) =>
      px(...p)
        .map((n) => n.toFixed(1))
        .join(',')
    )
    .join(' ')
export const poly = (cls: string, list: Point[]) =>
  `<polygon class="${cls}" points="${pts(list)}"/>`

export const flat = (cls: string, x: number, y: number, z: number, w: number, d: number) =>
  poly(cls, [
    [x, y, z],
    [x + w, y, z],
    [x + w, y + d, z],
    [x, y + d, z],
  ])

export function box(x: number, y: number, z: number, w: number, d: number, h: number) {
  return (
    poly('l', [
      [x, y + d, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ]) +
    poly('r', [
      [x + w, y, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x + w, y, z + h],
    ]) +
    flat('t', x, y, z + h, w, d)
  )
}
