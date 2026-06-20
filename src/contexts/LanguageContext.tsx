'use client'

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import translations, { type Lang } from '@/lib/translations'

type LanguageContextType = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
  ta: (key: string) => string[]
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')

  const t = useCallback((key: string): string => {
    const val = translations[lang][key]
    if (val === undefined) return key
    if (Array.isArray(val)) return val[0]
    return val
  }, [lang])

  const ta = useCallback((key: string): string[] => {
    const val = translations[lang][key]
    if (!Array.isArray(val)) return [String(val)]
    return val as string[]
  }, [lang])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, ta }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
