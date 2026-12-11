import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import Lenis from 'lenis'
import { SmoothScrollContext } from './scrollContext'

// Native scroll-padding-top on <html> handles the sticky-nav clearance.
const OFFSET = 0

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.35,
      autoRaf: true,
      anchors: false,
    })
    lenisRef.current = lenis

    // Delegated anchor handling keeps native hash navigation as a fallback.
    const handleAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return
      const target = document.getElementById(hash.slice(1))
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target, { offset: OFFSET })
      window.history.replaceState(null, '', hash)
    }

    document.addEventListener('click', handleAnchorClick)
    return () => {
      document.removeEventListener('click', handleAnchorClick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduce])

  const scrollTo = useCallback((target, options = {}) => {
    const lenis = lenisRef.current
    if (target === 0 || target === 'top') {
      if (lenis) lenis.scrollTo(0, options)
      else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      return
    }
    if (lenis) {
      lenis.scrollTo(target, { offset: OFFSET, ...options })
      return
    }
    const element = typeof target === 'string' ? document.querySelector(target) : target
    element?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [reduce])

  // The browser resolves fragments before React mounts. Resolve deep links here.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash || hash === '#') return undefined
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!target) return undefined
    const frame = requestAnimationFrame(() => scrollTo(target, { immediate: true }))
    return () => cancelAnimationFrame(frame)
  }, [scrollTo])

  const value = useMemo(
    () => ({
      scrollTo,
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    }),
    [scrollTo],
  )

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>
}
