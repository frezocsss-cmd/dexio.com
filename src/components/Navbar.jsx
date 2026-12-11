import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Logo from './ui/Logo'
import MagneticButton from './ui/MagneticButton'
import Icon from './ui/Icons'
import { useActiveSection } from '../hooks/useActiveSection'
import { useSmoothScroll } from './ui/scrollContext'
import { NAV_LINKS, NAV_IDS } from '../data/navigation'
import './Navbar.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Navbar() {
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
          className={`nav-shell ${scrolled ? 'is-scrolled' : ''}`}
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <a href="#home" className="navbar__logo" aria-label="DEXIO — home" onClick={(e) => goTo(e, 'home')}>
            <Logo markSize={28} />
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${active === link.id ? 'is-active' : ''}`}
                aria-current={active === link.id ? 'page' : undefined}
                onClick={(e) => goTo(e, link.id)}
              >
                {link.label}
                {active === link.id && (
                  <motion.span layoutId="nav-active-indicator" className="nav-link__indicator" transition={{ duration: 0.4, ease: EASE }} />
                )}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <MagneticButton strength={0.2}>
              <a href="#contact" className="btn btn--primary btn--small navbar__cta" onClick={(e) => goTo(e, 'contact')}>
                <span>Let&apos;s Talk</span>
                <Icon name="arrow-up-right" size={14} className="btn__arrow" />
              </a>
            </MagneticButton>
            <button
              ref={toggleRef}
              type="button"
              className={`nav-toggle ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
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
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="mobile-menu__glow" aria-hidden="true" />
            <nav aria-label="Mobile navigation" className="mobile-menu__nav">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.id}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={`#${link.id}`}
                  className="mobile-menu__link"
                  onClick={(e) => goTo(e, link.id)}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + index * 0.055, duration: 0.5, ease: EASE }}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  <span>{link.label}</span>
                  <Icon name="arrow-up-right" size={22} />
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu__footer">
              <span className="eyebrow eyebrow--muted">CREATE. IMPROVE. REPEAT.</span>
              <a href="mailto:hello@dexio.studio">hello@dexio.studio</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
