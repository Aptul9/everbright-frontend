import { SITE_URL } from '@/lib/site'

// RFC 9727 API Catalog. Served at /.well-known/api-catalog via a rewrite in next.config.ts
// (App Router folders cannot start with a dot). Each linkset entry anchors the site and
// points agents at the OpenAPI spec, human/agent docs, the MCP server card and a health probe.
export const dynamic = 'force-static'

export function GET() {
  const linkset = {
    linkset: [
      {
        anchor: `${SITE_URL}/`,
        'service-desc': [{ href: `${SITE_URL}/openapi.json`, type: 'application/json' }],
        'service-doc': [{ href: `${SITE_URL}/llms.txt`, type: 'text/markdown' }],
        'service-meta': [
          {
            href: `${SITE_URL}/.well-known/mcp/server-card.json`,
            type: 'application/json',
            title: 'MCP Server Card',
          },
        ],
        status: [{ href: `${SITE_URL}/api/health`, type: 'application/json' }],
      },
    ],
  }

  return new Response(JSON.stringify(linkset, null, 2), {
    headers: {
      'content-type': 'application/linkset+json; charset=utf-8',
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
