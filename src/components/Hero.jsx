import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Reveal, TextReveal } from './ui/Reveal'
import MagneticButton from './ui/MagneticButton'
import Particles from './ui/Particles'
import OrbitBadge from './ui/OrbitBadge'
import Icon from './ui/Icons'
import { DexioMark } from './ui/Logo'
import { useSmoothScroll } from './ui/scrollContext'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { hasWebGL } from '../utils/webgl'
import './Hero.css'

const HeroScene = lazy(() => import('./HeroScene'))
const EASE = [0.22, 1, 0.36, 1]
const STAT_DEPTH = [16, -20, 24]

function HeroStat({ stat, index, px, py, reduce }) {
  const x = useTransform(px, (value) => value * STAT_DEPTH[index])
  const y = useTransform(py, (value) => value * STAT_DEPTH[index] * 0.7)
  const springX = useSpring(x, { stiffness: 140, damping: 22, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 140, damping: 22, mass: 0.4 })

  return (
    <motion.div
      className={`hero-stat hero-stat--${index + 1} glass glass--strong glass--interactive`}
      style={reduce ? undefined : { x: springX, y: springY }}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.95 + index * 0.12, ease: EASE }}
    >
      <span className="hero-stat__value mono">{stat.value}</span>
      <span className="hero-stat__label">{stat.label}</span>
    </motion.div>
  )
}

export default function Hero() {
  const { t, i18n } = useTranslation()
  const heroRef = useRef(null)
  const visualRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const inView = useInView(visualRef, { amount: 0.1 })
  const reduce = useReducedMotion()
  const fine = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 900px)')
  const parallax = fine && !reduce
  const { scrollTo } = useSmoothScroll()
  const [webgl] = useState(hasWebGL)
  const [sceneReady, setSceneReady] = useState(false)
  const stats = t('hero.stats', { returnObjects: true }) || []

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -64])

  const handlePointerMove = useCallback((event) => {
    if (!visualRef.current || !parallax) return
    const rect = visualRef.current.getBoundingClientRect()
    const x = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)))
    const y = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)))
    mouseRef.current = { x, y }
    px.set(x)
    py.set(y)
  }, [parallax, px, py])

  const handlePointerLeave = useCallback(() => {
    mouseRef.current = { x: 0, y: 0 }
    px.set(0)
    py.set(0)
  }, [px, py])

  const go = (event, id) => {
    event.preventDefault()
    scrollTo(`#${id}`)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <section
      id="home"
      className="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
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

        <motion.div
          className={`hero__visual ${sceneReady ? 'has-webgl' : ''}`}
          ref={visualRef}
          style={parallax ? { y: visualY } : undefined}
        >
          <div className="hero-visual__halo" aria-hidden="true" />
          <div className="hero-visual__fallback" aria-hidden="true">
            <div className="fallback-ring fallback-ring--one" />
            <div className="fallback-ring fallback-ring--two" />
            <DexioMark size={340} className="fallback-mark" />
          </div>
          {webgl && (
            <Suspense fallback={null}>
              <HeroScene
                mouseRef={mouseRef}
                active={inView}
                reduce={Boolean(reduce)}
                lowPower={!fine}
                onReady={() => setSceneReady(true)}
              />
            </Suspense>
          )}

          <motion.div
            className="hero-visual__label hero-visual__label--top glass glass--soft glass--pill"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
            aria-hidden="true"
          >
            <span>{t('hero.fig')}</span>
            <span>{t('hero.core')}</span>
          </motion.div>
          <motion.div
            className="hero-visual__label hero-visual__label--bottom glass glass--soft glass--pill"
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

          <div className="hero__orbit" aria-hidden="true"><OrbitBadge /></div>
          {stats.map((stat, index) => (
            <HeroStat key={stat.label} stat={stat} index={index} px={px} py={py} reduce={reduce} />
          ))}
        </motion.div>
      </div>

      <div className="hero__bottom" aria-hidden="true">
        <span>{t('hero.scroll')}</span>
        <span className="hero__bottom-line" />
        <span className="mono">01 — 09</span>
      </div>
      <div className="hero__scroll-cue" aria-hidden="true">
        <span className="hero__scroll-cue-dot" />
      </div>
    </section>
  )
}
