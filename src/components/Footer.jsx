import { useTranslation } from 'react-i18next'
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
  const { t } = useTranslation()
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
            <p className="footer__slogan">{t('footer.slogan')}</p>
            <p className="footer__note">{t('footer.note')}</p>
            <div className="footer__socials">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="glass glass--soft glass--pill glass--interactive"
                  aria-label={`${social.name} — ${t('footer.socialPlaceholder')}`}
                  title={`${social.name} (${t('footer.socialPlaceholder')})`}
                  onClick={(event) => event.preventDefault()}
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer__nav glass glass--soft glass--lg" aria-label={t('nav.primary')}>
            <h2>{t('footer.navigate')}</h2>
            <ul>
              {NAV_LINKS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(event) => go(event, id)}>{t(`nav.${id}`)}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contact glass glass--soft glass--lg">
            <h2>{t('footer.touch')}</h2>
            <ul>
              <li><a href="mailto:hellodexiosoftware@gmail.com">dexiosoftware@gmail.com</a></li>
              <li><span>{t('contact.location')}</span></li>
              <li><a href="#contact" onClick={(event) => go(event, 'contact')}>{t('footer.start')} <Icon name="arrow-up-right" size={14} /></a></li>
            </ul>
            <p className="footer__placeholder mono">{t('footer.placeholderNote')}</p>
          </div>
        </div>

        <div className="footer__bottom glass glass--flat">
          <div className="footer__bottom-left">
            <span>© {YEAR} DEXIO. {t('footer.copyright')}</span>
            <span className="footer__sep">/</span>
            <span>{t('footer.conceptNote')}</span>
          </div>
          <button type="button" className="footer__to-top" onClick={() => scrollTo(0)}>
            <span>{t('footer.backToTop')}</span>
            <span className="footer__to-top-icon glass glass--soft glass--pill"><Icon name="arrow-down" size={16} /></span>
          </button>
        </div>
      </div>
    </footer>
  )
}
