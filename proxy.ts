import { NextRequest, NextResponse } from 'next/server'
import { buildHomepageMarkdown, estimateTokens } from '@/lib/agent-markdown'
import { CONTENT_SIGNAL } from '@/lib/site'

// Markdown content negotiation, same contract as Cloudflare "Markdown for Agents":
// an agent sends `Accept: text/markdown` to the same URL and gets Markdown instead of HTML.
// Implemented natively here because the site is hosted on Vercel (no Cloudflare edge toggle).
// Uses the Next.js 16 `proxy` convention (formerly `middleware`).
export function proxy(request: NextRequest) {
  const accept = request.headers.get('accept') || ''
  const wantsMarkdown = request.method === 'GET' && accept.includes('text/markdown')

  if (wantsMarkdown) {
    const markdown = buildHomepageMarkdown()
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        'content-type': 'text/markdown; charset=utf-8',
        'content-signal': CONTENT_SIGNAL,
        'x-markdown-tokens': String(estimateTokens(markdown)),
        vary: 'Accept',
        'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
      },
    })
  }

  // Normal HTML response. Advertise that the representation varies by Accept so
  // CDNs never serve HTML to a markdown request (or vice versa).
  const res = NextResponse.next()
  res.headers.set('vary', 'Accept')
  return res
}

// Only the homepage negotiates. The GET guard above keeps Server Action POSTs to `/` untouched.
export const config = {
  matcher: '/',
}
