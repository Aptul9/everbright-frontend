import { SITE_URL, CONTENT_SIGNAL } from '@/lib/site'

// robots.txt served as a custom route (instead of Next's metadata robots.ts) so it can carry
// Content-Signal directives (contentsignals.org) inside the file body, alongside the AI-bot
// allow rules. AI crawlers are allowed on purpose: this is a marketing site that wants agent
// visibility, and the explicit list makes that intent machine-readable.
export const dynamic = 'force-static'

const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Meta-ExternalAgent',
  'Bytespider',
]

export function GET() {
  const body = [
    'User-Agent: *',
    'Allow: /',
    `Content-Signal: ${CONTENT_SIGNAL}`,
    '',
    ...AI_BOTS.map((bot) => `User-Agent: ${bot}`),
    'Allow: /',
    `Content-Signal: ${CONTENT_SIGNAL}`,
    '',
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
