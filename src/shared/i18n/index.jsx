import { createContext, useContext, useEffect, useState } from 'react'
import en from './strings/en.js'
import my from './strings/my.js'

export const LANGS = [
  { key: 'en', label: 'English' },
  { key: 'my', label: 'မြန်မာ' },
]

// Add a language by adding a strings file, listing it here and in LANGS.
const STRINGS = { en, my }

const KEY = 'tayoutsa.lang'

function initial() {
  try {
    const saved = localStorage.getItem(KEY)
    if (STRINGS[saved]) return saved
  } catch {
    /* storage unavailable */
  }
  return (navigator.language || '').toLowerCase().startsWith('my') ? 'my' : 'en'
}

// The chosen language, remembered in this browser and set on <html lang>.
export function useLangState() {
  const [lang, setLang] = useState(initial)
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])
  return [lang, setLang]
}

const LangContext = createContext({ lang: 'en', setLang: () => {} })

// Holds the language for the whole app.
export function LangProvider({ children }) {
  const [lang, setLang] = useLangState()
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// t(key, ...args): the text for key in the current language; t.lang is the language.
export function useT() {
  const { lang } = useLang()
  const dict = STRINGS[lang]
  const t = (key, ...args) => {
    const v = dict[key] ?? STRINGS.en[key]
    return typeof v === 'function' ? v(...args) : v
  }
  t.lang = lang
  return t
}
