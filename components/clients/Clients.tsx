'use client'

import { useThaiData } from '@/lib/thai-context'

// Per-logo height in px (desktop). This is the ONE knob to tune each logo
// individually — change a single number without touching the others.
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
  { name: 'Capgemini', file: 'capgemini.svg', h: 32 },
  { name: 'MSC Cruises', file: 'msc.png', h: 36 },
  { name: 'Delhaize', file: 'delhaize.svg', h: 44 },
  { name: 'Iveco', file: 'iveco.svg', h: 26 },
  { name: 'European Central Bank', file: 'ecb.svg', h: 40, ecb: true },
  { name: 'Reply', file: 'reply.svg', h: 36 },
  { name: 'Fincons', file: 'fincons.svg', h: 36 },
  { name: 'BIP', file: 'bip.svg', h: 56, dark: true },
  { name: 'agap2', file: 'agap2.svg', h: 36 },
  { name: 'Microgame', file: 'microgame.svg', h: 30 },
  { name: 'Ryze', file: 'ryze.svg', h: 36 },
]

export function Clients() {
  const { isThai } = useThaiData()

  return (
    <section id="clienti" className="relative z-10 w-full py-16 text-white md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 space-y-4 text-center md:mb-14">
          <h2 className="text-4xl font-bold tracking-tighter uppercase md:text-6xl">
            {isThai ? 'พวกเขาเลือกเรา' : 'CI HANNO SCELTO'}
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400">
            {isThai
              ? 'แบรนด์และองค์กรที่ไว้วางใจในความเชี่ยวชาญของเรา'
              : 'Brand e aziende che hanno scelto la nostra esperienza.'}
          </p>
        </div>

        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-4 md:gap-5">
          {clients.map((c) => (
            <div
              key={c.file}
              className="group/chip flex h-24 w-40 items-center justify-center rounded-2xl bg-white px-4 shadow-sm ring-1 ring-black/5 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1 hover:scale-[1.03] hover:ring-2 hover:ring-cyan-400/60 hover:shadow-[0_12px_40px_rgba(34,211,238,0.35)] md:h-28 md:w-48"
            >
              {c.ecb ? (
                <div className="flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/logos/ecb.svg?v=${V}`}
                    alt=""
                    draggable={false}
                    style={{ height: c.h }}
                    className="w-auto object-contain"
                  />
                  <span className="text-left text-[9px] font-bold uppercase leading-[1.15] tracking-wide text-[#003299] md:text-[10px]">
                    European
                    <br />
                    Central
                    <br />
                    Bank
                  </span>
                </div>
              ) : c.file === 'delhaize.svg' ? (
                <div className="flex flex-col items-center gap-0.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/logos/delhaize-lion.svg?v=${V}`}
                    alt=""
                    draggable={false}
                    style={{ height: c.h }}
                    className="w-auto object-contain"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/logos/delhaize.svg?v=${V}`}
                    alt="Delhaize"
                    draggable={false}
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
                  style={{ height: c.h, maxWidth: '84%' }}
                  className={
                    'w-auto object-contain ' + (c.dark ? '[filter:brightness(0)]' : '')
                  }
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
