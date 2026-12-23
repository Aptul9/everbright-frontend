// Site copy, shared by the page and by the agent-facing endpoints so the two never drift.
export const MOTTO = 'Illumina il tuo business'
export const HEADLINE = 'Trasformiamo processi manuali in software e automazioni AI.'
export const LEAD =
  'Progettiamo e sviluppiamo il software, poi gestiamo anche l’infrastruttura su cui gira, in cloud o on-premise.'

// The id is also the floor of the drawing lit by the text (components/system/layers.ts).
export const servicesData = [
  {
    id: 'software',
    title: 'Sviluppo software',
    description:
      'Sviluppiamo applicazioni web, portali e app mobile su misura. Se hai già un sistema, anche vecchio, lo colleghiamo via API o lo ammoderniamo.',
    stack: ['React', 'Angular', 'Node.js', 'Python', 'PostgreSQL', 'Flutter', 'Android', 'iOS'],
  },
  {
    id: 'ai',
    title: 'Intelligenza artificiale',
    description:
      'Costruiamo agenti e pipeline RAG che lavorano sui dati della tua azienda, e server MCP per collegarli ai sistemi che usi già.',
    stack: ['RAG', 'LLM', 'server MCP', 'Python'],
  },
  {
    id: 'dati',
    title: 'Dati e analytics',
    description:
      'Progettiamo data warehouse e modelli dati, con controlli di qualità già in ingestion, e ci costruiamo sopra dashboard e report per la direzione.',
    stack: ['SQL', 'Databricks', 'Power BI'],
  },
  {
    id: 'cloud',
    title: 'Cloud e infrastruttura',
    description:
      'Portiamo i tuoi sistemi in cloud, su Kubernetes o OpenShift. L’infrastruttura è scritta come codice e i rilasci passano da una pipeline CI/CD.',
    stack: ['Kubernetes', 'OpenShift', 'Terraform', 'Helm', 'GitOps'],
  },
  {
    id: 'sicurezza',
    title: 'Sicurezza e conformità',
    description:
      'Cerchiamo le vulnerabilità con assessment e penetration test, poi facciamo l’hardening di sistemi e cloud. Se hai un audit, prepariamo le evidenze.',
    stack: ['Incident response', 'compliance'],
  },
  {
    id: 'helpdesk',
    title: 'Help desk e servizi gestiti',
    description:
      'I tuoi utenti hanno un solo contatto a cui rivolgersi. Noi gestiamo postazioni e asset e presidiamo le applicazioni, con SLA.',
    stack: ['Microsoft 365', 'Intune', 'ServiceNow'],
  },
]

export const modelsData = [
  {
    id: 'progetto',
    title: 'Ho un progetto da realizzare',
    description:
      'Nell’offerta trovi cosa facciamo, in quanto tempo e a che prezzo. Il progetto è consegnato quando lo accetti formalmente.',
    cta: 'Raccontaci il progetto',
  },
  {
    id: 'team',
    title: 'Mi serve un team dedicato',
    description:
      'Un nostro team lavora in modo continuativo sulla tua roadmap, con la capacità che concordiamo insieme.',
    cta: 'Scrivici che team ti serve',
  },
  {
    id: 'professionisti',
    title: 'Mi servono persone nel mio team',
    description:
      'I nostri professionisti entrano nel tuo team e usano i tuoi strumenti e i tuoi processi.',
    cta: 'Scrivici chi ti serve',
  },
  {
    id: 'gestione',
    title: 'Ho un sistema da far gestire',
    description:
      'Dopo il rilascio teniamo monitorato il sistema e ti diamo supporto, con SLA concordati.',
    cta: 'Scrivici di che sistema si tratta',
  },
] as const
