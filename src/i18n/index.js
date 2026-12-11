import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import uz from '../locales/uz/translation.json'
import ru from '../locales/ru/translation.json'
import en from '../locales/en/translation.json'

export const DEFAULT_LANGUAGE = 'uz'
export const STORAGE_KEY = 'dexio-language'
export const LANGUAGES = [
  { code: 'uz', label: 'UZ', name: 'Oʻzbekcha' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' },
]

const supported = LANGUAGES.map((language) => language.code)

function readSavedLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && supported.includes(saved)) return saved
  } catch {
    // Storage can be unavailable in private browsing — fall back silently.
  }
  return DEFAULT_LANGUAGE
}

function setMeta(selector, attribute, value) {
  const element = document.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

function applySeo(language) {
  const lng = supported.includes(language) ? language : DEFAULT_LANGUAGE
  document.documentElement.lang = lng
  document.title = i18n.t('meta.title', { lng })
  const description = i18n.t('meta.description', { lng })
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[property="og:title"]', 'content', i18n.t('meta.title', { lng }))
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:locale"]', 'content', lng === 'uz' ? 'uz_UZ' : lng === 'ru' ? 'ru_RU' : 'en_US')
  setMeta('meta[name="twitter:title"]', 'content', i18n.t('meta.title', { lng }))
  setMeta('meta[name="twitter:description"]', 'content', description)
}

i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: readSavedLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: supported,
  interpolation: { escapeValue: false },
  returnNull: false,
})

applySeo(i18n.language)

i18n.on('languageChanged', (language) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Ignore storage errors; the language still changes for this session.
  }
  applySeo(language)
})

export default i18n
