import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from '@/i18n/en'

// Languages offered in the switcher, with their own names for the menu.
export const LANGUAGES = [
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'ar', name: 'العربية', short: 'ع', dir: 'rtl' },
  { code: 'zh', name: '中文', short: '中' },
  { code: 'fr', name: 'Français', short: 'FR' },
  { code: 'es', name: 'Español', short: 'ES' },
  { code: 'ru', name: 'Русский', short: 'RU' },
]

// Other languages load on demand so English visitors never download them.
const loaders = {
  ar: () => import('@/i18n/ar'),
  zh: () => import('@/i18n/zh'),
  fr: () => import('@/i18n/fr'),
  es: () => import('@/i18n/es'),
  ru: () => import('@/i18n/ru'),
}

const KEY = 'lojayn-lang'
const codes = LANGUAGES.map((l) => l.code)

function initialLang() {
  try {
    const saved = localStorage.getItem(KEY)
    if (codes.includes(saved)) return saved
  } catch {
    /* storage unavailable */
  }
  // First visit: follow the browser if we speak its language.
  const nav = (navigator.languages || [navigator.language || 'en']).map((l) => l.slice(0, 2).toLowerCase())
  return nav.find((l) => codes.includes(l)) || 'en'
}

const get = (dict, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), dict)

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const [dicts, setDicts] = useState({ en })

  useEffect(() => {
    if (dicts[lang] || !loaders[lang]) return
    let live = true
    loaders[lang]().then((m) => live && setDicts((d) => ({ ...d, [lang]: m.default })))
    return () => {
      live = false
    }
  }, [lang, dicts])

  const meta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]
  const dir = meta.dir || 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang
    document.documentElement.dir = dir
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang, dir])

  const setLang = useCallback((code) => codes.includes(code) && setLangState(code), [])

  // t('a.b', { n: 3 }) looks the key up in the active language, falls back
  // to English, and fills {placeholders}. Arrays and objects come back as is.
  const t = useCallback(
    (path, vars) => {
      let v = get(dicts[lang], path)
      if (v == null) v = get(en, path)
      if (v == null) return path
      if (typeof v === 'string' && vars) v = v.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m))
      return v
    },
    [dicts, lang],
  )

  const region = useMemo(() => {
    try {
      return new Intl.DisplayNames([lang], { type: 'region' })
    } catch {
      return null
    }
  }, [lang])

  // Country names in the visitor's language, from the browser itself.
  const country = useCallback(
    (code, fallback) => {
      try {
        return region?.of(code) || fallback || code
      } catch {
        return fallback || code
      }
    },
    [region],
  )

  const value = useMemo(() => ({ lang, dir, setLang, t, country, ready: !!dicts[lang] }), [lang, dir, setLang, t, country, dicts])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export const useI18n = () => useContext(I18nContext)
export const useT = () => useContext(I18nContext).t
