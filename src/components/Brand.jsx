import { Reveal, Stagger, StaggerItem } from './ui/Reveal'
import Logo, { DexioMark } from './ui/Logo'
import './Brand.css'

const COLORS = [
  { name: 'Signal Green', hex: '#39FF14' },
  { name: 'Base', hex: '#080B08' },
  { name: 'Deep', hex: '#050505' },
  { name: 'Graphite', hex: '#A0A0A0' },
  { name: 'Pure', hex: '#FFFFFF' },
]

const WEIGHTS = [
  { weight: 300, label: 'Light' },
  { weight: 400, label: 'Regular' },
  { weight: 600, label: 'Semibold' },
  { weight: 800, label: 'ExtraBold' },
]

export default function Brand() {
  return (
    <section id="brand" className="section brand">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="brand__head">
          <Reveal>
            <span className="eyebrow">01 / Brand identity</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title">A MARK BUILT TO <span className="accent">BE SEEN.</span></h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="lead">Structure and motion in one form. The DEXIO system is minimal, precise and unmistakable at any scale.</p>
          </Reveal>
        </div>

        <Stagger className="brand__grid" stagger={0.1}>
          <StaggerItem className="brand-card brand-card--primary">
            <span className="brand-card__index mono">A / 01</span>
            <div className="brand-card__center brand-card__center--main">
              <div className="brand__primary-glow" aria-hidden="true" />
              <Logo tone="accent" markSize={72} className="brand__primary-logo" />
              <span className="brand__wordmark-sub">CREATIVE TECHNOLOGY</span>
            </div>
            <div className="brand-card__foot">
              <span>Primary wordmark</span>
              <span className="mono">1X / FULL LOCKUP</span>
            </div>
          </StaggerItem>

          <StaggerItem className="brand-card brand-card--icon">
            <span className="brand-card__index mono">A / 02</span>
            <div className="brand-card__center">
              <DexioMark size={112} tone="accent" />
            </div>
            <div className="brand-card__foot">
              <span>Symbol only</span>
              <span className="mono">ICON</span>
            </div>
          </StaggerItem>

          <StaggerItem className="brand-card brand-card--mono">
            <span className="brand-card__index mono">A / 03</span>
            <div className="brand-card__center">
              <Logo tone="mono" markSize={44} />
            </div>
            <div className="brand-card__foot">
              <span>Monochrome</span>
              <span className="mono">1C / FLAT</span>
            </div>
          </StaggerItem>

          <StaggerItem className="brand-card brand-card--palette">
            <span className="brand-card__index mono">B / 01</span>
            <div className="brand__palette-head">
              <h3>Colour system</h3>
              <span>Five tones. One signal.</span>
            </div>
            <div className="brand__swatches">
              {COLORS.map((color) => (
                <div className="swatch" key={color.hex}>
                  <div
                    className="swatch__color"
                    style={{ background: color.hex }}
                    aria-label={`${color.name} ${color.hex}`}
                  />
                  <span className="swatch__name">{color.name}</span>
                  <span className="swatch__hex mono">{color.hex}</span>
                </div>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem className="brand-card brand-card--type">
            <span className="brand-card__index mono">B / 02</span>
            <div className="brand__type-head">
              <h3>Typography</h3>
              <span>Sora</span>
            </div>
            <div className="brand__type-glyph" aria-hidden="true">Aa</div>
            <div className="brand__weights">
              {WEIGHTS.map((item) => (
                <span key={item.weight} style={{ fontWeight: item.weight }}>
                  {item.weight} <em>{item.label}</em>
                </span>
              ))}
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
