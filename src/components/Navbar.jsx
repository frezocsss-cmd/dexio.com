import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import Logo from './ui/Logo'
import MagneticButton from './ui/MagneticButton'
import Icon from './ui/Icons'
import LanguageSwitcher from './ui/LanguageSwitcher'
import ThemeToggle from './ui/ThemeToggle'
import { useActiveSection } from '../hooks/useActiveSection'
import { useSmoothScroll } from './ui/scrollContext'
import { NAV_LINKS, NAV_IDS } from '../data/navigation'
import './Navbar.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(NAV_IDS)
  const { scrollTo, stop, start } = useSmoothScroll()
  const toggleRef = useRef(null)
  const firstLinkRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 28)
        frame = 0
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const closeMenu = useCallback(() => {
    setOpen(false)
    start()
    document.body.style.overflow = ''
    toggleRef.current?.focus()
  }, [start])

  useEffect(() => {
    if (!open) return undefined
    stop()
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 120)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      start()
    }
  }, [open, closeMenu, start, stop])

  const goTo = (event, id) => {
    event.preventDefault()
    setOpen(false)
    document.body.style.overflow = ''
    start()
    scrollTo(`#${id}`)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <motion.div
          className={`nav-shell glass glass--strong glass--pill ${scrolled ? 'is-scrolled' : ''}`}
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <a
            href="#home"
            className="navbar__logo"
            aria-label={`DEXIO — ${t('nav.home')}`}
            onClick={(e) => goTo(e, 'home')}
          >
            <Logo markSize={30} />
          </a>

          <nav className="nav-links" aria-label={t('nav.primary')}>
            {NAV_LINKS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link glass glass--soft glass--pill ${active === id ? 'is-active' : ''}`}
                aria-current={active === id ? 'page' : undefined}
                onClick={(e) => goTo(e, id)}
              >
                {t(`nav.${id}`)}
                {active === id && (
                  <motion.span layoutId="nav-active-indicator" className="nav-link__indicator" transition={{ duration: 0.4, ease: EASE }} />
                )}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <ThemeToggle className="navbar__theme" />
            <LanguageSwitcher className="navbar__lang" />
            <MagneticButton strength={0.2}>
              <a href="#contact" className="btn btn--primary btn--small navbar__cta" onClick={(e) => goTo(e, 'contact')}>
                <span>{t('nav.cta')}</span>
                <Icon name="arrow-up-right" size={14} className="btn__arrow" />
              </a>
            </MagneticButton>
            <button
              ref={toggleRef}
              type="button"
              className={`nav-toggle ${open ? 'is-open' : ''}`}
              aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu glass glass--strong"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="mobile-menu__glow" aria-hidden="true" />
            <nav aria-label={t('nav.primary')} className="mobile-menu__nav">
              {NAV_LINKS.map((id, index) => (
                <motion.a
                  key={id}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={`#${id}`}
                  className="mobile-menu__link glass glass--soft glass--pill"
                  onClick={(e) => goTo(e, id)}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + index * 0.055, duration: 0.5, ease: EASE }}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  <span>{t(`nav.${id}`)}</span>
                  <Icon name="arrow-up-right" size={22} />
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu__footer">
              <span className="eyebrow eyebrow--muted">{t('nav.slogan')}</span>
              <a href="mailto:hello@dexio.studio">hello@dexio.studio</a>
              <LanguageSwitcher className="lang-switch--menu" />
              <ThemeToggle className="theme-toggle--menu" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
