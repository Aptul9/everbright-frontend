'use client'

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FocusEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { flushSync } from 'react-dom'
import { sendEmail } from '@/app/actions/sendEmail'
import { CONTACT_EMAIL } from '@/lib/company'
import {
  areas,
  emailError,
  isRequestType,
  nameError,
  requestTypes,
  roles,
  type RequestType,
} from '@/lib/contact'
import { Flight } from './Flight'

type Required = 'nome' | 'email'
const validate = { nome: nameError, email: emailError }

function Choices({ names }: { names: string[] }) {
  return names.map((name) => (
    <label key={name}>
      <input type="checkbox" name="aree" value={name} />
      {name}
    </label>
  ))
}

export function Contact() {
  const section = useRef<HTMLElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const summary = useRef<HTMLParagraphElement>(null)
  const details = useRef<HTMLDetailsElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const [kind, setKind] = useState<RequestType>('progetto')
  // A field has an entry once it has been checked, an empty string means it is fine.
  const [errors, setErrors] = useState<Partial<Record<Required, string>>>({})
  const [missing, setMissing] = useState(2)
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null)
  const hiring = kind === 'professionisti'

  const field = (name: Required) => form.current!.elements.namedItem(name) as HTMLInputElement
  const errorOf = (name: Required) => validate[name](field(name).value)
  const check = (name: Required) => setErrors((all) => ({ ...all, [name]: errorOf(name) }))

  const required = (name: Required) => ({
    id: name,
    name,
    required: true,
    'aria-describedby': `${name}-errore`,
    'aria-invalid': errors[name] === undefined ? undefined : errors[name] !== '',
  })

  function checkOnBlur({ target }: FocusEvent<HTMLInputElement>) {
    if (target.value) check(target.name as Required)
  }

  function checkOnChange({ target }: ChangeEvent<HTMLInputElement>) {
    const name = target.name as Required
    if (errors[name]) check(name)
    setMissing((['nome', 'email'] as const).filter(errorOf).length)
  }

  function reset() {
    form.current!.reset()
    details.current!.open = false
    setKind('progetto')
    setErrors({})
    setMissing(2)
    setStatus('idle')
    setSent(null)
  }

  // Links across the page lead here, some of them with the request already chosen.
  const isSent = sent !== null
  useEffect(() => {
    const open = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>('a[href="#contatti"]')
      if (!link) return
      if (isSent) reset()
      if (isRequestType(link.dataset.model)) setKind(link.dataset.model)
    }
    document.addEventListener('click', open)
    return () => document.removeEventListener('click', open)
  }, [isSent])

  useLayoutEffect(() => {
    if (!isSent) return
    title.current!.focus({ preventScroll: true })
    const target = matchMedia('(max-height: 560px)').matches ? title.current! : section.current!
    target.scrollIntoView({ block: 'start' })
  }, [isSent])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const found = { nome: errorOf('nome'), email: errorOf('email') }
    flushSync(() => {
      setErrors(found)
      setStatus('idle')
    })
    if (found.nome && found.email) return summary.current!.focus()
    if (found.nome || found.email) return field(found.nome ? 'nome' : 'email').focus()

    const data = new FormData(form.current!)
    setStatus('sending')
    const result = await sendEmail(data).catch(() => ({ success: false }))
    if (!result.success) return setStatus('failed')

    details.current!.open = false
    ;(form.current!.elements.namedItem('msg') as HTMLTextAreaElement).style.removeProperty('height')
    setStatus('idle')
    setSent({
      name: field('nome').value.trim().split(/\s+/)[0],
      email: field('email').value.trim(),
    })
  }

  const sendFromKeyboard = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey) || event.nativeEvent.isComposing)
      return
    event.preventDefault()
    form.current!.requestSubmit()
  }

  return (
    <section
      ref={section}
      className={sent ? 'contact sent' : 'contact'}
      id="contatti"
      aria-labelledby="contact-title"
      style={{ '--remaining': missing * 41 } as CSSProperties}
    >
      <div className="contact-intro">
        <h2 id="contact-title">Scrivici</h2>
        <a className="direct" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 19 19 5M6 5h13v13" />
          </svg>
        </a>
        <Flight />
      </div>

      <div className="paper">
        <form
          ref={form}
          method="post"
          aria-labelledby="contact-title"
          aria-busy={status === 'sending'}
          noValidate
          inert={isSent}
          onSubmit={submit}
        >
          <p
            ref={summary}
            className="errors"
            tabIndex={-1}
            hidden={!(errors.nome && errors.email && missing === 2)}
          >
            Controlla <a href="#nome">nome</a> ed <a href="#email">email</a>.
          </p>
          <div className="line-item">
            <label htmlFor="nome">Nome</label>
            <input
              {...required('nome')}
              onBlur={checkOnBlur}
              onChange={checkOnChange}
              autoComplete="name"
              placeholder="Nome e cognome"
            />
            <p className="issue" id="nome-errore" aria-live="polite">
              {errors.nome}
            </p>
          </div>
          <div className="line-item">
            <label htmlFor="email">Email</label>
            <input
              {...required('email')}
              onBlur={checkOnBlur}
              onChange={checkOnChange}
              type="email"
              autoComplete="email"
              placeholder="nome@azienda.it"
            />
            <p className="issue" id="email-errore" aria-live="polite">
              {errors.email}
            </p>
          </div>
          <div className="line-item">
            <label htmlFor="tipo">Oggetto</label>
            <select
              id="tipo"
              name="tipo"
              value={kind}
              onChange={(event) => setKind(event.target.value as RequestType)}
            >
              {Object.entries(requestTypes).map(([value, { label }]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
          <div className="message">
            <label htmlFor="msg">
              Messaggio <span>(facoltativo)</span>
            </label>
            <textarea
              id="msg"
              name="msg"
              rows={4}
              maxLength={10000}
              placeholder={requestTypes[kind].prompt}
              onKeyDown={sendFromKeyboard}
            />
          </div>
          <div className="send-row">
            <details ref={details}>
              <summary>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                <span>{hiring ? 'Azienda e profili' : 'Azienda e servizi'}</span>
              </summary>
              <div className="line-item">
                <label htmlFor="azienda">Azienda</label>
                <input
                  id="azienda"
                  name="azienda"
                  autoComplete="organization"
                  placeholder="Nome azienda"
                />
              </div>
              {/* Both lists stay mounted: a disabled one keeps its choices but is not sent. */}
              <fieldset id="servizi-richiesti" disabled={hiring} hidden={hiring}>
                <legend>Servizi</legend>
                <Choices names={areas} />
              </fieldset>
              <fieldset id="profili" disabled={!hiring} hidden={!hiring}>
                <legend>Profili</legend>
                <Choices names={roles} />
              </fieldset>
            </details>
            <button className="btn" type="submit" aria-disabled={status === 'sending'}>
              {status === 'sending' ? 'Invio in corso' : 'Invia messaggio'}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17m-7-7 7 7-7 7" />
              </svg>
            </button>
            <p className="failed" role="alert">
              {status === 'failed' &&
                `Il messaggio non è partito. Riprova, oppure scrivi a ${CONTACT_EMAIL}.`}
            </p>
          </div>
        </form>
        <div className="reply" hidden={!sent}>
          <h3 ref={title} tabIndex={-1}>
            Grazie, {sent?.name}.
          </h3>
          <p>
            Ti rispondiamo a <strong>{sent?.email}</strong>.
          </p>
          <ol>
            <li>Ti mandiamo un’offerta con attività, tempi e costi oppure i profili che cerchi.</li>
            <li>
              Conosci le persone proposte e concordiamo obiettivi, tempi e modalità di lavoro.
            </li>
            <li>Quando si parte, hai un unico referente che ti aggiorna sul lavoro.</li>
          </ol>
          <button
            className="link"
            type="button"
            onClick={() => {
              flushSync(reset)
              field('nome').focus()
            }}
          >
            Scrivi un altro messaggio
          </button>
        </div>
      </div>
    </section>
  )
}
