// Runs by itself, stops under the pointer, can be dragged or stepped.
export function startBelt(ribbon: HTMLElement, isStopped: () => boolean) {
  const belt = ribbon.querySelector<HTMLElement>('.belt')!
  const track = ribbon.querySelector<HTMLElement>('.track')!
  const quiet = matchMedia('(prefers-reduced-motion: reduce)')
  const controller = new AbortController()
  const { signal } = controller
  let over = false
  let drag: { at: number; t: number; speed: number } | null = null
  let x = 0
  let v = 0
  let push = 0
  let width = 0
  let last = 0
  let raf = 0

  const size = new ResizeObserver(([e]) => (width = (e.target as HTMLElement).offsetWidth))
  size.observe(track.firstElementChild!)

  function roll(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    v += ((isStopped() || over || drag ? 0 : -34) - v) * Math.min(1, dt * 5)
    const step = push * (quiet.matches ? 1 : Math.min(1, dt * 7))
    push -= step
    x += v * dt + step
    if (width) x = ((x % width) - width) % width
    track.style.transform = `translate3d(${x}px,0,0)`
    raf = requestAnimationFrame(roll)
  }
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf)
    if (!e.isIntersecting) return
    last = performance.now()
    raf = requestAnimationFrame(roll)
  })
  io.observe(belt)

  ribbon.addEventListener('pointerenter', (e) => (over = e.pointerType === 'mouse'), { signal })
  ribbon.addEventListener('pointerleave', () => (over = false), { signal })
  belt.addEventListener(
    'pointerdown',
    (e) => {
      drag = { at: e.clientX, t: e.timeStamp, speed: 0 }
      push = 0
      belt.setPointerCapture(e.pointerId)
    },
    { signal }
  )
  belt.addEventListener(
    'pointermove',
    (e) => {
      if (!drag) return
      const dx = e.clientX - drag.at
      drag = { at: e.clientX, t: e.timeStamp, speed: dx / Math.max(1, e.timeStamp - drag.t) }
      x += dx
    },
    { signal }
  )
  const release = () => {
    if (drag && !quiet.matches) push = drag.speed * 260
    drag = null
  }
  belt.addEventListener('pointerup', release, { signal })
  belt.addEventListener('pointercancel', release, { signal })

  return {
    step: (dir: number) => (push -= dir * Math.min(520, innerWidth * 0.7)),
    stop() {
      controller.abort()
      size.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
    },
  }
}
