import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './ui/Reveal'
import SplitTitle from './ui/SplitTitle'
import Icon from './ui/Icons'
import { useSmoothScroll } from './ui/scrollContext'
import { PROJECTS, FILTERS } from '../data/projects'
import './Projects.css'

const EASE = [0.22, 1, 0.36, 1]
const LABELS = { all: 'all', ecommerce: 'ecommerce', education: 'education', fashion: 'fashion', food: 'food', other: 'other' }

function ProjectMedia({ project, position, onOpen, label, viewLabel, detailsLabel }) {
  // Observe an unclipped wrapper — a fully clipped target is invisible to
  // IntersectionObserver, so the reveal would never start.
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.2, once: true })
  const reduce = useReducedMotion()

  return (
    <div ref={ref} className="work-card__media-wrap">
      <motion.div
        className="work-card__mask"
        initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
        animate={inView ? { clipPath: 'inset(0 0 0% 0)' } : undefined}
        transition={{ duration: 1.05, delay: (position % 3) * 0.08, ease: EASE }}
      >
        <button type="button" className="work-card__media glass glass--medium glass--interactive" onClick={onOpen} aria-label={`${detailsLabel}: ${label}`}>
          <img
            src={project.image}
            alt={`${label} — ${viewLabel}`}
            loading={position < 2 ? 'eager' : 'lazy'}
            width="1440"
            height="900"
          />
          <span className="work-card__ghost mono" aria-hidden="true">0{project.index + 1}</span>
          <span className="work-card__media-overlay" aria-hidden="true">
            <span className="work-card__media-action">
              {detailsLabel} <Icon name="arrow-up-right" size={16} />
            </span>
          </span>
          <span className="work-card__index mono">0{project.index + 1} / 07</span>
        </button>
      </motion.div>
    </div>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const closeRef = useRef(null)
  const { stop, start } = useSmoothScroll()

  const items = t('work.items', { returnObjects: true }) || []
  const visible = PROJECTS
    .map((project, index) => ({ ...project, info: items[index], index }))
    .filter((project) => filter === 'all' || project.filters.includes(filter))
  const selected = selectedId ? PROJECTS.find((project) => project.id === selectedId) : null
  const selectedInfo = selected ? items[PROJECTS.indexOf(selected)] : null

  useEffect(() => {
    if (!selectedId) return undefined
    const previous = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    stop()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      start()
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [selectedId, stop, start])

  return (
    <section id="projects" className="section projects">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="projects__head">
          <div>
            <Reveal><span className="eyebrow">{t('work.eyebrow')}</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title">{t('work.title1')} <span className="accent">{t('work.title2')}</span></h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="lead">{t('work.description')}</p>
          </Reveal>
        </div>

        <Reveal className="work-filters" y={16} role="group" aria-label={t('work.filterLabel')}>
          {FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              className={`work-filter glass glass--soft glass--pill glass--interactive ${filter === key ? 'is-active' : ''}`}
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
            >
              {filter === key && !reduce && (
                <motion.span layoutId="work-filter-active" className="work-filter__active" transition={{ duration: 0.4, ease: EASE }} />
              )}
              <span className="work-filter__label">{t(`work.filters.${LABELS[key]}`)}</span>
            </button>
          ))}
        </Reveal>

        <motion.div className="work-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((project, position) => (
              <motion.article
                layout
                key={project.id}
                className={`work-card work-card--${project.size}`}
                initial={reduce ? false : { opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, delay: reduce ? 0 : position * 0.045, ease: EASE }}
              >
                <ProjectMedia
                  project={project}
                  position={position}
                  onOpen={() => setSelectedId(project.id)}
                  label={project.info.name}
                  viewLabel={t('work.view')}
                  detailsLabel={t('work.details')}
                />
                <div className="work-card__body">
                  <span className="work-card__category mono">{project.info.category}</span>
                  <h3 className="work-card__title"><SplitTitle text={project.info.name} delay={0.08} /></h3>
                  <p className="work-card__description">{project.info.description}</p>
                  <div className="work-card__tags">
                    {project.info.features.slice(0, 3).map((feature) => (
                      <span className="tag" key={feature}>{feature}</span>
                    ))}
                  </div>
                  <a
                    className="btn btn--ghost btn--small work-card__live"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t('work.view')}</span>
                    <Icon name="external" size={15} className="btn__arrow" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && selectedInfo && (
          <motion.div
            className="project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              className="project-modal__panel glass glass--strong glass--lg"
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
                className="project-modal__close glass glass--soft glass--pill glass--interactive"
                aria-label={t('common.close')}
                onClick={() => setSelectedId(null)}
              >
                <Icon name="close" size={20} />
              </button>
              <div className="project-modal__art">
                <motion.div
                  className="project-modal__art-inner"
                  initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)', scale: 1.08 }}
                  animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
                >
                  <img src={selected.image} alt={`${selectedInfo.name} — ${t('work.view')}`} />
                </motion.div>
              </div>
              <div className="project-modal__content">
                <span className="eyebrow">{selectedInfo.category}</span>
                <h3 id="project-modal-title">{selectedInfo.name}</h3>
                <p>{selectedInfo.description}</p>
                <h4 className="project-modal__features-title">{t('work.features')}</h4>
                <ul className="project-modal__features">
                  {selectedInfo.features.map((feature) => (
                    <li key={feature}><Icon name="check" size={15} /> {feature}</li>
                  ))}
                </ul>
                <a className="btn btn--primary btn--small" href={selected.url} target="_blank" rel="noopener noreferrer">
                  <span>{t('work.visit')}</span>
                  <Icon name="external" size={15} className="btn__arrow" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
