// Company identity + client roster, shared by the Markdown builders (lib/agent-markdown.ts)
// and the agent-facing endpoints (MCP server, Agent Skills index). Kept dependency-free and
// JSX-free so it stays edge-safe and importable from both server and client code.
export const COMPANY = {
  legalName: 'Everbright S.R.L.S.',
  address: 'Via Castromurro 39, 87021 Belvedere Marittimo (CS), Italia',
  vat: '03943760789',
  rea: 'CS-267446',
} as const

export const CONTACT_EMAIL = 'commerciale@everbright.it'

// Client names shown in the Clients carousel (components/clients/Clients.tsx).
export const CLIENTS = [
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
] as const
