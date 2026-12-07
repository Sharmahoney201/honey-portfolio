import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { profile, navLinks } from '../data'
import { Reveal, scrollToId, EASE } from './Motion'
import { Arrow } from './Icons'

/* The big name: letters rise in one by one, then react to the pointer (the ones near the cursor
   lift and turn orange). The lower part fades out, which gives the footer depth. On touch screens,
   where there is no pointer, an orange wave runs through the letters instead. */
function FooterName({ text }) {
  const ref = useRef(null)
  const raf = useRef(0)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const reduce = useReducedMotion()

  const onMove = (e) => {
    if (reduce) return
    const { clientX, clientY } = e
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      ref.current?.querySelectorAll('.fl-in').forEach((n) => {
        const r = n.getBoundingClientRect()
        const d = Math.hypot(clientX - (r.left + r.width / 2), clientY - (r.top + r.height / 2))
        n.style.setProperty('--k', Math.max(0, 1 - d / (r.height * 1.05)).toFixed(3))
      })
    })
  }
  const onLeave = () => {
    cancelAnimationFrame(raf.current)
    ref.current?.querySelectorAll('.fl-in').forEach((n) => n.style.setProperty('--k', '0'))
  }

  return (
    <div className="footer-name" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} aria-label={text} role="img">
      <span aria-hidden="true">
        {[...text].map((ch, i) =>
          ch === ' ' ? (
            <span className="fl-space" key={i} />
          ) : (
            <motion.span
              className="fl"
              key={i}
              initial={{ y: '115%' }}
              animate={{ y: inView ? '0%' : '115%' }}
              transition={{ duration: 1, delay: inView ? i * 0.06 : 0, ease: EASE }}
            >
              <span className="fl-in" style={{ '--n': i }}>{ch}</span>
            </motion.span>
          ),
        )}
      </span>
    </div>
  )
}

export default function Footer() {
  const go = (e, href) => {
    e.preventDefault()
    scrollToId(href)
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Reveal>
            <p className="footer-head">
              Open to full-time roles and freelance work in full-stack and integrations.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <span className="meta">Index</span>
            <ul className="footer-list">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.16}>
            <span className="meta">Elsewhere</span>
            <ul className="footer-list">
              <li><a href={`mailto:${profile.email}`}>Email</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={profile.resume} download>Résumé</a></li>
            </ul>
          </Reveal>
        </div>

        <FooterName text={profile.name} />

        <div className="footer-bottom">
          <span className="meta">© 2026 {profile.name}. Designed &amp; built by me.</span>
          <a href="#home" className="meta back-top" onClick={(e) => go(e, '#home')}>
            Back to top <Arrow style={{ transform: 'rotate(-45deg)' }} />
          </a>
        </div>
      </div>
    </footer>
  )
}