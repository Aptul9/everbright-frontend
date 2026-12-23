import { HEADLINE, LEAD, servicesData } from '@/lib/data'
import { Drawing } from './Drawing'

// One drawing, six services: the floor of the service being read lights up.
export function System() {
  return (
    <div className="system">
      <section className="hero" data-lit="software ai">
        <h1>{HEADLINE}</h1>
        <p className="lead">{LEAD}</p>
        <div className="actions">
          <a className="btn" href="#contatti" data-model="progetto">
            Raccontaci il progetto
          </a>
          <a className="link" href="#servizi">
            Vedi i servizi
          </a>
        </div>
      </section>

      <Drawing />

      <div className="services" id="servizi">
        <h2 className="sr">Servizi</h2>
        {servicesData.map((service) => (
          <section
            key={service.id}
            className="service"
            id={`s-${service.id}`}
            data-lit={service.id}
          >
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <p className="stack">{service.stack.join(', ')}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
