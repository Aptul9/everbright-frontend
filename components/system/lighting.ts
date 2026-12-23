import { layerCentre } from './layers'

// Lights the floor of the service being read, or the one under the pointer.
export function startLighting(stage: HTMLElement, drawing: SVGSVGElement) {
  const controller = new AbortController()
  const { signal } = controller
  const parts = drawing.querySelectorAll<SVGElement>('[data-layer]')
  // Details switch on one after the other when a floor lights up.
  drawing
    .querySelectorAll('.layer')
    .forEach((g) =>
      g
        .querySelectorAll<SVGElement>('.d, .w')
        .forEach((el, i) => (el.style.animationDelay = `${120 + i * 28}ms`))
    )

  const small = matchMedia('(max-width: 900px)')
  let current = ''
  let reading = ''

  function light(names: string) {
    current = names
    const lit = names.split(' ')
    parts.forEach((el) => el.classList.toggle('on', lit.includes(el.dataset.layer!)))
    // Floors resting on a lit one turn to glass, so nothing hides what is lit.
    const order = ['helpdesk', 'software', 'ai', 'dati', 'cloud']
    const floors = lit.map((n) => order.indexOf(n)).filter((i) => i >= 0)
    const first = Math.min(...floors)
    const lastLit = Math.max(...floors)
    drawing
      .querySelectorAll<SVGElement>('.layer')
      .forEach((el) => el.classList.toggle('glass', order.indexOf(el.dataset.layer!) === first - 1))
    // The stack opens around the lit floor.
    const lift = (i: number) => (!floors.length ? 0 : i < first ? -22 : i > lastLit ? 14 : 0)
    drawing.querySelectorAll<SVGElement>('[data-floor]').forEach((el) => {
      if (el.dataset.floor === '') return
      const i = +el.dataset.floor!
      if (!el.dataset.len) {
        el.style.transform = `translateY(${lift(i)}px)`
        return
      }
      const y = +el.dataset.y!
      const len = +el.dataset.len
      el.style.transform = `translateY(${y + lift(i)}px) scaleY(${(len + lift(i) - lift(i - 1)) / len}) translateY(${-y}px)`
    })
    if (!small.matches) return
    const centres = lit.map((n) => layerCentre[n]).filter(Boolean)
    const whole = !centres.length
    const centre = whole ? 506 : centres.reduce((a, b) => a + b) / centres.length
    const h = stage.clientHeight
    const zoom = whole
      ? h / 960
      : lit.length > 1
        ? Math.min(stage.clientWidth / 520, h / 420)
        : Math.min(stage.clientWidth / 480, h / 320)
    drawing.style.setProperty('--zoom', String(zoom))
    drawing.style.setProperty('--shift', `${h / 2 / zoom - centre}px`)
  }

  // The section crossing the reading line decides what is lit.
  const sections = [...document.querySelectorAll<HTMLElement>('section[data-lit]')]
  function read() {
    const line = small.matches ? innerHeight * 0.72 : innerHeight * 0.55
    let active = sections[0]
    for (const s of sections) if (s.getBoundingClientRect().top <= line) active = s
    reading = active.dataset.lit!
    if (reading !== current) light(reading)
  }

  // Power-on, once: light climbs from the infrastructure to the software.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let started = false
  function start() {
    started = true
    read()
  }
  const timers: number[] = []
  if (still || scrollY > 40) start()
  else {
    ;['cloud', 'dati', 'ai'].forEach((n, i) =>
      timers.push(window.setTimeout(() => !started && light(n), 250 + i * 320))
    )
    timers.push(window.setTimeout(() => !started && start(), 1250))
  }
  addEventListener('scroll', () => (started ? read() : scrollY > 40 && start()), {
    passive: true,
    signal,
  })
  addEventListener('resize', () => light(current), { signal })

  // Pointing at a floor or its label previews it, clicking goes to its text.
  drawing.querySelectorAll<SVGElement>('[data-pick]').forEach((el) => {
    const id = el.dataset.pick!
    const show = () => {
      started = true
      if (current !== id) light(id)
    }
    el.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(), { signal })
    if (!el.matches('a')) {
      el.addEventListener('click', () => document.getElementById(`s-${id}`)?.scrollIntoView(), {
        signal,
      })
      return
    }
    el.addEventListener('focus', show, { signal })
    el.addEventListener('blur', read, { signal })
  })
  drawing.addEventListener('pointerleave', () => started && read(), { signal })

  return () => {
    controller.abort()
    timers.forEach(clearTimeout)
  }
}
