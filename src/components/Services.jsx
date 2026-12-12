import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './ui/Reveal'
import Icon from './ui/Icons'
import './Services.css'

const SERVICE_ICONS = ['mobile', 'desktop', 'spark', 'web', 'pen', 'code']

export default function Services() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const services = t('services.items', { returnObjects: true }) || []

  return (
    <section id="services" className="section services">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="services__layout">
          <aside className="services__aside glass glass--medium glass--lg">
            <Reveal><span className="eyebrow">{t('services.eyebrow')}</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title services__title">
                {t('services.title1')} <span className="accent">{t('services.title2')}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="lead">{t('services.description')}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="services__meta">
                <span>{t('services.count')}</span>
                <span className="services__meta-line" />
                <span>{t('services.team')}</span>
              </div>
            </Reveal>
            <div className="services__aside-art" aria-hidden="true">
              <span className="services__aside-num mono">06</span>
              <span className="services__aside-ring" />
            </div>
          </aside>

          <div className="services__list glass glass--strong glass--lg" onMouseLeave={() => setActive(0)}>
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.04} y={24}>
                <button
                  type="button"
                  className={`service-row ${active === index ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                >
                  <span className="service-row__num mono">0{index + 1}</span>
                  <span className="service-row__icon glass glass--soft glass--pill"><Icon name={SERVICE_ICONS[index]} size={24} /></span>
                  <span className="service-row__text">
                    <span className="service-row__title">{service.title}</span>
                    <span className="service-row__desc">{service.text}</span>
                  </span>
                  <span className="service-row__foot">
                    <span>{t('services.capability')}</span>
                    <Icon name="arrow-up-right" size={16} />
                  </span>
                  <span className="service-row__line" aria-hidden="true" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
