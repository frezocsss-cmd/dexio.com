import { useTranslation } from 'react-i18next'
import { Reveal, Stagger, StaggerItem } from './ui/Reveal'
import Icon from './ui/Icons'
import './Services.css'

const SERVICE_ICONS = ['mobile', 'desktop', 'spark', 'web', 'pen', 'code']

export default function Services() {
  const { t } = useTranslation()
  const services = t('services.items', { returnObjects: true }) || []

  return (
    <section id="services" className="section services">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="services__head">
          <div>
            <Reveal><span className="eyebrow">{t('services.eyebrow')}</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title">{t('services.title1')} <span className="accent">{t('services.title2')}</span></h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="lead">{t('services.description')}</p>
          </Reveal>
        </div>

        <div className="services__meta">
          <span>{t('services.count')}</span>
          <span className="services__meta-line" />
          <span>{t('services.team')}</span>
        </div>

        <Stagger className="services__grid" stagger={0.08}>
          {services.map((service, index) => (
            <StaggerItem key={service.title} className="service-card">
              <span className="service-card__corner service-card__corner--tl" aria-hidden="true" />
              <span className="service-card__corner service-card__corner--br" aria-hidden="true" />
              <div className="service-card__top">
                <span className="service-card__num mono">0{index + 1}</span>
                <span className="service-card__icon"><Icon name={SERVICE_ICONS[index]} size={26} /></span>
              </div>
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              <div className="service-card__foot">
                <span>{t('services.capability')}</span>
                <Icon name="arrow-up-right" size={17} className="service-card__arrow" />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
