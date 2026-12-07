import { profile, statement, stackGroups } from '../data'
import { Reveal, SplitText, ScrollWords } from './Motion'
import { GitHub, LinkedIn, Arrow } from './Icons'
import { useMobile } from './Carousel'

const details = [
  ['Currently', `SDE 1 at ${profile.company}`],
  ['Focus', 'MERN, Spring Boot, integrations, AI'],
  ['Education', 'MCA, CDAC Noida'],
  ['Languages', 'Java, JavaScript, Python, SQL'],
]

/* Phones: instead of a long list, every group is one row that scrolls on its own, alternating
   direction. All the tools are visible in about a third of the height. */
function StackMarquee() {
  return (
    <div className="mq">
      <p className="sr-only">{stackGroups.map((g) => `${g.label}: ${g.items.join(', ')}`).join('. ')}</p>
      {stackGroups.map((g, r) => {
        const set = (dup) => (
          <div className="mq-set" aria-hidden="true" data-dup={dup ? '' : undefined}>
            {g.items.map((t) => <span className="mq-chip" key={t}>{t}</span>)}
          </div>
        )
        return (
          <div className="mq-group" key={g.label} aria-hidden="true">
            <span className="mq-cap">{g.label}</span>
            <div className="mq-row">
              <div className={`mq-track${r % 2 ? ' rev' : ''}`} style={{ '--dur': `${Math.max(16, g.items.length * 4.4)}s` }}>
                {set(false)}
                {set(true)}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function About() {
  const mobile = useMobile()
  return (
    <>
      <section id="about" className="section about">
        <div className="container">
          <Reveal className="sec-rule" y={0}>
            <span className="meta">(01)</span>
            <span className="meta">About</span>
          </Reveal>

          <div className="about-grid">
            {/* Left: heading + intro stay pinned while the right column scrolls */}
            <div className="about-left">
              <h2 className="sec-title about-title">
                <SplitText text="A bit about me" />
              </h2>
              <Reveal delay={0.1}>
                <p className="about-lead">
                  I’m Honey, a full-stack engineer in New Delhi. I joined {profile.company} as an intern and was
                  promoted to <em>SDE 1</em> within two months — building the internal tools and storefronts the
                  business runs on.
                </p>
              </Reveal>
            </div>

            <div className="about-body">
              <Reveal delay={0.1}>
                <p>
                  Most of my work sits where messy third-party data meets people who need clear answers: the Meta
                  Marketing API, payment gateways, logistics partners and CRMs, unified into dashboards that show
                  true profit.
                </p>
                <p>
                  So far that has meant 2,800+ orders processed, 968 campaigns tracked and 540,000+ leads managed.
                </p>
              </Reveal>
              <Reveal>
                <dl className="details">
                  {details.map(([k, v]) => (
                    <div key={k}>
                      <dt className="meta">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="about-actions">
                  <a href={profile.linkedin} className="btn" target="_blank" rel="noreferrer">
                    <LinkedIn /> LinkedIn <Arrow />
                  </a>
                  <a href={profile.github} className="btn" target="_blank" rel="noreferrer">
                    <GitHub /> GitHub <Arrow />
                  </a>
                </div>
              </Reveal>
              <Reveal>
                <h3 className="about-sub">Stack</h3>
                {mobile ? (
                  <StackMarquee />
                ) : (
                  <div className="stack-groups">
                    {stackGroups.map((g) => (
                      <div className="stack-group" key={g.label}>
                        <span className="meta">{g.label}</span>
                        <ul className="chips">
                          {g.items.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ScrollWords text={statement} />
    </>
  )
}