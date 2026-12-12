import { useTranslation } from 'react-i18next'
import { Reveal, Stagger, StaggerItem } from './ui/Reveal'
import Logo, { DexioMark } from './ui/Logo'
import './Brand.css'

const COLORS = [
  { key: 'signal', hex: '#39FF14' },
  { key: 'base', hex: '#080B08' },
  { key: 'deep', hex: '#050505' },
  { key: 'graphite', hex: '#A0A0A0' },
  { key: 'pure', hex: '#FFFFFF' },
]

const WEIGHTS = [
  { weight: 300, key: 'light' },
  { weight: 400, key: 'regular' },
  { weight: 600, key: 'semibold' },
  { weight: 800, key: 'extrabold' },
]

export default function Brand() {
  const { t } = useTranslation()

  return (
    <section id="brand" className="section brand">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="brand__head">
          <Reveal>
            <span className="eyebrow">{t('brand.eyebrow')}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title">{t('brand.title1')} <span className="accent">{t('brand.title2')}</span></h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="lead">{t('brand.description')}</p>
          </Reveal>
        </div>

        <Stagger className="brand__grid" stagger={0.1}>
          <StaggerItem className="brand-card brand-card--primary glass glass--strong glass--lg glass--interactive">
            <span className="brand-card__index mono">A / 01</span>
            <div className="brand-card__center brand-card__center--main">
              <div className="brand__primary-glow" aria-hidden="true" />
              <Logo tone="accent" markSize={72} className="brand__primary-logo" />
              <span className="brand__wordmark-sub">{t('brand.creativeTech')}</span>
            </div>
            <div className="brand-card__foot">
              <span>{t('brand.primary')}</span>
              <span className="mono">{t('brand.lockup')}</span>
            </div>
          </StaggerItem>

          <StaggerItem className="brand-card brand-card--icon glass glass--interactive">
            <span className="brand-card__index mono">A / 02</span>
            <div className="brand-card__center">
              <DexioMark size={112} tone="accent" />
            </div>
            <div className="brand-card__foot">
              <span>{t('brand.symbol')}</span>
              <span className="mono">{t('brand.icon')}</span>
            </div>
          </StaggerItem>

          <StaggerItem className="brand-card brand-card--mono glass glass--interactive">
            <span className="brand-card__index mono">A / 03</span>
            <div className="brand-card__center">
              <Logo tone="mono" markSize={44} />
            </div>
            <div className="brand-card__foot">
              <span>{t('brand.mono')}</span>
              <span className="mono">{t('brand.flat')}</span>
            </div>
          </StaggerItem>

          <StaggerItem className="brand-card brand-card--palette glass glass--interactive">
            <span className="brand-card__index mono">B / 01</span>
            <div className="brand__palette-head">
              <h3>{t('brand.colour')}</h3>
              <span>{t('brand.colourNote')}</span>
            </div>
            <div className="brand__swatches">
              {COLORS.map((color) => (
                <div className="swatch" key={color.hex}>
                  <div
                    className="swatch__color"
                    style={{ background: color.hex }}
                    aria-label={`${t(`brand.colours.${color.key}`)} ${color.hex}`}
                  />
                  <span className="swatch__name">{t(`brand.colours.${color.key}`)}</span>
                  <span className="swatch__hex mono">{color.hex}</span>
                </div>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem className="brand-card brand-card--type glass glass--interactive">
            <span className="brand-card__index mono">B / 02</span>
            <div className="brand__type-head">
              <h3>{t('brand.typography')}</h3>
              <span>Sora</span>
            </div>
            <div className="brand__type-glyph" aria-hidden="true">Aa</div>
            <div className="brand__weights">
              {WEIGHTS.map((item) => (
                <span key={item.weight} className="glass glass--soft glass--pill" style={{ fontWeight: item.weight }}>
                  {item.weight} <em>{t(`brand.weights.${item.key}`)}</em>
                </span>
              ))}
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
