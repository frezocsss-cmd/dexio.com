import { useRef } from 'react'
import { motion, useInView, useScroll, useSpring } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './ui/Reveal'
import Icon from './ui/Icons'
import './Process.css'

const STEP_ICONS = ['compass', 'target', 'pen', 'code', 'rocket']

const EASE = [0.22, 1, 0.36, 1]

function ProcessStep({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.55 })
  const isLeft = index % 2 === 0

  return (
    <li ref={ref} className={`process-step ${isLeft ? 'process-step--left' : 'process-step--right'} ${inView ? 'is-active' : ''}`}>
      <motion.div
        className="process-step__content glass glass--soft glass--lg"
        initial={{ opacity: 0, x: isLeft ? -34 : 34 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <span className="process-step__icon glass glass--soft glass--pill"><Icon name={STEP_ICONS[index]} size={20} /></span>
        <span className="process-step__num mono">0{index + 1} — {step.title.toUpperCase()}</span>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
      </motion.div>
      <div className="process-step__node glass glass--strong glass--pill" aria-hidden="true">
        <span className="process-step__node-inner" />
      </div>
    </li>
  )
}

export default function Process() {
  const { t } = useTranslation()
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 78%', 'end 55%'] })
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  const steps = t('process.steps', { returnObjects: true }) || []

  return (
    <section id="process" className="section process">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="process__head">
          <Reveal><span className="eyebrow">{t('process.eyebrow')}</span></Reveal>
          <Reveal delay={0.08}><h2 className="section-title">{t('process.title1')} <span className="accent">{t('process.title2')}</span></h2></Reveal>
          <Reveal delay={0.14}>
            <p className="lead">{t('process.description')}</p>
          </Reveal>
        </div>

        <div className="process__timeline" ref={timelineRef}>
          <div className="process__spine" aria-hidden="true">
            <motion.div className="process__spine-fill" style={{ scaleY: lineProgress }} />
          </div>
          <ol className="process__steps">
            {steps.map((step, index) => <ProcessStep key={step.title} step={step} index={index} />)}
          </ol>
        </div>
      </div>
    </section>
  )
}
