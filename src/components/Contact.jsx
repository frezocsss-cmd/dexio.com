import { useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Reveal } from './ui/Reveal'
import MagneticButton from './ui/MagneticButton'
import Icon from './ui/Icons'
import { DexioMark } from './ui/Logo'
import './Contact.css'

const EMPTY = { name: '', email: '', projectType: '', message: '' }

function validate(values, t) {
  const errors = {}
  if (!values.name.trim()) errors.name = t('contact.errors.name')
  if (!values.email.trim()) errors.email = t('contact.errors.emailEmpty')
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = t('contact.errors.emailInvalid')
  if (!values.projectType) errors.projectType = t('contact.errors.type')
  if (!values.message.trim()) errors.message = t('contact.errors.messageEmpty')
  else if (values.message.trim().length < 12) errors.message = t('contact.errors.messageShort')
  return errors
}

export default function Contact() {
  const { t } = useTranslation()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const types = t('contact.types', { returnObjects: true }) || []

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
    const nextErrors = validate(values, t)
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
            <Reveal><span className="eyebrow">{t('contact.eyebrow')}</span></Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title contact__title">{t('contact.title1')} <span className="accent">{t('contact.title2')}</span></h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="lead">{t('contact.description')}</p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="contact__details">
                <div className="contact__detail">
                  <span className="contact__detail-icon glass glass--soft glass--pill"><Icon name="mail" size={19} /></span>
                  <span>
                    <span className="contact__detail-label">{t('contact.emailLabel')}</span>
                    <a href="mailto:hello@dexio.studio">dexiosoftware@gmail.com</a>
                  </span>
                </div>
                <div className="contact__detail">
                  <span className="contact__detail-icon glass glass--soft glass--pill"><Icon name="pin" size={19} /></span>
                  <span>
                    <span className="contact__detail-label">{t('contact.locationLabel')}</span>
                    <span className="contact__detail-value">{t('contact.location')}</span>
                  </span>
                </div>
                <p className="contact__placeholder-note mono">{t('contact.placeholderNote')}</p>
              </div>
            </Reveal>

            <Reveal delay={0.26} className="contact__mark">
              <DexioMark size={78} tone="mono" />
              <span>{t('contact.slogan')}</span>
            </Reveal>
          </div>

          <Reveal className="contact__form-wrap" delay={0.12} x={28}>
            <form className="contact-form glass glass--strong glass--lg" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__head">
                <span className="mono">{t('contact.formHead')}</span>
                <span className="glow-dot" />
              </div>

              <div className="field-row">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="contact-name">{t('contact.name')}</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={t('contact.namePlaceholder')}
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
                  <label htmlFor="contact-email">{t('contact.email')}</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={t('contact.emailPlaceholder')}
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
                <label htmlFor="contact-projectType">{t('contact.projectType')}</label>
                <div className="field__select-wrap">
                  <select
                    id="contact-projectType"
                    name="projectType"
                    value={values.projectType}
                    onChange={update('projectType')}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? 'error-projectType' : undefined}
                  >
                    <option value="">{t('contact.selectPlaceholder')}</option>
                    {types.map((type, index) => <option key={type} value={String(index)}>{type}</option>)}
                  </select>
                  <Icon name="chevron-down" size={18} className="field__chevron" />
                </div>
                <AnimatePresence>
                  {errors.projectType && <motion.span id="error-projectType" className="field__error" role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{errors.projectType}</motion.span>}
                </AnimatePresence>
              </div>

              <div className={`field ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="contact-message">{t('contact.message')}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder={t('contact.messagePlaceholder')}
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
                    <span>{t('contact.send')}</span>
                    <Icon name="arrow-up-right" size={16} className="btn__arrow" />
                  </button>
                </MagneticButton>
                <span className="contact-form__hint mono">{t('contact.hint')}</span>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    className="contact-form__status glass glass--soft glass--pill"
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <Icon name="check" size={18} />
                    <span>
                      <strong>{t('contact.success.title')}</strong> {t('contact.success.body')} <code>src/components/Contact.jsx</code>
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
