import logoGreen from '../../assets/dexio-logo.svg'
import logoWhite from '../../assets/dexio-logo-white.svg'
import logoDark from '../../assets/dexio-logo-dark.svg'
import './ui.css'

// The official mark is extracted from src/assets/Log.pdf (Figma vector export).
// Its transparent SVG keeps the original proportions and neon colour.
const ASPECT = 415 / 465

export function DexioMark({ size = 40, tone = 'accent', className = '' }) {
  const src = tone === 'mono' || tone === 'outline' ? logoWhite : tone === 'inverse' ? logoDark : logoGreen

  return (
    <img
      className={`dexio-mark ${className}`}
      src={src}
      alt=""
      aria-hidden="true"
      style={{ height: size, width: Math.round(size * ASPECT) }}
    />
  )
}

export default function Logo({ tone = 'accent', markSize = 34, showWord = true, className = '' }) {
  return (
    <span className={`dexio-logo dexio-logo--${tone} ${className}`} aria-label="DEXIO">
      <DexioMark size={markSize} tone={tone} />
      {showWord && <span className="dexio-logo__word">DEXIO</span>}
    </span>
  )
}
