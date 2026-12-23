import { HEADLINE, LEAD, MOTTO, modelsData, servicesData } from './data'
import { SITE_URL } from './site'
import { CLIENTS, COMPANY, CONTACT_EMAIL } from './company'

// Rough token estimate (~4 chars/token), used for the x-markdown-tokens response header.
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4)
}

// Full homepage rendered as Markdown, served when an agent sends `Accept: text/markdown`.
// Sourced from lib/data.ts so it never drifts from the rendered page.
export function buildHomepageMarkdown(): string {
  const s: string[] = []

  s.push('---')
  s.push('title: "Everbright: Illumina il tuo business"')
  s.push(`description: "${HEADLINE}"`)
  s.push(`url: ${SITE_URL}/`)
  s.push('lang: it')
  s.push('---')
  s.push('')
  s.push('# Everbright')
  s.push('')
  s.push(`**${MOTTO}.** ${HEADLINE}`)
  s.push('')
  s.push(LEAD)
  s.push('')

  s.push('## Servizi')
  s.push('')
  for (const svc of servicesData) {
    s.push(`### ${svc.title}`)
    s.push('')
    s.push(svc.description)
    s.push('')
    s.push(`**Stack:** ${svc.stack.join(', ')}`)
    s.push('')
  }

  s.push('## Come lavoriamo')
  s.push('')
  for (const model of modelsData) {
    s.push(`### ${model.title}`)
    s.push('')
    s.push(model.description)
    s.push('')
  }

  s.push('## Clienti')
  s.push('')
  for (const c of CLIENTS) s.push(`- ${c}`)
  s.push('')

  s.push('## Azienda e contatti')
  s.push('')
  s.push(`- **Ragione sociale:** ${COMPANY.legalName}`)
  s.push(`- **Sede legale:** ${COMPANY.address}`)
  s.push(`- **P.IVA:** ${COMPANY.vat}`)
  s.push(`- **REA:** ${COMPANY.rea}`)
  s.push(`- **Contatti:** ${CONTACT_EMAIL} oppure modulo su ${SITE_URL}/#contatti`)
  s.push('')

  return s.join('\n')
}

// Concise llms.txt index (Jeremy Howard spec): H1, blockquote summary, then link sections.
export function buildLlmsTxt(): string {
  const s: string[] = []

  s.push('# Everbright')
  s.push('')
  s.push(`> ${COMPANY.legalName}, società italiana di servizi IT ("${MOTTO}"). ${HEADLINE}`)
  s.push('')
  s.push(LEAD)
  s.push('')

  s.push('## Servizi')
  for (const svc of servicesData) {
    s.push(`- [${svc.title}](${SITE_URL}/#s-${svc.id}): ${svc.description}`)
  }
  s.push('')

  s.push('## Contenuti')
  s.push(
    `- [Homepage in Markdown](${SITE_URL}/): versione markdown completa, richiedibile con header \`Accept: text/markdown\``
  )
  s.push(
    `- [Come lavoriamo](${SITE_URL}/#collaborazione): progetto, team dedicato, professionisti, gestione di sistemi`
  )
  s.push(
    `- [Clienti](${SITE_URL}/#clienti): PwC, KPMG, Sky, UniCredit, European Central Bank e altri`
  )
  s.push('')

  s.push('## Contatti')
  s.push(`- Email: ${CONTACT_EMAIL}`)
  s.push(`- Modulo di contatto: ${SITE_URL}/#contatti`)
  s.push('- Sede legale: Via Castromurro 39, 87021 Belvedere Marittimo (CS), Italia')
  s.push('- P.IVA 03943760789')
  s.push('')

  s.push('## Per agenti AI')
  s.push(`- Server MCP (Streamable HTTP): ${SITE_URL}/api/mcp`)
  s.push(`- MCP Server Card: ${SITE_URL}/.well-known/mcp/server-card.json`)
  s.push(`- API Catalog (RFC 9727): ${SITE_URL}/.well-known/api-catalog`)
  s.push(`- OpenAPI: ${SITE_URL}/openapi.json`)
  s.push(`- Agent Skills: ${SITE_URL}/.well-known/agent-skills/index.json`)
  s.push('- Homepage in Markdown: stessa URL con header `Accept: text/markdown`')
  s.push('')

  return s.join('\n')
}
