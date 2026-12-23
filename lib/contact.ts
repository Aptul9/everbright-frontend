// Choices of the contact form, shared by the form and by the server action that checks them.
export const requestTypes = {
  progetto: { label: 'Nuovo progetto', prompt: 'Cosa vuoi realizzare?' },
  team: { label: 'Team dedicato', prompt: 'Su cosa lavorerà il team?' },
  professionisti: { label: 'Professionisti', prompt: 'Chi manca nel tuo team?' },
  gestione: { label: 'Gestione sistemi', prompt: 'Che sistema dobbiamo gestire?' },
}
export type RequestType = keyof typeof requestTypes

export const isRequestType = (value: unknown): value is RequestType =>
  typeof value === 'string' && Object.hasOwn(requestTypes, value)

export const areas = ['Software', 'AI', 'Dati', 'Cloud', 'Sicurezza', 'Help desk']

export const roles = [
  'Solution architect',
  'Cloud architect',
  'Full-stack engineer',
  'Mobile engineer',
  'DevOps engineer',
  'AI engineer',
  'Data engineer',
  'Security engineer',
  'Service desk',
  'Project manager',
]

export function nameError(value: string) {
  const name = value.trim()
  if (!name) return 'Inserisci il tuo nome.'
  return name.length > 1 ? '' : 'Usa almeno due caratteri.'
}

export function emailError(value: string) {
  const email = value.trim()
  if (!email) return 'Inserisci la tua email.'
  return /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ? '' : 'Controlla l’indirizzo email.'
}
