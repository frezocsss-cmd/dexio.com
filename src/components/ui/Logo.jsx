import './ui.css'

/**
 * The DEXIO mark: a chamfered square frame with a crossed-axis core.
 * One axis is solid (structure), the other is neon (motion / innovation).
 */
export function DexioMark({ size = 40, tone = 'accent', className = '' }) {
  const frame = tone === 'inverse' ? '#080B08' : tone === 'mono' || tone === 'outline' ? 'currentColor' : '#FFFFFF'
  const neon = tone === 'mono' || tone === 'outline' ? 'currentColor' : '#39FF14'
  const thin = tone === 'outline' ? 1.6 : 2.6

  return (
    <svg
      className={`dexio-mark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M22 4.5H42L59.5 22V42L42 59.5H22L4.5 42V22L22 4.5Z"
        stroke={frame}
        strokeWidth={thin}
        strokeLinejoin="round"
      />
      <path d="M20.5 20.5L43.5 43.5" stroke={frame} strokeWidth={tone === 'outline' ? 1.6 : 4.4} strokeLinecap="square" />
      <path d="M43.5 20.5L20.5 43.5" stroke={neon} strokeWidth={tone === 'outline' ? 1.6 : 4.4} strokeLinecap="square" />
      {(tone === 'accent' || tone === 'inverse') && (
        <circle cx="32" cy="32" r="2.4" fill={neon} />
      )}
    </svg>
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
