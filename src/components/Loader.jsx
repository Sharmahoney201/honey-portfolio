import { useEffect, useState } from 'react'
import { motion, animate } from 'framer-motion'
import { profile } from '../data'

export default function Loader({ onDone }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    const c = animate(0, 100, {
      duration: 1.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => setTimeout(onDone, 150),
    })
    return () => c.stop()
  }, [onDone])

  return (
    <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
      <div className="loader-top">
        <span>{profile.name}</span>
        <span className="meta">Portfolio — 2026</span>
      </div>
      <div>
        <div className="loader-count">{String(n).padStart(3, '0')}</div>
        <div className="loader-bar"><i style={{ transform: `scaleX(${n / 100})` }} /></div>
      </div>
    </motion.div>
  )
}