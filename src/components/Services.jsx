import { Reveal, Stagger, StaggerItem } from './ui/Reveal'
import Icon from './ui/Icons'
import './Services.css'

const SERVICES = [
  {
    title: 'Mobile Apps & Games',
    icon: 'mobile',
    text: 'Native-feeling applications and immersive games engineered for performance on every screen.',
  },
  {
    title: 'Desktop Software',
    icon: 'desktop',
    text: 'Powerful, reliable desktop tools built for complex workflows and demanding users.',
  },
  {
    title: 'Digital Solutions',
    icon: 'spark',
    text: 'End-to-end digital systems that simplify operations and unlock new possibilities.',
  },
  {
    title: 'Web Development',
    icon: 'web',
    text: 'Fast, accessible websites and web platforms built to scale with your ambition.',
  },
  {
    title: 'UI/UX Design',
    icon: 'pen',
    text: 'Clear, expressive interfaces shaped by research, systems thinking and craft.',
  },
  {
    title: 'Custom Software Development',
    icon: 'code',
    text: 'Bespoke software designed around the way your business actually works.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="services__head">
          <div>
            <Reveal><span className="eyebrow">03 / Services</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title">WHAT WE <span className="accent">DO BEST.</span></h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="lead">From first sketch to final deploy, we bring design, engineering and strategy together in one focused team.</p>
          </Reveal>
        </div>

        <div className="services__meta">
          <span>06 disciplines</span>
          <span className="services__meta-line" />
          <span>One integrated team</span>
        </div>

        <Stagger className="services__grid" stagger={0.08}>
          {SERVICES.map((service, index) => (
            <StaggerItem key={service.title} className="service-card">
              <span className="service-card__corner service-card__corner--tl" aria-hidden="true" />
              <span className="service-card__corner service-card__corner--br" aria-hidden="true" />
              <div className="service-card__top">
                <span className="service-card__num mono">0{index + 1}</span>
                <span className="service-card__icon"><Icon name={service.icon} size={26} /></span>
              </div>
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              <div className="service-card__foot">
                <span>Capability</span>
                <Icon name="arrow-up-right" size={17} className="service-card__arrow" />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
