import type { NextConfig } from 'next'

// Advertise the AI usage policy on every response (mirrors Cloudflare's Content-Signal).
// Kept inline (not imported) so it resolves at config-load time without path aliases.
const CONTENT_SIGNAL = 'ai-train=yes, search=yes, ai-input=yes'

// RFC 8288 Link relations advertised on the homepage so agents can discover machine-readable
// entrypoints without parsing HTML. Comma-separated link-values in a single Link header.
const HOMEPAGE_LINK = [
  '</llms.txt>; rel="alternate"; type="text/markdown"; title="llms.txt"',
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</openapi.json>; rel="service-desc"; type="application/json"',
  '</llms.txt>; rel="service-doc"; type="text/markdown"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
].join(', ')

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Signal', value: CONTENT_SIGNAL },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'none'; object-src 'none'; base-uri 'none'",
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
        ],
      },
      {
        source: '/',
        headers: [{ key: 'Link', value: HOMEPAGE_LINK }],
      },
    ]
  },
  async rewrites() {
    // App Router route folders cannot start with a dot, so agent well-known documents are
    // authored under /app/api/well-known/* and surfaced at their canonical /.well-known paths.
    return [
      { source: '/.well-known/api-catalog', destination: '/api/well-known/api-catalog' },
      {
        source: '/.well-known/mcp/server-card.json',
        destination: '/api/well-known/mcp-server-card',
      },
      {
        source: '/.well-known/agent-skills/index.json',
        destination: '/api/well-known/agent-skills',
      },
    ]
  },
}

export default nextConfig
