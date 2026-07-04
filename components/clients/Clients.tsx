'use client'

import { useThaiData } from '@/lib/thai-context'

type Client = { name: string; file: string; dark?: boolean }

// Brands / companies worked with. `dark: true` = the source logo is solid white,
// so we render it black to stay visible on the light chip.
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
  { name: 'BIP', file: 'bip.svg', dark: true },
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
      className="relative z-10 w-full overflow-hidden py-16 text-white md:py-24"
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
        <div className="marquee__track flex w-max items-center py-10">
          {row.map((c, i) => (
            <div
              key={`${c.file}-${i}`}
              className="logochip group/chip relative mr-6 flex h-28 w-48 flex-shrink-0 items-center justify-center rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-500 ease-out hover:z-10 hover:scale-[1.3] hover:shadow-[0_12px_50px_rgba(34,211,238,0.45)] hover:ring-2 hover:ring-cyan-400/60 md:mr-8 md:h-32 md:w-56 md:p-6"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/logos/${c.file}`}
                alt={c.name}
                draggable={false}
                className={
                  'w-auto max-w-full object-contain transition-all duration-500 ease-out max-h-16 md:max-h-20 group-hover/chip:scale-105 ' +
                  (c.dark
                    ? 'opacity-80 [filter:brightness(0)] group-hover/chip:opacity-100'
                    : 'opacity-75 grayscale group-hover/chip:opacity-100 group-hover/chip:grayscale-0')
                }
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
          width: max-content;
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
