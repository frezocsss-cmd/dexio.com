import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Reveal, Stagger, StaggerItem } from './ui/Reveal'
import MagneticButton from './ui/MagneticButton'
import Icon from './ui/Icons'
import { useSmoothScroll } from './ui/scrollContext'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { DexioMark } from './ui/Logo'
import './About.css'

const CAPABILITY_ICONS = ['spark', 'pen', 'layers', 'target']

export default function About() {
  const { t } = useTranslation()
  const { scrollTo } = useSmoothScroll()
  const frameRef = useRef(null)
  const reduce = useReducedMotion()
  const fine = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 900px)')
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
  const visualY = useTransform(scrollYProgress, [0, 1], [36, -36])

  const go = (event) => {
    event.preventDefault()
    scrollTo('#process')
    window.history.replaceState(null, '', '#process')
  }

  return (
    <section id="about" className="section about">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="about__split">
          <div className="about__copy">
            <Reveal><span className="eyebrow">{t('about.eyebrow')}</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title about__title">{t('about.title1')} <span className="accent">{t('about.title2')}</span></h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="lead about__lead">{t('about.description')}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="body-copy about__body">{t('about.body')}</p>
            </Reveal>
            <Reveal delay={0.26}>
              <div className="about__actions">
                <MagneticButton>
                  <a href="#process" className="btn btn--ghost" onClick={go}>
                    <span>{t('about.cta')}</span>
                    <Icon name="arrow-up-right" size={16} className="btn__arrow" />
                  </a>
                </MagneticButton>
                <span className="about__signature mono">{t('about.signature')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal className="about__visual" delay={0.1} x={30}>
            <motion.div
              ref={frameRef}
              className="about__visual-parallax"
              style={fine && !reduce ? { y: visualY } : undefined}
            >
              <div className="about__visual-frame glass glass--lg">
                <div className="about__orb about__orb--one" />
                <div className="about__orb about__orb--two" />
                <div className="about__orb about__orb--three" />
                <div className="about__scan" />
                <div className="about__cube">
                  <span className="about__face about__face--front" />
                  <span className="about__face about__face--back" />
                  <span className="about__face about__face--left" />
                  <span className="about__face about__face--right" />
                  <span className="about__face about__face--top" />
                  <span className="about__face about__face--bottom" />
                </div>
                <div className="about__core glass glass--strong glass--pill"><DexioMark size={46} /></div>
                <span className="about__coord about__coord--tl mono">SYS / 0X39</span>
                <span className="about__coord about__coord--br mono">RENDER / LIVE</span>
                <div className="about__crosshair" aria-hidden="true" />
              </div>
            </motion.div>
          </Reveal>
        </div>

        <Stagger className="about__capabilities" stagger={0.1}>
          {(t('about.capabilities', { returnObjects: true }) || []).map((item, index) => (
            <StaggerItem className="capability glass glass--soft glass--interactive" key={item.title}>
              <div className="capability__top">
                <span className="capability__num mono">0{index + 1}</span>
                <Icon name={CAPABILITY_ICONS[index]} size={22} className="capability__icon" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="capability__bar" aria-hidden="true" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
