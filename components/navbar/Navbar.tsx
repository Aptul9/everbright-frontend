import { Brand } from './Brand'

export function Navbar() {
  return (
    <header className="bar">
      <Brand />
      <nav aria-label="Principale">
        <a href="#servizi">Servizi</a>
        <a href="#clienti">Clienti</a>
        <a href="#collaborazione">Come lavoriamo</a>
      </nav>
      <a className="btn btn-small" href="#contatti">
        Scrivici
      </a>
    </header>
  )
}
