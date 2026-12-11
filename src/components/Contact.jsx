import { useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Reveal } from './ui/Reveal'
import MagneticButton from './ui/MagneticButton'
import Icon from './ui/Icons'
import { DexioMark } from './ui/Logo'
import './Contact.css'

const PROJECT_TYPES = [
  'Web Development',
  'Mobile App & Game',
  'Desktop Software',
  'UI/UX Design',
  'Digital Solutions',
  'Custom Software Development',
  'Something else',
]

const EMPTY = { name: '', email: '', projectType: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!values.projectType) errors.projectType = 'Please choose a project type.'
  if (!values.message.trim()) errors.message = 'Please tell us about your project.'
  else if (values.message.trim().length < 12) errors.message = 'A little more detail helps — at least 12 characters.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const update = useCallback((field) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    setSubmitted(false)
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${firstField}`)?.focus()
      return
    }

    // INTEGRATION POINT — no backend is connected in this demo.
    // Replace the line below with a real request, e.g.:
    // await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(values),
    // })
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section contact">
      <div className="section-line" aria-hidden="true" />
      <div className="contact__ambient" aria-hidden="true" />
      <div className="container">
        <div className="contact__layout">
          <div className="contact__intro">
            <Reveal><span className="eyebrow">07 / Contact</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title contact__title">LET&apos;S BUILD SOMETHING <span className="accent">GREAT.</span></h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="lead">Tell us what you have in mind. We&apos;ll bring the thinking, the craft and the code.</p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="contact__details">
                <div className="contact__detail">
                  <span className="contact__detail-icon"><Icon name="mail" size={19} /></span>
                  <span>
                    <span className="contact__detail-label">Email</span>
                    <a href="mailto:hello@dexio.studio">hello@dexio.studio</a>
                  </span>
                </div>
                <div className="contact__detail">
                  <span className="contact__detail-icon"><Icon name="pin" size={19} /></span>
                  <span>
                    <span className="contact__detail-label">Location</span>
                    <span className="contact__detail-value">Remote — working worldwide</span>
                  </span>
                </div>
                <p className="contact__placeholder-note mono">Contact details shown are placeholders.</p>
              </div>
            </Reveal>

            <Reveal delay={0.26} className="contact__mark">
              <DexioMark size={92} tone="mono" />
              <span>CREATE. IMPROVE. REPEAT.</span>
            </Reveal>
          </div>

          <Reveal className="contact__form-wrap" delay={0.12} x={28}>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__head">
                <span className="mono">PROJECT INQUIRY / 01</span>
                <span className="glow-dot" />
              </div>

              <div className="field-row">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={update('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  <AnimatePresence>
                    {errors.name && <motion.span id="error-name" className="field__error" role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{errors.name}</motion.span>}
                  </AnimatePresence>
                </div>

                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={update('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  <AnimatePresence>
                    {errors.email && <motion.span id="error-email" className="field__error" role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{errors.email}</motion.span>}
                  </AnimatePresence>
                </div>
              </div>

              <div className={`field ${errors.projectType ? 'has-error' : ''}`}>
                <label htmlFor="contact-projectType">Project type</label>
                <div className="field__select-wrap">
                  <select
                    id="contact-projectType"
                    name="projectType"
                    value={values.projectType}
                    onChange={update('projectType')}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? 'error-projectType' : undefined}
                  >
                    <option value="">Select a discipline</option>
                    {PROJECT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                  </select>
                  <Icon name="chevron-down" size={18} className="field__chevron" />
                </div>
                <AnimatePresence>
                  {errors.projectType && <motion.span id="error-projectType" className="field__error" role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{errors.projectType}</motion.span>}
                </AnimatePresence>
              </div>

              <div className={`field ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about the idea, the challenge or the goal..."
                  value={values.message}
                  onChange={update('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                <AnimatePresence>
                  {errors.message && <motion.span id="error-message" className="field__error" role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{errors.message}</motion.span>}
                </AnimatePresence>
              </div>

              <div className="contact-form__foot">
                <MagneticButton strength={0.18}>
                  <button type="submit" className="btn btn--primary">
                    <span>Send Message</span>
                    <Icon name="arrow-up-right" size={16} className="btn__arrow" />
                  </button>
                </MagneticButton>
                <span className="contact-form__hint mono">No backend connected — frontend demo</span>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    className="contact-form__status"
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <Icon name="check" size={18} />
                    <span>
                      <strong>Form validated.</strong> This is a frontend demo — no message was sent. Connect an endpoint at the marked integration point in <code>src/components/Contact.jsx</code>.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
