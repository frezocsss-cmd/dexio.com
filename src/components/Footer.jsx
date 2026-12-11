import Logo from './ui/Logo'
import Icon from './ui/Icons'
import { NAV_LINKS } from '../data/navigation'
import { useSmoothScroll } from './ui/scrollContext'
import './Footer.css'

const YEAR = new Date().getFullYear()

const SOCIALS = [
  { name: 'GitHub', icon: 'github' },
  { name: 'X', icon: 'x' },
  { name: 'LinkedIn', icon: 'linkedin' },
  { name: 'Instagram', icon: 'instagram' },
  { name: 'Dribbble', icon: 'dribbble' },
]

export default function Footer() {
  const { scrollTo } = useSmoothScroll()

  const go = (event, id) => {
    event.preventDefault()
    scrollTo(`#${id}`)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="footer__giant" aria-hidden="true">DEXIO</div>
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo markSize={42} />
            <p className="footer__slogan">CREATE. IMPROVE. REPEAT.</p>
            <p className="footer__note">An independent creative technology team building digital products with purpose.</p>
            <div className="footer__socials">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={`${social.name} — placeholder link`}
                  title={`${social.name} (placeholder)`}
                  onClick={(event) => event.preventDefault()}
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <h2>Navigate</h2>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={(event) => go(event, link.id)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contact">
            <h2>Get in touch</h2>
            <ul>
              <li><a href="mailto:hello@dexio.studio">hello@dexio.studio</a></li>
              <li><span>Remote — working worldwide</span></li>
              <li><a href="#contact" onClick={(event) => go(event, 'contact')}>Start a project <Icon name="arrow-up-right" size={14} /></a></li>
            </ul>
            <p className="footer__placeholder mono">Contact details shown are placeholders.</p>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <span>© {YEAR} DEXIO. All rights reserved.</span>
            <span className="footer__sep">/</span>
            <span>Concept showcase — no client work implied.</span>
          </div>
          <button type="button" className="footer__to-top" onClick={() => scrollTo(0)}>
            <span>Back to top</span>
            <span className="footer__to-top-icon"><Icon name="arrow-down" size={16} /></span>
          </button>
        </div>
      </div>
    </footer>
  )
}
