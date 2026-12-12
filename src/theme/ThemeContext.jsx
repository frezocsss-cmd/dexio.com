import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export const THEME_KEY = 'dexio-theme'
const ThemeContext = createContext({ theme: 'dark', setTheme: () => {}, toggle: () => {} })

export function useTheme() {
  return useContext(ThemeContext)
}

function readInitialTheme() {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export default function ThemeProvider({ children }) {
  // The pre-paint script in index.html already resolved stored/system preference.
  const [theme, setThemeState] = useState(readInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'light' ? '#ffffff' : '#080B08')
  }, [theme])

  const setTheme = useCallback((value) => {
    if (value !== 'light' && value !== 'dark') return
    setThemeState(value)
    try {
      window.localStorage.setItem(THEME_KEY, value)
    } catch {
      // Storage may be unavailable — the theme still applies for this session.
    }
  }, [])

  const toggle = useCallback(() => {
    setThemeState((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(THEME_KEY, next)
      } catch {
        // Ignore storage errors.
      }
      return next
    })
  }, [])

  const value = useMemo(() => ({ theme, setTheme, toggle }), [theme, setTheme, toggle])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
