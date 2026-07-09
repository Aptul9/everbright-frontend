import type { NextConfig } from 'next'

// Advertise the AI usage policy on every response (mirrors Cloudflare's Content-Signal).
// Kept inline (not imported) so it resolves at config-load time without path aliases.
const CONTENT_SIGNAL = 'ai-train=yes, search=yes, ai-input=yes'

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'Content-Signal', value: CONTENT_SIGNAL }],
      },
    ]
  },
}

export default nextConfig
