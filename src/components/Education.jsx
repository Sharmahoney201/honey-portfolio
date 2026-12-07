import { education, certifications } from '../data'
import { Reveal, SecHead } from './Motion'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SecHead num="05" label="Education" title="Education & certifications" />
        <div className="edu-grid">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08} className="edu-card">
              <span className="meta">{e.label}</span>
              <h3>{e.title}</h3>
              <div className="edu-foot">
                <span>{e.place}</span>
                <strong>{e.score}</strong>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="table">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <div className="table-row">
                <h3>{c.title}</h3>
                <p>{c.by}</p>
                <span className="meta">{c.note}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}