import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile, stack } from '../data'
import { SplitText, scrollToId, EASE } from './Motion'
import { Download, GitHub, LinkedIn, Mail } from './Icons'
import Portrait from './Avatar'

function useDelhiTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Hero() {
  const time = useDelhiTime()

  const fade = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.7, ease: EASE },
  })

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              <SplitText text="Full-stack" immediate delay={0.15} />
              <span className="outline">
                <SplitText text="engineer." immediate delay={0.3} />
              </span>
            </h1>

            <motion.p className="hero-lede" {...fade(0.65)}>
              I’m an SDE 1 at {profile.company}, building the systems behind ads, orders and leads: analytics,
              CRMs and storefronts on MERN and Spring Boot, plus the integrations and AI that make them useful.
            </motion.p>

            <motion.div className="hero-actions" {...fade(0.75)}>
              <a href="#work" className="btn btn-dark" onClick={(e) => { e.preventDefault(); scrollToId('#work') }}>
                View my work
              </a>
              <a href={profile.resume} className="btn" download>
                Download résumé <Download />
              </a>
              <span className="sep" aria-hidden="true" />
              <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHub /></a>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
              <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
            </motion.div>

            <motion.dl className="hero-facts" {...fade(0.9)}>
              <div>
                <dt>Role</dt>
                <dd>Software Engineer, SDE 1</dd>
              </div>
              <div>
                <dt>Company</dt>
                <dd>{profile.company}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>
                  New Delhi, India
                  <small>{time} local time</small>
                </dd>
              </div>
            </motion.dl>
          </div>

          <Portrait />
        </div>
      </div>

      <div className="ticker" aria-label="Tech stack">
        <div className="ticker-track">
          {[...stack, ...stack].map((t, i) => (
            <span className="ticker-item" key={i} aria-hidden={i >= stack.length}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
