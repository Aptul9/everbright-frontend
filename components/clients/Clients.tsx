'use client'

import { useThaiData } from '@/lib/thai-context'

type Client = { name: string; file: string }

// Brands / companies worked with. Order interleaves recognizable names for balance.
const clients: Client[] = [
  { name: 'PwC', file: 'pwc.svg' },
  { name: 'KPMG', file: 'kpmg.svg' },
  { name: 'Sky', file: 'sky.svg' },
  { name: 'UniCredit', file: 'unicredit.svg' },
  { name: 'Tesco', file: 'tesco.svg' },
  { name: 'Tata', file: 'tata.svg' },
  { name: 'Capgemini', file: 'capgemini.svg' },
  { name: 'MSC Cruises', file: 'msc.png' },
  { name: 'Delhaize', file: 'delhaize.svg' },
  { name: 'Iveco', file: 'iveco.svg' },
  { name: 'European Central Bank', file: 'ecb.svg' },
  { name: 'Reply', file: 'reply.svg' },
  { name: 'Fincons', file: 'fincons.svg' },
  { name: 'BIP', file: 'bip.svg' },
  { name: 'agap2', file: 'agap2.svg' },
  { name: 'Microgame', file: 'microgame.svg' },
  { name: 'Ryze', file: 'ryze.svg' },
]

export function Clients() {
  const { isThai } = useThaiData()

  // Duplicate the set so the -50% keyframe loops seamlessly.
  const row = [...clients, ...clients]

  return (
    <section
      id="clienti"
      className="relative z-10 w-full overflow-hidden py-20 text-white md:py-28"
    >
      <div className="container mx-auto mb-12 space-y-4 px-4 text-center md:mb-16">
        <h2 className="text-4xl font-bold tracking-tighter uppercase md:text-6xl">
          {isThai ? 'พวกเขาเลือกเรา' : 'CI HANNO SCELTO'}
        </h2>
        <p className="mx-auto max-w-2xl text-base text-gray-400">
          {isThai
            ? 'แบรนด์และองค์กรที่ไว้วางใจในความเชี่ยวชาญของเรา'
            : 'Brand e aziende che hanno scelto la nostra esperienza.'}
        </p>
      </div>

      <div className="marquee group relative w-full">
        <div className="marquee__track flex w-max items-center">
          {row.map((c, i) => (
            <div
              key={`${c.file}-${i}`}
              className="logochip group/chip relative mr-6 flex h-24 w-44 flex-shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-500 hover:z-10 hover:scale-110 hover:border-cyan-400/60 hover:bg-white hover:shadow-[0_0_40px_rgba(34,211,238,0.35)] md:mr-8 md:h-28 md:w-52"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/logos/${c.file}`}
                alt={c.name}
                draggable={false}
                className="max-h-10 w-auto max-w-[75%] object-contain opacity-60 transition-all duration-500 [filter:brightness(0)_invert(1)] group-hover/chip:opacity-100 group-hover/chip:[filter:none] md:max-h-12"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .marquee {
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            #000 6%,
            #000 94%,
            transparent
          );
          mask-image: linear-gradient(to right, transparent, #000 6%, #000 94%, transparent);
        }
        .marquee__track {
          animation: clients-marquee 55s linear infinite;
          will-change: transform;
        }
        .marquee:hover .marquee__track {
          animation-play-state: paused;
        }
        @keyframes clients-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee__track {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
