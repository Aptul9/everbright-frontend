import { SITE_URL } from '@/lib/site'

// MCP Server Card (SEP-1649 / SEP-2127). Served at /.well-known/mcp/server-card.json via a
// rewrite in next.config.ts. Advertises the read-only MCP server implemented at /api/mcp
// (Streamable HTTP transport) so agents can discover and connect to it.
export const dynamic = 'force-static'

export function GET() {
  const card = {
    schemaVersion: '2025-06-18',
    serverInfo: {
      name: 'everbright',
      title: 'Everbright',
      version: '1.0.0',
    },
    description:
      'Read-only MCP server exposing Everbright services, projects, values, clients and company/contact information.',
    transport: {
      type: 'streamable-http',
      url: `${SITE_URL}/api/mcp`,
    },
    capabilities: {
      tools: { listChanged: false },
    },
    documentation: `${SITE_URL}/llms.txt`,
  }

  return Response.json(card, {
    headers: {
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
