import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { profile, impact } from '../data'
import { EASE } from './Motion'
import { useMobile } from './Carousel'

const stat = (s) => `${s.to.toLocaleString('en-US')}${s.suffix}`

/**
 * Portrait card + floating detail chips.
 * Drop your photo at /public/avatar.jpg — until it exists, a monogram is shown.
 * Desktop: the chips drift with the pointer. Phones: there is no pointer, so the photo and the
 * chips drift past each other as you scroll, and the photo slides up into view on load.
 */
export default function Portrait() {
  const [err, setErr] = useState(false)
  const mobile = useMobile()
  const still = useReducedMotion()
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.6 })

  const aX = useTransform(sx, [-0.5, 0.5], [-14, 14])
  const aY = useTransform(sy, [-0.5, 0.5], [-10, 10])
  const bX = useTransform(sx, [-0.5, 0.5], [12, -12])
  const bY = useTransform(sy, [-0.5, 0.5], [8, -8])
  const cardX = useTransform(sx, [-0.5, 0.5], [6, -6])
  const cardY = useTransform(sy, [-0.5, 0.5], [4, -4])

  /* Scroll drift (phones only). The photo and the chips move at different speeds. */
  const k = still ? 0 : 1
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [22 * k, -22 * k])
  const chipAY = useTransform(scrollYProgress, [0, 1], [46 * k, -46 * k])
  const chipBY = useTransform(scrollYProgress, [0, 1], [-34 * k, 34 * k])

  const onMove = (e) => {
    if (mobile) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  const pop = (delay) => ({
    initial: { opacity: 0, y: 18, scale: 0.92 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { delay, duration: 0.7, ease: EASE },
  })

  return (
    <div className="hero-visual" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div
        className="portrait"
        style={mobile ? undefined : { x: cardX, y: cardY }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 1, ease: EASE }}
      >
        <div className="portrait-glow" aria-hidden="true" />
        {!err ? (
          <motion.div className="portrait-photo" style={mobile ? { y: photoY } : undefined}>
            <motion.img
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              onError={() => setErr(true)}
              initial={mobile ? { clipPath: 'inset(100% 0% 0% 0%)' } : false}
              animate={mobile ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
              transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
            />
          </motion.div>
        ) : (
          <div className="monogram" role="img" aria-label={`${profile.name} monogram`}>
            <strong>HS</strong>
          </div>
        )}
        <div className="portrait-cap">
          <div>
            <strong>{profile.name}</strong>
            <span>Software Engineer, SDE 1</span>
          </div>
          <span className="live"><i /> Open to work</span>
        </div>
      </motion.div>

      <motion.div className="chip chip-a" style={mobile ? { y: chipAY } : { x: aX, y: aY }}>
        <motion.div className="chip-in" {...pop(0.95)}>
          <b>{stat(impact[0])}</b>
          <span>leads managed in the CRM</span>
        </motion.div>
      </motion.div>

      <motion.div className="chip chip-b" style={mobile ? { y: chipBY } : { x: bX, y: bY }}>
        <motion.div className="chip-in" {...pop(1.1)}>
          <b>{stat(impact[2])}</b>
          <span>orders processed in 5 months</span>
        </motion.div>
      </motion.div>
    </div>
  )
}
