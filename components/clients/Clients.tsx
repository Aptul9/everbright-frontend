'use client'

import { useThaiData } from '@/lib/thai-context'
import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Per-logo height in px. This is the ONE knob to tune each logo individually.
type Client = { name: string; file: string; h: number; dark?: boolean; ecb?: boolean }

// Bump when logo files change, to bust the browser image cache.
const V = '6'

const clients: Client[] = [
  { name: 'PwC', file: 'pwc.svg', h: 64 },
  { name: 'KPMG', file: 'kpmg.svg', h: 46 },
  { name: 'Sky', file: 'sky.svg', h: 48 },
  { name: 'UniCredit', file: 'unicredit.svg', h: 28 },
  { name: 'Tesco', file: 'tesco.svg', h: 36 },
  { name: 'Tata', file: 'tata.svg', h: 40 },
  { name: 'Capgemini', file: 'capgemini.svg', h: 38 },
  { name: 'MSC Cruises', file: 'msc.png', h: 42 },
  { name: 'Delhaize', file: 'delhaize.svg', h: 44 },
  { name: 'Iveco', file: 'iveco.svg', h: 26 },
  { name: 'European Central Bank', file: 'ecb.svg', h: 40, ecb: true },
  { name: 'Reply', file: 'reply.svg', h: 36 },
  { name: 'Fincons', file: 'fincons.svg', h: 44 },
  { name: 'BIP', file: 'bip.svg', h: 56, dark: true },
  { name: 'agap2', file: 'agap2.svg', h: 36 },
  { name: 'Microgame', file: 'microgame.svg', h: 30 },
  { name: 'Ryze', file: 'ryze.svg', h: 36 },
]

export function Clients() {
  const { isThai } = useThaiData()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)

  // Duplicate the set so the auto-scroll can loop seamlessly.
  const row = [...clients, ...clients]

  // Continuous auto-scroll; wraps at the halfway point (identical duplicate) so
  // the loop is seamless. Pauses while hovered, stands still with reduced motion,
  // and runs only while the strip is on screen.
  useEffect(() => {
    const sc = scrollerRef.current
    if (!sc) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const tick = () => {
      const half = sc.scrollWidth / 2
      if (!pausedRef.current && !reduce.matches) sc.scrollLeft += 0.7
      if (half > 0) {
        if (sc.scrollLeft >= half) sc.scrollLeft -= half
        else if (sc.scrollLeft < 0) sc.scrollLeft += half
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (entry.isIntersecting) raf = requestAnimationFrame(tick)
    })
    io.observe(sc)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  const nudge = (dir: number) => {
    const sc = scrollerRef.current
    if (!sc) return
    const half = sc.scrollWidth / 2
    const step = 340
    // pre-wrap so arrows can scroll infinitely in both directions
    if (dir < 0 && sc.scrollLeft < step) sc.scrollLeft += half
    if (dir > 0 && sc.scrollLeft > half - step) sc.scrollLeft -= half
    sc.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const arrowCls =
    'absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/70 backdrop-blur-md transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_25px_rgba(34,211,238,0.7)] md:flex'

  return (
    <section id="clienti" className="relative z-10 w-full py-16 text-white md:py-24">
      <div className="mb-10 space-y-4 px-4 text-center md:mb-14">
        <h2 className="text-4xl font-bold tracking-tighter uppercase md:text-6xl">
          {isThai ? 'พวกเขาเลือกเรา' : 'CI HANNO SCELTO'}
        </h2>
        <p className="mx-auto max-w-2xl text-base text-gray-400">
          {isThai
            ? 'แบรนด์และองค์กรที่ไว้วางใจในความเชี่ยวชาญของเรา'
            : 'Brand e aziende che hanno scelto la nostra esperienza.'}
        </p>
      </div>

      <div
        className="relative w-full"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
      >
        <button
          onClick={() => nudge(-1)}
          aria-label="Scorri a sinistra"
          className={`${arrowCls} left-4 md:left-8`}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => nudge(1)}
          aria-label="Scorri a destra"
          className={`${arrowCls} right-4 md:right-8`}
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div
          ref={scrollerRef}
          className="clients-scroller flex items-center gap-4 overflow-x-auto px-6 py-4 md:gap-5 md:px-20"
        >
          {row.map((c, i) => {
            const isDelhaize = c.file === 'delhaize.svg'
            return (
              <div
                key={`${c.file}-${i}`}
                className="group/chip relative flex h-24 w-40 flex-shrink-0 items-center justify-center rounded-2xl bg-white px-4 shadow-sm ring-1 ring-black/5 transition-all duration-300 ease-out hover:z-10 hover:scale-[1.06] hover:ring-2 hover:ring-cyan-400/60 hover:shadow-[0_10px_40px_rgba(34,211,238,0.35)] md:h-28 md:w-48"
              >
                {c.ecb ? (
                  <div className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/logos/ecb.svg?v=${V}`}
                      alt=""
                      draggable={false}
                      loading="lazy"
                      style={{ height: c.h }}
                      className="w-auto object-contain opacity-70 grayscale transition duration-300 group-hover/chip:opacity-100 group-hover/chip:grayscale-0"
                    />
                    <span className="text-left text-[9px] font-bold uppercase leading-[1.15] tracking-wide text-gray-400 transition-colors duration-300 group-hover/chip:text-[#003299] md:text-[10px]">
                      European
                      <br />
                      Central
                      <br />
                      Bank
                    </span>
                  </div>
                ) : isDelhaize ? (
                  <div className="flex flex-col items-center gap-0.5 opacity-70 grayscale transition duration-300 group-hover/chip:opacity-100 group-hover/chip:grayscale-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/logos/delhaize-lion.svg?v=${V}`}
                      alt=""
                      draggable={false}
                      loading="lazy"
                      style={{ height: c.h }}
                      className="w-auto object-contain"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/logos/delhaize.svg?v=${V}`}
                      alt="Delhaize"
                      draggable={false}
                      loading="lazy"
                      style={{ height: Math.round(c.h * 0.5) }}
                      className="w-auto object-contain"
                    />
                  </div>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={`/logos/${c.file}?v=${V}`}
                    alt={c.name}
                    draggable={false}
                    loading="lazy"
                    style={{ height: c.h, maxWidth: '84%' }}
                    className={
                      'w-auto object-contain transition duration-300 ' +
                      (c.dark
                        ? 'opacity-70 [filter:brightness(0)] group-hover/chip:opacity-100'
                        : 'opacity-70 grayscale group-hover/chip:opacity-100 group-hover/chip:grayscale-0')
                    }
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        .clients-scroller {
          scrollbar-width: none;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            #000 5%,
            #000 95%,
            transparent
          );
          mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);
        }
        .clients-scroller::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
