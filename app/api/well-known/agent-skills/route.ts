import { SITE_URL } from '@/lib/site'
import { buildLlmsTxt, buildHomepageMarkdown } from '@/lib/agent-markdown'

// Agent Skills discovery index (RFC v0.2.0). Served at /.well-known/agent-skills/index.json
// via a rewrite in next.config.ts. Each entry points at a real, already-published Markdown
// resource and carries a sha256 digest of the exact bytes served, so agents can verify it.
export const dynamic = 'force-static'

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function GET() {
  const llms = buildLlmsTxt()
  const homepage = buildHomepageMarkdown()

  const skills = [
    {
      name: 'everbright-overview',
      type: 'text/markdown',
      description:
        'Indice llms.txt di Everbright: servizi IT, contenuti, contatti e dati societari.',
      url: `${SITE_URL}/llms.txt`,
      sha256: await sha256Hex(llms),
    },
    {
      name: 'everbright-homepage',
      type: 'text/markdown',
      description:
        'Homepage completa di Everbright in Markdown: servizi, progetti, valori, clienti e azienda.',
      url: `${SITE_URL}/`,
      sha256: await sha256Hex(homepage),
    },
  ]

  const index = {
    $schema: 'https://agentskills.io/schemas/skills-index-v0.2.0.json',
    version: '0.2.0',
    skills,
  }

  return Response.json(index, {
    headers: {
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
