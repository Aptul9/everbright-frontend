'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { startBelt } from './belt'

// Per-logo height in px, the one knob to tune each logo. A wordmark sits next to its symbol.
type Client = { name: string; file: string; h: number; wordmark?: 'delhaize' | 'ecb' }

const clients: Client[] = [
  { name: 'PwC', file: 'pwc.svg', h: 74 },
  { name: 'KPMG', file: 'kpmg.svg', h: 54 },
  { name: 'Sky', file: 'sky.svg', h: 56 },
  { name: 'UniCredit', file: 'unicredit.svg', h: 33 },
  { name: 'Tesco', file: 'tesco.svg', h: 42 },
  { name: 'Tata Consultancy Services', file: 'tata.svg', h: 52 },
  { name: 'Capgemini', file: 'capgemini.svg', h: 46 },
  { name: 'MSC Cruises', file: 'msc.png', h: 58 },
  { name: 'Delhaize', file: 'delhaize-lion.svg', h: 54, wordmark: 'delhaize' },
  { name: 'Iveco', file: 'iveco.svg', h: 31 },
  { name: 'European Central Bank', file: 'ecb.svg', h: 56, wordmark: 'ecb' },
  { name: 'Reply', file: 'reply.svg', h: 44 },
  { name: 'Fincons', file: 'fincons.svg', h: 54 },
  { name: 'BIP', file: 'bip.svg', h: 58 },
  { name: 'agap2', file: 'agap2.svg', h: 44 },
  { name: 'Microgame', file: 'microgame.svg', h: 36 },
  { name: 'Ryze', file: 'ryze.svg', h: 44 },
]

function Logo({ file, name, h }: { file: string; name: string; h: number }) {
  return (
    // Sized by height only, and late loading would make the belt jump.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/logos/${file}`}
      alt={name}
      decoding="async"
      fetchPriority="low"
      draggable={false}
      style={{ '--h': `${h}px` } as CSSProperties}
    />
  )
}

export function Clients() {
  const ribbon = useRef<HTMLDivElement>(null)
  const belt = useRef<ReturnType<typeof startBelt>>(null)
  const stopped = useRef(false)
  const [isStopped, setIsStopped] = useState(false)

  useEffect(() => {
    stopped.current = matchMedia('(prefers-reduced-motion: reduce)').matches
    const running = startBelt(ribbon.current!, () => stopped.current)
    belt.current = running
    return running.stop
  }, [])

  return (
    <section className="clients" id="clienti">
      <div className="clients-head">
        <h2>Ci hanno scelto</h2>
        <button
          type="button"
          className="belt-pause"
          onClick={() => {
            stopped.current = !stopped.current
            setIsStopped(stopped.current)
          }}
        >
          {isStopped ? 'Riprendi lo scorrimento' : 'Ferma lo scorrimento'}
        </button>
      </div>
      <div className="ribbon" ref={ribbon}>
        <div className="belt">
          <div className="track">
            {/* Three copies: the belt wraps by one set and never shows an end. */}
            {[0, 1, 2].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined}>
                {clients.map(({ name, file, h, wordmark }) => (
                  <li key={name}>
                    <Logo file={file} name={wordmark ? '' : name} h={h} />
                    {wordmark === 'delhaize' && <Logo file="delhaize.svg" name={name} h={27} />}
                    {wordmark === 'ecb' && (
                      <span>
                        European
                        <br />
                        Central Bank
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="step prev"
          aria-label="Loghi precedenti"
          onClick={() => belt.current?.step(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 4l-8 8 8 8" />
          </svg>
        </button>
        <button
          type="button"
          className="step next"
          aria-label="Loghi successivi"
          onClick={() => belt.current?.step(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 4l8 8-8 8" />
          </svg>
        </button>
      </div>
    </section>
  )
}
