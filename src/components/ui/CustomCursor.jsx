import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import './ui.css'

const INTERACTIVE = 'a, button, input, textarea, select, label, [data-cursor="hover"]'

export default function CustomCursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 900px)')
  const reduce = useReducedMotion()
  const enabled = fine && !reduce
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)
  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const ringX = useSpring(mx, { stiffness: 320, damping: 26, mass: 0.45 })
  const ringY = useSpring(my, { stiffness: 320, damping: 26, mass: 0.45 })
  const frame = useRef(null)

  useEffect(() => {
    if (!enabled) return undefined

    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (event) => {
      mx.set(event.clientX)
      my.set(event.clientY)
      setVisible(true)
      if (frame.current) cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        setActive(Boolean(event.target instanceof Element && event.target.closest(INTERACTIVE)))
      })
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setActive(true)
    const onUp = (event) => {
      setActive(Boolean(event.target instanceof Element && event.target.closest(INTERACTIVE)))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [enabled, mx, my])

  if (!enabled) return null

  return (
    <div className={`cursor-layer ${visible ? 'is-visible' : ''} ${active ? 'is-active' : ''}`} aria-hidden="true">
      <motion.div className="cursor-dot" style={{ x: mx, y: my }} />
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY }}>
        <span className="cursor-ring__label" />
      </motion.div>
    </div>
  )
}
