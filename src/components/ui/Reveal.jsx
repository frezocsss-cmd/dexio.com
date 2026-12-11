import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

/** Single element that reveals once when it enters the viewport. */
export function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 30,
  x = 0,
  className = '',
  amount = 0.2,
  ...rest
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as] ?? motion.div

  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/** Container that staggers its StaggerItem children on scroll. */
export function Stagger({
  children,
  as = 'div',
  delay = 0,
  stagger = 0.09,
  className = '',
  ...rest
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as] ?? motion.div

  return (
    <Comp
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -40px 0px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

export function StaggerItem({ children, as = 'div', className = '', y = 28, ...rest }) {
  const Comp = motion[as] ?? motion.div

  return (
    <Comp
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/** Word-by-word / line-by-line entrance for display headings. */
export function TextReveal({ children, className = '', delay = 0, as = 'span' }) {
  const reduce = useReducedMotion()
  const Comp = motion[as] ?? motion.span

  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: '0.42em', filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: '0em', filter: 'blur(0px)' }}
      transition={{ duration: 0.95, delay, ease: EASE }}
    >
      {children}
    </Comp>
  )
}
