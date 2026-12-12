import { motion, useReducedMotion } from 'motion/react'
import './SplitTitle.css'

const EASE = [0.22, 1, 0.36, 1]

/** Word-by-word masked reveal for display titles. */
export default function SplitTitle({ text = '', className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  const words = text.split(/\s+/).filter(Boolean)

  return (
    <span className={`split-title ${className}`} aria-label={text}>
      {words.map((word, index) => (
        <span className="split-title__mask" key={`${word}-${index}`} aria-hidden="true">
          <motion.span
            className="split-title__word"
            initial={reduce ? false : { y: '115%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.75, delay: delay + index * 0.07, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
