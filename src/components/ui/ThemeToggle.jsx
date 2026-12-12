import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../theme/ThemeContext'
import Icon from './Icons'
import './ThemeToggle.css'

const MODES = [
  { key: 'light', icon: 'sun', label: 'light' },
  { key: 'dark', icon: 'moon', label: 'dark' },
]

export default function ThemeToggle({ className = '' }) {
  const { t } = useTranslation()
  const { theme, setTheme } = useTheme()
  const reduce = useReducedMotion()
  const layoutId = `theme-active-${useId()}`

  return (
    <div className={`theme-toggle glass-segment ${className}`} role="group" aria-label={t('theme.label')}>
      {MODES.map((mode) => (
        <button
          key={mode.key}
          type="button"
          className={`theme-toggle__option ${theme === mode.key ? 'is-active' : ''}`}
          onClick={() => setTheme(mode.key)}
          aria-pressed={theme === mode.key}
          aria-label={t(`theme.${mode.label}`)}
          title={t(`theme.${mode.label}`)}
        >
          {theme === mode.key && !reduce && (
            <motion.span
              className="theme-toggle__active"
              layoutId={layoutId}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}
          <Icon name={mode.icon} size={15} className="theme-toggle__icon" />
        </button>
      ))}
    </div>
  )
}
