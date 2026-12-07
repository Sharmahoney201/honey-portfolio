import { Children, useCallback, useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/* True on phones and small tablets. Desktop keeps its own layout, so components only switch
   to the carousel versions when this is true. */
export function useMobile(max = 820) {
  const query = `(max-width: ${max}px)`
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

/* Where each card sits in the pile. Position 0 is the card on top; the cards under it peek out
   below and get a little narrower, so the stack reads as a bundle. Everything is a transform or
   an opacity, so the browser animates every change smoothly. */
const LAYERS = [
  { t: 'none', o: 1, z: 3 },
  { t: 'translate3d(0, 14px, 0) scaleX(.94)', o: 1, z: 2 },
  { t: 'translate3d(0, 28px, 0) scaleX(.88)', o: 0.7, z: 1 },
]
const HIDDEN = { t: 'translate3d(0, 42px, 0) scaleX(.82)', o: 0, z: 0 }

const SWIPE = 70 // px a finger has to travel before the top card is thrown away
const PEEL_MS = 520 // how long the top card takes to fly off

/* A deck of cards. The top card peels off on its own, fading as it goes, and the next card
   steps up. You can also swipe the top card away in either direction, or drag the bar underneath
   to jump. Hovering or pressing pauses the auto-peel, and it picks up where it left off. */
export default function Carousel({ children, interval = 4800, label = 'Carousel' }) {
  const slides = Children.toArray(children)
  const n = slides.length
  const wrap = useRef(null)
  const rail = useRef(null)
  const [order, setOrder] = useState(() => slides.map((_, i) => i)) // order[0] is the top card
  const orderRef = useRef(order)
  orderRef.current = order
  const [out, setOut] = useState(0) // -1 or 1 while the top card flies off
  const [drag, setDrag] = useState(null) // horizontal offset while the top card is being dragged
  const [snap, setSnap] = useState(null) // card that jumps to the back without animating
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const busy = useRef(false)
  const timer = useRef(null)
  const elapsed = useRef(0)
  const start = useRef(null)
  const dxRef = useRef(0)
  const moved = useRef(false)
  const scrubbing = useRef(false)
  const inView = useInView(wrap, { margin: '-12% 0px -12% 0px' })
  const reduce = useReducedMotion()
  const paused = hovered || pressed
  const active = order[0]

  useEffect(() => () => clearTimeout(timer.current), [])

  const peel = useCallback((dir = 1) => {
    if (busy.current || n < 2) return
    busy.current = true
    elapsed.current = 0
    const leaving = orderRef.current[0]
    setOut(dir)
    timer.current = setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]])
      setSnap(leaving)
      setOut(0)
      busy.current = false
      setTimeout(() => setSnap(null), 60)
    }, PEEL_MS)
  }, [n])

  /* Jump so card i is on top (used by the bar). */
  const goTo = useCallback((i) => {
    if (busy.current) return
    elapsed.current = 0
    setOrder((o) => {
      const k = o.indexOf(i)
      return k > 0 ? [...o.slice(k), ...o.slice(0, k)] : o
    })
  }, [])

  /* Auto-peel. Time is counted with requestAnimationFrame so a pause keeps the time already
     spent, and resuming carries on from there instead of starting the wait again. */
  useEffect(() => {
    if (reduce || !inView || n < 2 || paused) return
    let raf
    let last = performance.now()
    const tick = (now) => {
      elapsed.current += now - last
      last = now
      if (elapsed.current >= interval) {
        elapsed.current = 0
        peel(1)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce, inView, n, interval, paused, peel])

  /* Swipe the top card. */
  const down = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    start.current = e.clientX
    dxRef.current = 0
    moved.current = false
    setPressed(true)
  }
  const move = (e) => {
    if (start.current === null) return
    const dx = e.clientX - start.current
    dxRef.current = dx
    if (!moved.current && Math.abs(dx) > 8) {
      moved.current = true
      e.currentTarget.setPointerCapture?.(e.pointerId)
    }
    if (moved.current) setDrag(dx)
  }
  const up = () => {
    if (start.current === null) return
    const dx = dxRef.current
    start.current = null
    setPressed(false)
    if (!moved.current) return
    setDrag(null)
    if (Math.abs(dx) > SWIPE) peel(dx < 0 ? -1 : 1)
  }

  /* Stop a link from firing at the end of a swipe. */
  const swallowClick = (e) => {
    if (moved.current) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  /* Bar: drag along it to jump between cards. */
  const scrub = (e) => {
    const r = rail.current.getBoundingClientRect()
    const w = r.width / n
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left - w / 2) / (r.width - w)))
    goTo(Math.round(ratio * (n - 1)))
  }
  const railDown = (e) => {
    scrubbing.current = true
    setPressed(true)
    rail.current.setPointerCapture(e.pointerId)
    scrub(e)
  }
  const railMove = (e) => {
    if (scrubbing.current) scrub(e)
  }
  const railUp = () => {
    scrubbing.current = false
    setPressed(false)
  }

  const pad = (v) => String(v).padStart(2, '0')

  return (
    <div className="car" ref={wrap} role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        className="car-deck"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClickCapture={swallowClick}
      >
        {slides.map((s, i) => {
          const p = order.indexOf(i)
          const layer = p < LAYERS.length ? LAYERS[p] : HIDDEN
          let style = { transform: layer.t, opacity: layer.o, zIndex: layer.z }
          if (i === snap) style = { ...style, transition: 'none' }
          if (p === 0 && out) {
            style = {
              transform: `translate3d(${out * 130}%, 0, 0) rotate(${out * 12}deg)`,
              opacity: 0,
              zIndex: 4,
              transition: 'transform .5s cubic-bezier(.4, 0, .2, 1), opacity .45s ease-out',
            }
          } else if (p === 0 && drag !== null) {
            style = {
              transform: `translate3d(${drag}px, 0, 0) rotate(${drag / 24}deg)`,
              zIndex: 4,
              transition: 'none',
            }
          }
          return (
            <div
              className="car-slide"
              key={i}
              style={style}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
            >
              {s}
            </div>
          )
        })}
      </div>

      <div className="car-bar">
        <span className="car-count">{pad(active + 1)} <i>/ {pad(n)}</i></span>
        <div
          className="car-rail"
          ref={rail}
          onPointerDown={railDown}
          onPointerMove={railMove}
          onPointerUp={railUp}
          onPointerCancel={railUp}
          aria-hidden="true"
        >
          <span
            className="car-thumb"
            style={{ '--w': `${100 / n}%`, '--p': n > 1 ? active / (n - 1) : 0 }}
          />
        </div>
      </div>
    </div>
  )
}
