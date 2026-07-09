import { servicesData, projectsData, valuesData } from './data'
import { SITE_URL } from './site'

// Client names shown in the Clients carousel (components/clients/Clients.tsx).
// Kept as a literal list here so the markdown builder stays edge-safe and free of JSX.
const CLIENTS = [
  'PwC',
  'KPMG',
  'Sky',
  'UniCredit',
  'Tesco',
  'Tata',
  'Capgemini',
  'MSC Cruises',
  'Delhaize',
  'Iveco',
  'European Central Bank',
  'Reply',
  'Fincons',
  'BIP',
  'agap2',
  'Microgame',
  'Ryze',
]

const COMPANY = {
  legalName: 'Everbright S.R.L.S.',
  address: 'Via Castromurro 39, 87021 Belvedere Marittimo (CS), Italia',
  vat: '03943760789',
  rea: 'CS-267446',
}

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
  s.push(
    'description: "Everbright S.R.L.S., servizi IT: sviluppo software, cloud, cyber security e IT help desk per aziende."'
  )
  s.push(`url: ${SITE_URL}/`)
  s.push('lang: it')
  s.push('---')
  s.push('')
  s.push('# Everbright')
  s.push('')
  s.push('**Illumina il tuo business.**')
  s.push('')
  s.push(
    'In Everbright trasformiamo la potenza del cambiamento in valore reale. Strategie innovative per aziende che guardano al futuro. Non siamo solo consulenti, siamo architetti del cambiamento digitale: aiutiamo le aziende a superare i confini del possibile con soluzioni eleganti e scalabili.'
  )
  s.push('')

  s.push('## Servizi')
  s.push('')
  for (const svc of servicesData) {
    s.push(`### ${svc.title}`)
    s.push('')
    s.push(`**${svc.category}.** ${svc.description}`)
    s.push('')
    s.push(svc.details.overview)
    s.push('')
    s.push('**Cosa offriamo:**')
    for (const f of svc.details.features) s.push(`- ${f}`)
    s.push('')
    s.push('**Benefici:**')
    for (const b of svc.details.benefits) s.push(`- ${b}`)
    s.push('')
    s.push(`**Stack:** ${svc.details.techStack.join(', ')}`)
    s.push('')
  }

  s.push('## Progetti')
  s.push('')
  for (const p of projectsData) {
    s.push(`### ${p.title}`)
    s.push('')
    s.push(`**${p.category}.** ${p.description}`)
    s.push('')
    s.push(`- **Situazione:** ${p.details.situation}`)
    s.push(`- **Azione:** ${p.details.action}`)
    s.push(`- **Risultato:** ${p.details.result}`)
    s.push(`- **Stack:** ${p.details.techStack.join(', ')}`)
    s.push('')
  }

  s.push('## Chi siamo')
  s.push('')
  for (const v of valuesData) {
    s.push(`### ${v.title}`)
    s.push('')
    s.push(v.description)
    s.push('')
    s.push(v.details)
    s.push('')
  }

  s.push('## Clienti')
  s.push('')
  s.push('Brand e aziende che hanno scelto la nostra esperienza:')
  s.push('')
  for (const c of CLIENTS) s.push(`- ${c}`)
  s.push('')

  s.push('## Azienda e contatti')
  s.push('')
  s.push(`- **Ragione sociale:** ${COMPANY.legalName}`)
  s.push(`- **Sede legale:** ${COMPANY.address}`)
  s.push(`- **P.IVA:** ${COMPANY.vat}`)
  s.push(`- **REA:** ${COMPANY.rea}`)
  s.push(`- **Contatti:** modulo di contatto su ${SITE_URL}/`)
  s.push('')

  return s.join('\n')
}

// Concise llms.txt index (Jeremy Howard spec): H1, blockquote summary, then link sections.
export function buildLlmsTxt(): string {
  const s: string[] = []

  s.push('# Everbright')
  s.push('')
  s.push(
    '> Everbright S.R.L.S., società italiana di servizi IT ("Illumina il tuo business"): sviluppo software su misura, cloud e infrastruttura, cyber security e IT help desk per aziende.'
  )
  s.push('')
  s.push(
    'Architetti del cambiamento digitale con sede a Belvedere Marittimo (CS), Italia. Trasformiamo la potenza del cambiamento in valore reale con soluzioni scalabili.'
  )
  s.push('')

  s.push('## Servizi')
  for (const svc of servicesData) {
    s.push(`- [${svc.title}](${SITE_URL}/#servizi): ${svc.description}`)
  }
  s.push('')

  s.push('## Contenuti')
  s.push(
    `- [Homepage in Markdown](${SITE_URL}/): versione markdown completa, richiedibile con header \`Accept: text/markdown\``
  )
  s.push(
    `- [Progetti](${SITE_URL}/#progetti): case study FinTech Hub, HealthConnect, SafeGrid, SmartLogistics`
  )
  s.push(`- [Chi siamo](${SITE_URL}/#values): mission, vision, valori e obiettivi`)
  s.push(
    `- [Clienti](${SITE_URL}/#clienti): PwC, KPMG, Sky, UniCredit, European Central Bank e altri`
  )
  s.push('')

  s.push('## Contatti')
  s.push(`- Modulo di contatto: ${SITE_URL}/`)
  s.push('- Sede legale: Via Castromurro 39, 87021 Belvedere Marittimo (CS), Italia')
  s.push('- P.IVA 03943760789')
  s.push('')

  return s.join('\n')
}
