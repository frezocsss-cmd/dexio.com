import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Reveal, TextReveal } from './ui/Reveal'
import MagneticButton from './ui/MagneticButton'
import Particles from './ui/Particles'
import Icon from './ui/Icons'
import { DexioMark } from './ui/Logo'
import { useSmoothScroll } from './ui/scrollContext'
import { hasWebGL } from '../utils/webgl'
import './Hero.css'

const HeroScene = lazy(() => import('./HeroScene'))
const EASE = [0.22, 1, 0.36, 1]

export default function Hero() {
  const { t, i18n } = useTranslation()
  const visualRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const inView = useInView(visualRef, { amount: 0.1 })
  const reduce = useReducedMotion()
  const { scrollTo } = useSmoothScroll()
  const [webgl] = useState(hasWebGL)
  const [sceneReady, setSceneReady] = useState(false)

  const handlePointerMove = useCallback((event) => {
    if (!visualRef.current || reduce) return
    const rect = visualRef.current.getBoundingClientRect()
    mouseRef.current = {
      x: Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))),
      y: Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))),
    }
  }, [reduce])

  const handlePointerLeave = useCallback(() => {
    mouseRef.current = { x: 0, y: 0 }
  }, [])

  const go = (event, id) => {
    event.preventDefault()
    scrollTo(`#${id}`)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <section id="home" className="hero" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <Particles className="hero__particles" count={62} />

      <div className="container hero__container">
        <div className="hero__content">
          <Reveal className="hero__eyebrow-row" y={16}>
            <span className="eyebrow">{t('hero.eyebrow')}</span>
            <span className="hero__tagline"><span className="glow-dot" />{t('hero.slogan')}</span>
          </Reveal>

          <h1 className={`hero__title hero__title--${i18n.language.split('-')[0]}`}>
            <span className="hero__line">
              <TextReveal delay={0.1}>{t('hero.line1')}</TextReveal>
            </span>
            <span className="hero__line">
              <TextReveal delay={0.22}>{t('hero.line2')}</TextReveal>
            </span>
            <span className="hero__line">
              <span className="hero__outline"><TextReveal delay={0.32}>{t('hero.line3')}</TextReveal></span>
            </span>
          </h1>

          <Reveal delay={0.5} y={22}>
            <p className="lead hero__lead">{t('hero.description')}</p>
          </Reveal>

          <Reveal delay={0.62} y={22}>
            <div className="hero__actions">
              <MagneticButton>
                <a href="#projects" className="btn btn--primary" onClick={(e) => go(e, 'projects')}>
                  <span>{t('hero.ctaWork')}</span>
                  <Icon name="arrow-up-right" size={16} className="btn__arrow" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="#contact" className="btn btn--ghost" onClick={(e) => go(e, 'contact')}>
                  <span>{t('hero.ctaProject')}</span>
                  <Icon name="arrow-right" size={16} className="btn__arrow" />
                </a>
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.78} y={16}>
            <div className="hero__note">
              <span className="hero__note-line" />
              <span>{t('hero.note1')}</span>
              <span className="hero__note-sep">/</span>
              <span>{t('hero.note2')}</span>
            </div>
          </Reveal>
        </div>

        <div className={`hero__visual ${sceneReady ? 'has-webgl' : ''}`} ref={visualRef}>
          <div className="hero-visual__halo" aria-hidden="true" />
          <div className="hero-visual__fallback" aria-hidden="true">
            <div className="fallback-ring fallback-ring--one" />
            <div className="fallback-ring fallback-ring--two" />
            <DexioMark size={340} className="fallback-mark" />
          </div>
          {webgl && (
            <Suspense fallback={null}>
              <HeroScene mouseRef={mouseRef} active={inView} reduce={Boolean(reduce)} onReady={() => setSceneReady(true)} />
            </Suspense>
          )}

          <motion.div
            className="hero-visual__label hero-visual__label--top"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
            aria-hidden="true"
          >
            <span>{t('hero.fig')}</span>
            <span>{t('hero.core')}</span>
          </motion.div>
          <motion.div
            className="hero-visual__label hero-visual__label--bottom"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.25, duration: 0.8, ease: EASE }}
            aria-hidden="true"
          >
            <span>{t('hero.structure')}</span>
            <span>∞</span>
          </motion.div>
          <div className="hero-visual__cross hero-visual__cross--tl" aria-hidden="true" />
          <div className="hero-visual__cross hero-visual__cross--br" aria-hidden="true" />
        </div>
      </div>

      <div className="hero__bottom" aria-hidden="true">
        <span>{t('hero.scroll')}</span>
        <span className="hero__bottom-line" />
        <span className="mono">01 — 09</span>
      </div>
    </section>
  )
}
