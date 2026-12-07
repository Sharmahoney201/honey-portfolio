import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects, personal, profile } from '../data'
import { Reveal, SecHead, Counter } from './Motion'
import { Arrow, GitHub } from './Icons'
import Carousel, { useMobile } from './Carousel'

const ecommerce = projects.filter((p) => p.group === 'ecommerce')
const internal = projects.filter((p) => p.group === 'internal')

/* The inside of a project card (shared by the desktop stack and the phone carousel). */
function CardBody({ p }) {
  return (
    <>
      <div className="pc-visual">
        <div className="pc-top">
          <span className="pc-badge">{p.type}</span>
          <span>{p.year}</span>
        </div>

        {p.image ? (
          <img className="pc-shot" src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
        ) : (
          <div className="pc-metrics">
            {p.metrics.map((m) => (
              <div className="pc-metric" key={m.l}>
                <b className={m.to == null ? 'txt' : undefined}>
                  {m.to != null ? <Counter to={m.to} suffix={m.suffix || ''} /> : m.v}
                </b>
                <small>{m.l}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pc-body">
        <span className="label">{p.subtitle}</span>
        <h3>{p.title}</h3>
        <p className="pc-desc">{p.desc}</p>
        <div className="tags">
          {p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}
        </div>
        <div className="pc-foot">
          {p.link ? (
            <a className="btn btn-dark" href={p.link} target="_blank" rel="noreferrer">
              Visit site <Arrow />
            </a>
          ) : p.group === 'internal' ? (
            <span className="label">Private tool, built for {profile.company}’s team</span>
          ) : null}
        </div>
      </div>
    </>
  )
}

/* Desktop: cards stick to the top as you scroll and the next card slides over them;
   each card shrinks slightly as the ones after it land, so the pile reads as depth. */
function StackCard({ p, i, n, progress }) {
  const last = n - 1
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (last - i) * 0.035])

  return (
    <motion.article
      className="pcard"
      style={{ '--i': i, '--c1': p.colors[0], '--c2': p.colors[1], scale }}
    >
      <CardBody p={p} />
    </motion.article>
  )
}

function MobileCard({ p }) {
  return (
    <article className="pcard" style={{ '--c1': p.colors[0], '--c2': p.colors[1] }}>
      <CardBody p={p} />
    </article>
  )
}

function PersonalCard({ a }) {
  return (
    <article className="ppcard">
      <span className="label">{a.stack}</span>
      <h3>{a.title}</h3>
      <p>{a.desc}</p>
      <div className="prow-links">
        {a.live && <a href={a.live} target="_blank" rel="noreferrer">Live <Arrow /></a>}
        <a href={a.code} target="_blank" rel="noreferrer">Code <GitHub /></a>
      </div>
    </article>
  )
}

function CardStack({ items }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <div className="pstack" ref={ref}>
      {items.map((p, i) => (
        <StackCard key={p.title} p={p} i={i} n={items.length} progress={scrollYProgress} />
      ))}
    </div>
  )
}

function GroupHead({ title, note }) {
  return (
    <Reveal className="pgroup-head">
      <h3>{title}</h3>
      <p>{note}</p>
    </Reveal>
  )
}

export default function Projects() {
  const mobile = useMobile()

  if (mobile) {
    return (
      <section id="work" className="section">
        <div className="container">
          <SecHead num="03" label="Work" title="Featured Projects">
            <a href={profile.github} className="btn" target="_blank" rel="noreferrer">
              <GitHub /> View GitHub
            </a>
          </SecHead>

          <Carousel label="Featured projects">
            {[...ecommerce, ...internal].map((p) => <MobileCard key={p.title} p={p} />)}
          </Carousel>

          <GroupHead title="Personal projects" note="Built on my own, with live demos and code." />
          <Carousel label="Personal projects" interval={5200}>
            {personal.map((a) => <PersonalCard key={a.title} a={a} />)}
          </Carousel>
        </div>
      </section>
    )
  }

  return (
    <section id="work" className="section">
      <div className="container">
        <SecHead num="03" label="Work" title="Featured Projects">
          <a href={profile.github} className="btn" target="_blank" rel="noreferrer">
            <GitHub /> View GitHub
          </a>
        </SecHead>

        <GroupHead
          title="E-commerce platforms"
          note={`Customer-facing stores I built at ${profile.company}.`}
        />
        <CardStack items={ecommerce} />

        <GroupHead
          title="Internal tools"
          note={`Dashboards and automation the ${profile.company} team runs on every day.`}
        />
        <CardStack items={internal} />

        <GroupHead title="Personal projects" note="Built on my own, with live demos and code." />
        <div className="rows">
          {personal.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06} className="prow">
              <h3>{a.title}</h3>
              <div>
                <p>{a.desc}</p>
                <span className="label">{a.stack}</span>
              </div>
              <div className="prow-links">
                {a.live && (
                  <a href={a.live} target="_blank" rel="noreferrer">Live <Arrow /></a>
                )}
                <a href={a.code} target="_blank" rel="noreferrer">Code <GitHub /></a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}