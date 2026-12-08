
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en/translation.json'
import am from './locales/am/translation.json'

const savedLanguage = localStorage.getItem('campuspulse-language') || 'en'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      am: { translation: am },
    },
    lng: ['en', 'am'].includes(savedLanguage) ? savedLanguage : 'en',
    fallbackLng: 'en',
    supportedLngs: ['en', 'am'],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  })

document.documentElement.lang = i18n.language
document.documentElement.dir = 'ltr'

i18n.on('languageChanged', (language) => {
  localStorage.setItem('campuspulse-language', language)
  document.documentElement.lang = language
  document.documentElement.dir = 'ltr'
})

export default i18n
