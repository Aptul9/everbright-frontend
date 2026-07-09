import { buildLlmsTxt } from '@/lib/agent-markdown'
import { CONTENT_SIGNAL } from '@/lib/site'

// Serves /llms.txt : a concise, LLM-oriented index of the site.
export const dynamic = 'force-static'

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'content-signal': CONTENT_SIGNAL,
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
