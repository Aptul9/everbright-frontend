'use client'

import { useEffect, useRef, useState } from 'react'
import { modelsData } from '@/lib/data'
import { startModels, type Mode } from './scene'

export function Models() {
  const svg = useRef<SVGSVGElement>(null)
  const scene = useRef<ReturnType<typeof startModels>>(null)
  const [mode, setMode] = useState<Mode>('progetto')

  useEffect(() => {
    const running = startModels(svg.current!)
    scene.current = running
    return running.stop
  }, [])

  function choose(next: Mode) {
    if (next === mode) return
    setMode(next)
    scene.current?.show(next)
  }

  return (
    <section className="models" id="collaborazione">
      <h2>Come lavoriamo</h2>
      <div className="models-grid">
        <figure>
          <svg
            ref={svg}
            id="scene"
            className="iso"
            data-mode={mode}
            viewBox="-212 -62 570 392"
            role="img"
            aria-label="Schema: dove lavorano le persone Everbright e quelle del cliente nel modo scelto"
          />
          <figcaption>
            <span className="key them">Il tuo team</span>
            <span className="key us">Everbright</span>
            <span className="key work">Il sistema</span>
          </figcaption>
        </figure>
        <ul>
          {modelsData.map((model) => (
            <li key={model.id}>
              <h3>
                <button
                  type="button"
                  data-mode-pick={model.id}
                  aria-expanded={model.id === mode}
                  aria-controls={`m-${model.id}`}
                  onClick={() => choose(model.id)}
                >
                  {model.title}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </h3>
              <div className="panel" id={`m-${model.id}`}>
                <div>
                  <p>{model.description}</p>
                  <a className="link" href="#contatti" data-model={model.id}>
                    {model.cta}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
