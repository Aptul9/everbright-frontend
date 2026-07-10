import { SITE_URL } from '@/lib/site'

// Machine-readable description of the public, read-only agent surface of the site.
// Advertised as the `service-desc` relation in the API Catalog and Link headers.
export const dynamic = 'force-static'

export function GET() {
  const spec = {
    openapi: '3.1.0',
    info: {
      title: 'Everbright Agent API',
      version: '1.0.0',
      description:
        'Read-only, public endpoints that expose Everbright content to AI agents (Markdown negotiation, llms.txt, MCP server, health).',
      contact: { url: `${SITE_URL}/` },
    },
    servers: [{ url: SITE_URL }],
    paths: {
      '/': {
        get: {
          operationId: 'getHomepage',
          summary: 'Homepage. Send Accept: text/markdown to receive a Markdown representation.',
          responses: {
            '200': {
              description: 'HTML page, or Markdown when Accept: text/markdown is sent.',
              content: {
                'text/html': {},
                'text/markdown': {},
              },
            },
          },
        },
      },
      '/llms.txt': {
        get: {
          operationId: 'getLlmsTxt',
          summary: 'Concise llms.txt index of the site.',
          responses: {
            '200': {
              description: 'llms.txt document.',
              content: { 'text/markdown': {} },
            },
          },
        },
      },
      '/api/health': {
        get: {
          operationId: 'getHealth',
          summary: 'Service health check.',
          responses: {
            '200': {
              description: 'Service status.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      status: { type: 'string' },
                      service: { type: 'string' },
                    },
                    required: ['status'],
                  },
                },
              },
            },
          },
        },
      },
      '/api/mcp': {
        post: {
          operationId: 'mcpJsonRpc',
          summary:
            'Model Context Protocol endpoint (Streamable HTTP transport). Accepts JSON-RPC 2.0 requests (initialize, tools/list, tools/call).',
          requestBody: {
            required: true,
            content: { 'application/json': {} },
          },
          responses: {
            '200': {
              description: 'JSON-RPC 2.0 response.',
              content: { 'application/json': {} },
            },
          },
        },
      },
    },
  }

  return Response.json(spec, {
    headers: {
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
