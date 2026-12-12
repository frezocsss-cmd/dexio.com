import { useTranslation } from 'react-i18next'
import './Marquee.css'

/**
 * Seamless infinite marquee. Two identical groups translate as one track so the
 * loop is continuous. Pure CSS animation — paused on hover and disabled for
 * reduced motion. Text is translated in all three DEXIO languages.
 */
export default function Marquee() {
  const { t } = useTranslation()
  const items = t('marquee.items', { returnObjects: true }) || []

  const group = (
    <div className="marquee__group">
      {items.map((item, index) => (
        <span className="marquee__item" key={`${item}-${index}`}>
          <span className="marquee__word">{item}</span>
          <span className="marquee__star" aria-hidden="true">✳</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className="marquee glass glass--flat" aria-hidden="true">
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  )
}
