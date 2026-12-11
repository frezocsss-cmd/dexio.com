import { useState } from 'react'
import { Reveal } from './ui/Reveal'
import { DexioMark } from './ui/Logo'
import Icon from './ui/Icons'
import './Why.css'

const PRINCIPLES = [
  { title: 'Modern technologies', text: 'Current tools, chosen deliberately and used properly.', icon: 'layers' },
  { title: 'Creative thinking', text: 'Original ideas backed by practical, focused execution.', icon: 'spark' },
  { title: 'Performance', text: 'Fast by design — from first paint to final interaction.', icon: 'chart' },
  { title: 'Quality', text: 'Details that hold up under close inspection.', icon: 'shield' },
  { title: 'User experience', text: 'Intuitive, accessible and genuinely enjoyable to use.', icon: 'target' },
  { title: 'Continuous improvement', text: 'We iterate, measure and make it better again.', icon: 'compass' },
]

export default function Why() {
  const [active, setActive] = useState(0)

  return (
    <section id="why" className="section why">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="why__head">
          <Reveal><span className="eyebrow">06 / Why DEXIO</span></Reveal>
          <Reveal delay={0.08}><h2 className="section-title">THE DIFFERENCE IS <span className="accent">IN THE DETAILS.</span></h2></Reveal>
        </div>

        <div className="why__layout">
          <Reveal className="why__visual" x={-24}>
            <div className="why__orbit">
              <div className="why__ring why__ring--outer" />
              <div className="why__ring why__ring--inner" />
              <div className="why__crosshair" aria-hidden="true" />
              <div className="why__core">
                <DexioMark size={50} />
              </div>
              {PRINCIPLES.map((item, index) => (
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
            {PRINCIPLES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} y={20}>
                <button
                  type="button"
                  className={`why__item ${active === index ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                >
                  <span className="why__item-num mono">0{index + 1}</span>
                  <span className="why__item-icon"><Icon name={item.icon} size={20} /></span>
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
