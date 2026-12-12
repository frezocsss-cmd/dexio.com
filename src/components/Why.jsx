import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './ui/Reveal'
import { DexioMark } from './ui/Logo'
import Icon from './ui/Icons'
import './Why.css'

const PRINCIPLE_ICONS = ['layers', 'spark', 'chart', 'shield', 'target', 'compass']

export default function Why() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const principles = t('why.items', { returnObjects: true }) || []

  return (
    <section id="why" className="section why">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="why__head">
          <Reveal><span className="eyebrow">{t('why.eyebrow')}</span></Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title">{t('why.title1')} <span className="accent">{t('why.title2')}</span></h2>
          </Reveal>
        </div>

        <div className="why__layout">
          <Reveal className="why__visual" x={-24}>
            <div className="why__orbit glass glass--lg">
              <div className="why__ring why__ring--outer" />
              <div className="why__ring why__ring--inner" />
              <div className="why__crosshair" aria-hidden="true" />
              <div className="why__core glass glass--strong glass--pill">
                <DexioMark size={44} />
              </div>
              {principles.map((item, index) => (
                <div
                  key={item.title}
                  className={`why__node ${active === index ? 'is-active' : ''}`}
                  style={{ '--angle': `${index * 60 - 90}deg` }}
                >
                  <span className="why__node-dot" />
                  <span className="why__node-label mono">0{index + 1}</span>
                </div>
              ))}
              <span className="why__coordinate mono">SYS / DEXIO-06</span>
            </div>
          </Reveal>

          <div className="why__list">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} y={20}>
                <button
                  type="button"
                  className={`why__item glass glass--soft glass--interactive ${active === index ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                >
                  <span className="why__item-num mono">0{index + 1}</span>
                  <span className="why__item-icon glass glass--soft glass--pill"><Icon name={PRINCIPLE_ICONS[index]} size={20} /></span>
                  <span className="why__item-text">
                    <span className="why__item-title">{item.title}</span>
                    <span className="why__item-desc">{item.text}</span>
                  </span>
                  <Icon name="arrow-up-right" size={16} className="why__item-arrow" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
