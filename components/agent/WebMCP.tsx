'use client'

import { useEffect } from 'react'
import { servicesData } from '@/lib/data'
import { COMPANY } from '@/lib/company'

// WebMCP: exposes a few of the site's actions to in-browser AI agents via the experimental
// navigator.modelContext API (webmachinelearning WebMCP). Tools are read-only or navigational.
// Renders nothing. If the browser has no modelContext implementation, a minimal, inert shim is
// installed so the provided tools remain introspectable by agents that look for them.

type WebMCPTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  execute: (
    args?: Record<string, unknown>
  ) => Promise<{ content: Array<{ type: string; text: string }> }>
}

interface ModelContext {
  provideContext?: (context: { tools: WebMCPTool[] }) => void
  registerTool?: (tool: WebMCPTool) => void
  tools?: WebMCPTool[]
}

function textResult(text: string) {
  return { content: [{ type: 'text', text }] }
}

export function WebMCP() {
  useEffect(() => {
    const nav = navigator as Navigator & { modelContext?: ModelContext }

    const tools: WebMCPTool[] = [
      {
        name: 'everbright_get_services',
        description: 'Ritorna i servizi IT offerti da Everbright come JSON.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () =>
          textResult(
            JSON.stringify(
              servicesData.map((s) => ({
                title: s.title,
                description: s.description,
                stack: s.stack,
              })),
              null,
              2
            )
          ),
      },
      {
        name: 'everbright_get_company_info',
        description: 'Ritorna ragione sociale, sede legale, P.IVA e REA di Everbright.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => textResult(JSON.stringify(COMPANY, null, 2)),
      },
      {
        name: 'everbright_navigate',
        description:
          'Scorre la homepage fino a una sezione: servizi, clienti, collaborazione o contatti.',
        inputSchema: {
          type: 'object',
          properties: {
            section: {
              type: 'string',
              enum: ['servizi', 'clienti', 'collaborazione', 'contatti'],
            },
          },
          required: ['section'],
          additionalProperties: false,
        },
        execute: async (args) => {
          const section = String((args as { section?: string })?.section ?? '')
          const el = document.getElementById(section)
          el?.scrollIntoView({ behavior: 'smooth' })
          return textResult(el ? `Scrolled to "${section}"` : `Section "${section}" not found`)
        },
      },
      {
        name: 'everbright_open_contact',
        description: 'Apre il modulo di contatto di Everbright.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: async () => {
          document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' })
          return textResult('Contact form opened')
        },
      },
    ]

    // Install a minimal shim so tools stay introspectable where the API is absent.
    if (!nav.modelContext) {
      nav.modelContext = { tools: [] }
    }
    const mc = nav.modelContext

    try {
      if (typeof mc.provideContext === 'function') {
        mc.provideContext({ tools })
      } else if (typeof mc.registerTool === 'function') {
        tools.forEach((t) => mc.registerTool!(t))
      } else {
        mc.tools = tools
      }
    } catch {
      // Never let agent wiring break the page.
    }
  }, [])

  return null
}
