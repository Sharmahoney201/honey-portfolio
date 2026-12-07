import { impact } from '../data'
import { Reveal, SecHead, Counter } from './Motion'

export default function Impact() {
  return (
    <section className="section impact">
      <div className="container">
        <SecHead num="04" label="By the numbers" title="Impact so far" />
        <div className="impact-grid">
          {impact.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="stat">
              <div className="stat-num"><Counter to={s.to} suffix={s.suffix} /></div>
              <p>{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}