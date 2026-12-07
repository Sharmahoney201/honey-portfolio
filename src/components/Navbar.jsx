import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { profile, navLinks } from '../data'
import { scrollToId, EASE } from './Motion'

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 300 && !open)
    setScrolled(v > 20)
  })

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(href)
  }

  return (
    <>
      <motion.header
        className={`nav${scrolled ? ' scrolled' : ''}`}
        initial={{ y: -70 }}
        animate={{ y: hidden ? -70 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="container nav-inner">
          <a href="#home" className="logo" onClick={(e) => go(e, '#home')}>{profile.name}</a>
          <nav aria-label="Main">
            <ul className="nav-links">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="nav-right">
            <a href="#contact" className="nav-cta" onClick={(e) => go(e, '#contact')}>
              Let’s talk
            </a>
          </div>
          <button
            className={`menu-btn${open ? ' is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {navLinks.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease: EASE }}
              >
                {l.label}
              </motion.a>
            ))}
            <span className="meta mobile-mail">{profile.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}