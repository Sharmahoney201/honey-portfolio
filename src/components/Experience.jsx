import { experience, impact } from '../data'
import { Reveal, SecHead, Counter } from './Motion'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SecHead num="04" label="Experience" title="Where I’ve worked" />

        <div className="impact-grid">
          {impact.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stat">
              <div className="stat-num"><Counter to={s.to} suffix={s.suffix} /></div>
              <p>{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="jobs">
          {experience.map((job, i) => (
            <Reveal key={job.role} delay={i * 0.08} className="job">
              <div className="job-side">
                <span className="meta">{job.period}</span>
                <span className="meta">{job.place}</span>
                {job.note && <span className="note">{job.note}</span>}
              </div>
              <div>
                <h3>{job.role}</h3>
                <span className="job-company">{job.company}</span>
              </div>
              <ul>
                {job.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}