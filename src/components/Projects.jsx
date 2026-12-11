import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Reveal, Stagger, StaggerItem } from './ui/Reveal'
import Icon from './ui/Icons'
import ProjectArt from './ProjectArt'
import { useSmoothScroll } from './ui/scrollContext'
import './Projects.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Projects() {
  const { t } = useTranslation()
  const [selectedIndex, setSelectedIndex] = useState(null)
  const closeRef = useRef(null)
  const { scrollTo, stop, start } = useSmoothScroll()
  const projects = t('projects.items', { returnObjects: true }) || []
  const selected = selectedIndex === null ? null : projects[selectedIndex]

  const artLabels = useMemo(() => ({
    balance: t('projects.art.balance'),
    performance: t('projects.art.performance'),
    atlas: t('projects.art.atlas'),
    pulse: t('projects.art.pulse'),
    slogan: t('nav.slogan'),
  }), [t])

  useEffect(() => {
    if (selectedIndex === null) return undefined
    const previous = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    stop()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      start()
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [selectedIndex, stop, start])

  const goToContact = useCallback((event) => {
    event.preventDefault()
    setSelectedIndex(null)
    scrollTo('#contact')
    window.history.replaceState(null, '', '#contact')
  }, [scrollTo])

  return (
    <section id="projects" className="section projects">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="projects__head">
          <div>
            <Reveal><span className="eyebrow">{t('projects.eyebrow')}</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title">{t('projects.title1')} <span className="accent">{t('projects.title2')}</span></h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="lead">{t('projects.description')}</p>
          </Reveal>
        </div>

        <Stagger className="projects__grid" stagger={0.1}>
          {projects.map((project, index) => (
            <StaggerItem
              key={project.title}
              className={`project-card ${index % 2 === 1 ? 'project-card--offset' : ''} ${index === 0 || index === 3 ? 'project-card--wide' : 'project-card--narrow'}`}
            >
              <button
                type="button"
                className="project-card__button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`${t('projects.view')}: ${project.title}`}
              >
                <span className="project-card__art">
                  <ProjectArt variant={['nexus', 'orbit', 'atlas', 'pulse'][index]} labels={artLabels} />
                  <span className="project-card__art-overlay">
                    <span className="project-card__view">
                      {t('projects.view')} <Icon name="arrow-up-right" size={16} />
                    </span>
                  </span>
                  <span className="project-card__index mono">0{index + 1} / 04</span>
                </span>
                <span className="project-card__info">
                  <span className="project-card__details">
                    <span className="project-card__category mono">{project.category}</span>
                    <span className="project-card__title">{project.title}</span>
                    <span className="project-card__description">{project.description}</span>
                  </span>
                  <span className="project-card__tags">
                    {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </span>
                </span>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="project-modal__panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                className="project-modal__close"
                aria-label={t('common.close')}
                onClick={() => setSelectedIndex(null)}
              >
                <Icon name="close" size={20} />
              </button>
              <div className="project-modal__art">
                <ProjectArt variant={['nexus', 'orbit', 'atlas', 'pulse'][selectedIndex]} labels={artLabels} />
              </div>
              <div className="project-modal__content">
                <span className="eyebrow">{selected.category}</span>
                <h3 id="project-modal-title">{selected.title}</h3>
                <p>{selected.description}</p>
                <div className="project-modal__tags">
                  {selected.tags.map((tag) => <span className="tag tag--green" key={tag}>{tag}</span>)}
                </div>
                <p className="project-modal__disclaimer">{t('projects.disclaimer')}</p>
                <a href="#contact" className="btn btn--primary btn--small" onClick={goToContact}>
                  <span>{t('projects.similar')}</span>
                  <Icon name="arrow-up-right" size={15} className="btn__arrow" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
