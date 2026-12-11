import { useRef } from 'react'
import { motion, useInView, useScroll, useSpring } from 'motion/react'
import { Reveal } from './ui/Reveal'
import Icon from './ui/Icons'
import './Process.css'

const STEPS = [
  {
    title: 'Discover',
    icon: 'compass',
    text: 'We listen, research and ask the right questions. Every good solution starts with a clear understanding of the problem.',
  },
  {
    title: 'Strategy',
    icon: 'target',
    text: 'We map the terrain, define priorities and shape a plan that connects business goals with real user needs.',
  },
  {
    title: 'Design',
    icon: 'pen',
    text: 'We turn direction into interfaces — systems, prototypes and details that make the product feel inevitable.',
  },
  {
    title: 'Development',
    icon: 'code',
    text: 'We build with modern technologies, disciplined engineering and continuous validation at every stage.',
  },
  {
    title: 'Launch',
    icon: 'rocket',
    text: 'We ship, measure and refine. Launch is a beginning, not an ending — improvement never stops.',
  },
]

const EASE = [0.22, 1, 0.36, 1]

function ProcessStep({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.55 })
  const isLeft = index % 2 === 0

  return (
    <li ref={ref} className={`process-step ${isLeft ? 'process-step--left' : 'process-step--right'} ${inView ? 'is-active' : ''}`}>
      <motion.div
        className="process-step__content"
        initial={{ opacity: 0, x: isLeft ? -34 : 34 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <span className="process-step__icon"><Icon name={step.icon} size={20} /></span>
        <span className="process-step__num mono">0{index + 1} — {step.title.toUpperCase()}</span>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
      </motion.div>
      <div className="process-step__node" aria-hidden="true">
        <span className="process-step__node-inner" />
      </div>
    </li>
  )
}

export default function Process() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 78%', 'end 55%'] })
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  return (
    <section id="process" className="section process">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="process__head">
          <Reveal><span className="eyebrow">05 / Our process</span></Reveal>
          <Reveal delay={0.08}><h2 className="section-title">HOW WE MOVE <span className="accent">FORWARD.</span></h2></Reveal>
          <Reveal delay={0.14}>
            <p className="lead">A clear path from first conversation to a product in the hands of real people.</p>
          </Reveal>
        </div>

        <div className="process__timeline" ref={timelineRef}>
          <div className="process__spine" aria-hidden="true">
            <motion.div className="process__spine-fill" style={{ scaleY: lineProgress }} />
          </div>
          <ol className="process__steps">
            {STEPS.map((step, index) => <ProcessStep key={step.title} step={step} index={index} />)}
          </ol>
        </div>
      </div>
    </section>
  )
}
