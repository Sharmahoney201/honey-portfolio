import { services } from '../data'
import { Reveal, SecHead } from './Motion'
import Carousel, { useMobile } from './Carousel'

export default function Services() {
  const mobile = useMobile()

  return (
    <section id="services" className="section">
      <div className="container">
        <SecHead num="02" label="Capabilities" title="What I do" />

        {mobile ? (
          /* Phones: one card at a time, sliding on its own, with a scroller underneath */
          <Carousel label="What I do">
            {services.map((s, i) => (
              <div className="cap" key={s.title}>
                <span className="meta">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p className="cap-desc">{s.desc}</p>
                <ul>
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            ))}
          </Carousel>
        ) : (
          <div className="cap-grid">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="cap">
                <span className="meta">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p className="cap-desc">{s.desc}</p>
                <ul>
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}