'use client'

import { useEffect, useRef } from 'react'
import { drawing } from './layers'
import { startLighting } from './lighting'

export function Drawing() {
  const stage = useRef<HTMLElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  useEffect(() => startLighting(stage.current!, svg.current!), [])

  return (
    <figure
      ref={stage}
      className="stage"
      aria-label="Schema di un sistema aziendale: ogni livello è un servizio Everbright"
    >
      <svg
        ref={svg}
        id="drawing"
        viewBox="0 24 780 964"
        preserveAspectRatio="xMidYMid meet"
        dangerouslySetInnerHTML={{ __html: drawing }}
      />
    </figure>
  )
}
