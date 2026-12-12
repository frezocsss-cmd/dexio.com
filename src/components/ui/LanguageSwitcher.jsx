import { useId } from 'react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import i18n, { LANGUAGES } from '../../i18n'
import './LanguageSwitcher.css'

export default function LanguageSwitcher({ className = '' }) {
  const { t } = useTranslation()
  const current = i18n.language.split('-')[0]
  const layoutId = `lang-active-${useId()}`

  const change = (code) => {
    if (code !== current) i18n.changeLanguage(code)
  }

  return (
    <div className={`lang-switch glass-segment ${className}`} role="group" aria-label={t('nav.language')}>
      {LANGUAGES.map((language) => (
        <button
          key={language.code}
          type="button"
          className={`lang-switch__option ${current === language.code ? 'is-active' : ''}`}
          onClick={() => change(language.code)}
          aria-pressed={current === language.code}
          aria-label={language.name}
          title={language.name}
        >
          {current === language.code && (
            <motion.span
              className="lang-switch__active"
              layoutId={layoutId}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}
          <span className="lang-switch__label">{language.label}</span>
        </button>
      ))}
    </div>
  )
}
