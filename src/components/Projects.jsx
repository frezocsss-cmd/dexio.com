import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal, Stagger, StaggerItem } from './ui/Reveal'
import Icon from './ui/Icons'
import ProjectArt from './ProjectArt'
import { useSmoothScroll } from './ui/scrollContext'
import './Projects.css'

const PROJECTS = [
  {
    title: 'NEXUS',
    category: 'Mobile product / concept',
    description: 'A conceptual finance app focused on clarity, speed and a feeling of complete control.',
    tags: ['Product design', 'React Native', 'Motion'],
    variant: 'nexus',
  },
  {
    title: 'ORBIT',
    category: 'Desktop software / concept',
    description: 'An analytics workspace concept that turns dense data into an interface you can read at a glance.',
    tags: ['Desktop', 'Data visualisation', 'TypeScript'],
    variant: 'orbit',
  },
  {
    title: 'ATLAS',
    category: 'Web experience / concept',
    description: 'An exploratory web platform concept built around connected systems and spatial navigation.',
    tags: ['WebGL', 'Frontend', 'Design system'],
    variant: 'atlas',
  },
  {
    title: 'PULSE',
    category: 'Digital solutions / concept',
    description: 'A visual identity and digital system study exploring rhythm, signal and responsive motion.',
    tags: ['Brand system', 'UI/UX', 'Prototype'],
    variant: 'pulse',
  },
]

const EASE = [0.22, 1, 0.36, 1]

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const closeRef = useRef(null)
  const { scrollTo, stop, start } = useSmoothScroll()

  useEffect(() => {
    if (!selected) return undefined
    const previous = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    stop()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      start()
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [selected, stop, start])

  const goToContact = useCallback((event) => {
    event.preventDefault()
    setSelected(null)
    scrollTo('#contact')
    window.history.replaceState(null, '', '#contact')
  }, [scrollTo])

  return (
    <section id="projects" className="section projects">
      <div className="section-line" aria-hidden="true" />
      <div className="container">
        <div className="projects__head">
          <div>
            <Reveal><span className="eyebrow">04 / Featured concepts</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title">SELECTED <span className="accent">WORK.</span></h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="lead">A look at the kind of thinking we bring to every build. These are illustrative concept studies — not client projects.</p>
          </Reveal>
        </div>

        <Stagger className="projects__grid" stagger={0.1}>
          {PROJECTS.map((project, index) => (
            <StaggerItem
              key={project.title}
              className={`project-card ${index % 2 === 1 ? 'project-card--offset' : ''} ${index === 0 || index === 3 ? 'project-card--wide' : 'project-card--narrow'}`}
            >
              <button
                type="button"
                className="project-card__button"
                onClick={() => setSelected(project)}
                aria-label={`View ${project.title} concept details`}
              >
                <span className="project-card__art">
                  <ProjectArt variant={project.variant} />
                  <span className="project-card__art-overlay">
                    <span className="project-card__view">
                      View Concept <Icon name="arrow-up-right" size={16} />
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
            onClick={() => setSelected(null)}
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
                aria-label="Close project details"
                onClick={() => setSelected(null)}
              >
                <Icon name="close" size={20} />
              </button>
              <div className="project-modal__art"><ProjectArt variant={selected.variant} /></div>
              <div className="project-modal__content">
                <span className="eyebrow">{selected.category}</span>
                <h3 id="project-modal-title">{selected.title}</h3>
                <p>{selected.description}</p>
                <div className="project-modal__tags">
                  {selected.tags.map((tag) => <span className="tag tag--green" key={tag}>{tag}</span>)}
                </div>
                <p className="project-modal__disclaimer">
                  Illustrative concept study created for this portfolio showcase. It is not completed client work.
                </p>
                <a href="#contact" className="btn btn--primary btn--small" onClick={goToContact}>
                  <span>Start a Similar Project</span>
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
