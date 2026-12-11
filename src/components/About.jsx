import { Reveal, Stagger, StaggerItem } from './ui/Reveal'
import MagneticButton from './ui/MagneticButton'
import Icon from './ui/Icons'
import { useSmoothScroll } from './ui/scrollContext'
import { DexioMark } from './ui/Logo'
import './About.css'

const CAPABILITIES = [
  { title: 'Digital Innovation', text: 'Ideas translated into products with purpose.', icon: 'spark' },
  { title: 'Creative Development', text: 'Engineering and craft working as one.', icon: 'pen' },
  { title: 'Modern Technologies', text: 'The right stack for the problem at hand.', icon: 'layers' },
  { title: 'User-focused Experiences', text: 'Every decision starts with the people using it.', icon: 'target' },
]

export default function About() {
  const { scrollTo } = useSmoothScroll()

  const go = (event) => {
    event.preventDefault()
    scrollTo('#process')
    window.history.replaceState(null, '', '#process')
  }

  return (
    <section id="about" className="section about">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="about__split">
          <div className="about__copy">
            <Reveal><span className="eyebrow">02 / About DEXIO</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title about__title">WE TURN IDEAS INTO <span className="accent">REALITY.</span></h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="lead about__lead">
                DEXIO is a technology-driven creative team focused on building digital
                products that make a difference.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="body-copy about__body">
                We work at the intersection of design and engineering — shaping concepts,
                systems and interfaces into software that feels considered, performs
                beautifully and stands the test of time.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <div className="about__actions">
                <MagneticButton>
                  <a href="#process" className="btn btn--ghost" onClick={go}>
                    <span>See How We Work</span>
                    <Icon name="arrow-up-right" size={16} className="btn__arrow" />
                  </a>
                </MagneticButton>
                <span className="about__signature mono">CREATE. IMPROVE. REPEAT.</span>
              </div>
            </Reveal>
          </div>

          <Reveal className="about__visual" delay={0.1} x={30}>
            <div className="about__visual-frame">
              <div className="about__orb about__orb--one" />
              <div className="about__orb about__orb--two" />
              <div className="about__orb about__orb--three" />
              <div className="about__scan" />
              <div className="about__cube">
                <span className="about__face about__face--front" />
                <span className="about__face about__face--back" />
                <span className="about__face about__face--left" />
                <span className="about__face about__face--right" />
                <span className="about__face about__face--top" />
                <span className="about__face about__face--bottom" />
              </div>
              <div className="about__core"><DexioMark size={54} /></div>
              <span className="about__coord about__coord--tl mono">SYS / 0X39</span>
              <span className="about__coord about__coord--br mono">RENDER / LIVE</span>
              <div className="about__crosshair" aria-hidden="true" />
            </div>
          </Reveal>
        </div>

        <Stagger className="about__capabilities" stagger={0.1}>
          {CAPABILITIES.map((item, index) => (
            <StaggerItem className="capability" key={item.title}>
              <div className="capability__top">
                <span className="capability__num mono">0{index + 1}</span>
                <Icon name={item.icon} size={22} className="capability__icon" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="capability__bar" aria-hidden="true" />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
