import { useTranslation } from 'react-i18next'
import Icon from './Icons'
import './OrbitBadge.css'

/** Rotating circular text ring inspired by agency-style scroll badges. */
export default function OrbitBadge({ className = '' }) {
  const { t } = useTranslation()
  const phrase = t('hero.orbit')

  return (
    <div className={`orbit-badge ${className}`} aria-hidden="true">
      <svg className="orbit-badge__ring" viewBox="0 0 120 120">
        <defs>
          <path id="dexio-orbit-path" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text className="orbit-badge__text">
          <textPath href="#dexio-orbit-path" startOffset="0">
            {`${phrase} ${phrase} ${phrase} `}
          </textPath>
        </text>
      </svg>
      <span className="orbit-badge__core">
        <Icon name="spark" size={20} />
      </span>
    </div>
  )
}
