import type { NextRequest } from 'next/server'
import { servicesData, projectsData, valuesData } from '@/lib/data'
import { COMPANY, CLIENTS } from '@/lib/company'
import { SITE_URL } from '@/lib/site'

// Minimal, dependency-free Model Context Protocol server over the Streamable HTTP transport.
// Read-only: it exposes the same public content the site already publishes, as MCP tools.
// JSON responses only (no SSE stream) — sufficient for request/response tool calls.
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const PROTOCOL_VERSION = '2025-06-18'
const SERVER_INFO = { name: 'everbright', title: 'Everbright', version: '1.0.0' }

const EMPTY_INPUT = { type: 'object', properties: {}, additionalProperties: false } as const

interface Tool {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  handler: () => unknown
}

const TOOLS: Tool[] = [
  {
    name: 'list_services',
    description:
      'Elenco dei servizi IT offerti da Everbright (sviluppo software, cloud & infrastruttura, cyber security, IT help desk).',
    inputSchema: EMPTY_INPUT,
    handler: () =>
      servicesData.map((s) => ({
        title: s.title,
        category: s.category,
        description: s.description,
        overview: s.details.overview,
        features: s.details.features,
        benefits: s.details.benefits,
        techStack: s.details.techStack,
      })),
  },
  {
    name: 'list_projects',
    description:
      'Case study e progetti realizzati da Everbright (FinTech Hub, HealthConnect, SafeGrid, SmartLogistics).',
    inputSchema: EMPTY_INPUT,
    handler: () =>
      projectsData.map((p) => ({
        title: p.title,
        category: p.category,
        description: p.description,
        situation: p.details.situation,
        action: p.details.action,
        result: p.details.result,
        techStack: p.details.techStack,
      })),
  },
  {
    name: 'list_values',
    description: 'Mission, vision, valori e obiettivi di Everbright.',
    inputSchema: EMPTY_INPUT,
    handler: () =>
      valuesData.map((v) => ({ title: v.title, description: v.description, details: v.details })),
  },
  {
    name: 'list_clients',
    description: 'Aziende e brand che hanno scelto Everbright.',
    inputSchema: EMPTY_INPUT,
    handler: () => CLIENTS,
  },
  {
    name: 'get_company_info',
    description:
      'Dati societari e contatti di Everbright: ragione sociale, sede legale, P.IVA, REA e sito web.',
    inputSchema: EMPTY_INPUT,
    handler: () => ({ ...COMPANY, website: SITE_URL, contact: `${SITE_URL}/` }),
  },
]

interface RpcMessage {
  jsonrpc?: string
  id?: string | number | null
  method?: string
  params?: Record<string, unknown>
}

function rpcResult(id: RpcMessage['id'], result: unknown) {
  return { jsonrpc: '2.0', id: id ?? null, result }
}

function rpcError(id: RpcMessage['id'], code: number, message: string) {
  return { jsonrpc: '2.0', id: id ?? null, error: { code, message } }
}

function handleRpc(msg: RpcMessage) {
  const { id, method, params } = msg

  switch (method) {
    case 'initialize':
      return rpcResult(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions:
          'Read-only MCP server for Everbright. Use tools/list to discover available tools.',
      })
    case 'ping':
      return rpcResult(id, {})
    case 'tools/list':
      return rpcResult(id, {
        tools: TOOLS.map((t) => ({
          name: t.name,
          description: t.description,
          inputSchema: t.inputSchema,
        })),
      })
    case 'tools/call': {
      const name = params?.name
      const tool = TOOLS.find((t) => t.name === name)
      if (!tool) return rpcError(id, -32602, `Unknown tool: ${String(name)}`)
      const data = tool.handler()
      return rpcResult(id, {
        content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
        isError: false,
      })
    }
    default:
      return rpcError(id, -32601, `Method not found: ${String(method)}`)
  }
}

// A JSON-RPC notification has no `id`; it gets acknowledged with 202 and no body.
function isNotification(msg: RpcMessage): boolean {
  return !!msg.method && (msg.id === undefined || msg.id === null)
}

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400 })
  }

  if (Array.isArray(body)) {
    const responses = (body as RpcMessage[]).filter((m) => !isNotification(m)).map(handleRpc)
    if (responses.length === 0) return new Response(null, { status: 202 })
    return Response.json(responses)
  }

  const msg = (body ?? {}) as RpcMessage
  if (isNotification(msg)) return new Response(null, { status: 202 })

  return Response.json(handleRpc(msg))
}

export function GET() {
  // Streamable HTTP servers may offer a GET SSE stream; this one is request/response only.
  return new Response(
    'Method Not Allowed. POST a JSON-RPC 2.0 message (MCP Streamable HTTP transport).',
    {
      status: 405,
      headers: { allow: 'POST', 'content-type': 'text/plain; charset=utf-8' },
    }
  )
}
