import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView, useReducedMotion, animate } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1]

export function scrollToId(hash) {
  const el = document.querySelector(hash)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -64 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </M>
  )
}

/* Word-by-word slide-up. Wrap a word in *stars* to highlight it in the accent colour.
   The in-view check watches the outer (unclipped) wrapper: the masked words themselves are
   clipped by clip-path, so the browser would never report them as visible. */
export function SplitText({ text, delay = 0, stagger = 0.05, immediate = false, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const go = immediate || inView
  const words = text.split(' ')

  return (
    <span ref={ref} className={`split ${className}`}>
      <span className="sr-only">{text.replaceAll('*', '')}</span>
      <span aria-hidden="true">
        {words.map((raw, i) => {
          const hl = raw.includes('*')
          const w = raw.replaceAll('*', '')
          return (
            <Fragment key={i}>
              <span className={`split-mask${hl ? ' hl' : ''}`}>
                <motion.span
                  className="split-word"
                  initial={{ y: '120%' }}
                  animate={{ y: go ? '0%' : '120%' }}
                  transition={{ duration: 0.9, delay: go ? delay + i * stagger : 0, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 ? ' ' : null}
            </Fragment>
          )
        })}
      </span>
    </span>
  )
}

function PinWord({ children, progress, range, em, still }) {
  const opacity = useTransform(progress, range, still ? [1, 1] : [0.16, 1])
  const y = useTransform(progress, range, still ? ['0em', '0em'] : ['0.14em', '0em'])
  return (
    <span className={`statement-word${em ? ' em' : ''}`}>
      <motion.span style={{ opacity, y, display: 'inline-block' }}>{children}</motion.span>
    </span>
  )
}

/* Compact statement. No pinning and no extra scroll distance: the words fill in from grey to
   black while the block scrolls up through the screen (about half a screen of scrolling), so it
   costs no extra height and never feels slow. */
export function ScrollWords({ text }) {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 55%'] })
  const words = text.split(' ')
  const span = 0.8

  return (
    <div className="statement">
      <div className="container">
        <p className="statement-text" ref={ref}>
          <span className="sr-only">{text.replaceAll('*', '')}</span>
          <span aria-hidden="true">
            {words.map((raw, i) => {
              const start = (i / words.length) * span
              const end = Math.min(start + (span / words.length) * 3, 1)
              return (
                <PinWord key={i} progress={scrollYProgress} range={[start, end]} em={raw.includes('*')} still={still}>
                  {raw.replaceAll('*', '')}
                </PinWord>
              )
            })}
          </span>
        </p>
      </div>
    </div>
  )
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {val.toLocaleString('en-US')}
      <span className="suffix">{suffix}</span>
    </span>
  )
}

export function SecHead({ num, label, title, children }) {
  return (
    <div className="sec-head">
      <Reveal className="sec-rule" y={0}>
        <span className="meta">({num})</span>
        <span className="meta">{label}</span>
      </Reveal>
      <div className="sec-row">
        <h2 className="sec-title">
          <SplitText text={title} />
        </h2>
        {children && <Reveal delay={0.15}>{children}</Reveal>}
      </div>
    </div>
  )
}