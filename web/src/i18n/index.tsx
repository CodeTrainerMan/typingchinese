'use client'

import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import type { Locale } from '@/lib/types'
import { useSettingStore } from '@/lib/store/setting'
import { recommendLocale } from '@/lib/geo'
import { unlockSpeech } from '@/lib/tts'
import { en, type Messages } from './messages/en'
import { zhCN } from './messages/zh-CN'
import { zhTW } from './messages/zh-TW'
import { es } from './messages/es'
import { pt } from './messages/pt'
import { fr } from './messages/fr'
import { de } from './messages/de'
import { ru } from './messages/ru'
import { uk } from './messages/uk'
import { id as idMsgs } from './messages/id'
import { vi } from './messages/vi'
import { ja } from './messages/ja'
import { ko } from './messages/ko'
import { th } from './messages/th'
import { ar } from './messages/ar'

/**
 * 已支持的语言；加语言 = 加语言包 + 在这里登记一行。
 * label 用语言自己的名字，用户不懂当前界面语言时也能认出。
 */
export const LOCALES: { code: Locale; label: string; htmlLang: string }[] = [
  { code: 'en', label: 'English', htmlLang: 'en' },
  { code: 'zh-CN', label: '简体中文', htmlLang: 'zh-CN' },
  { code: 'zh-TW', label: '繁體中文', htmlLang: 'zh-TW' },
  { code: 'es', label: 'Español', htmlLang: 'es' },
  { code: 'pt', label: 'Português', htmlLang: 'pt' },
  { code: 'fr', label: 'Français', htmlLang: 'fr' },
  { code: 'de', label: 'Deutsch', htmlLang: 'de' },
  { code: 'ru', label: 'Русский', htmlLang: 'ru' },
  { code: 'uk', label: 'Українська', htmlLang: 'uk' },
  { code: 'id', label: 'Bahasa Indonesia', htmlLang: 'id' },
  { code: 'vi', label: 'Tiếng Việt', htmlLang: 'vi' },
  { code: 'ja', label: '日本語', htmlLang: 'ja' },
  { code: 'ko', label: '한국어', htmlLang: 'ko' },
  { code: 'th', label: 'ไทย', htmlLang: 'th' },
  { code: 'ar', label: 'العربية', htmlLang: 'ar' },
]

const PACKS: Record<Locale, Messages> = {
  en,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  es,
  pt,
  fr,
  de,
  ru,
  uk,
  id: idMsgs,
  vi,
  ja,
  ko,
  th,
  ar,
}

/** 由语言包结构推导出「a.b.c」形式的 key 联合类型，写错 key 直接编译报错 */
type Join<K extends string, P extends string> = `${K}.${P}`
type Leaves<T> = {
  [K in keyof T & string]-?: T[K] extends string ? K : Join<K, Leaves<T[K]>>
}[keyof T & string]

export type MessageKey = Leaves<Messages>
export type TFn = (key: MessageKey, params?: Record<string, string | number>) => string

interface I18nValue {
  locale: Locale
  t: TFn
  setLocale: (locale: Locale) => void
}

const I18nContext = createContext<I18nValue>({
  locale: 'en',
  t: key => key,
  setLocale: () => {},
})

function lookup(pack: Messages, key: string): string | undefined {
  const value = key.split('.').reduce<unknown>(
    (acc, part) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[part] : undefined),
    pack
  )
  return typeof value === 'string' ? value : undefined
}

function interpolate(text: string, params?: Record<string, string | number>): string {
  if (!params) return text
  return text.replace(/\{(\w+)\}/g, (_m, name: string) => (name in params ? String(params[name]) : `{${name}}`))
}

function htmlLangOf(locale: Locale): string {
  return LOCALES.find(l => l.code === locale)?.htmlLang ?? 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSettingStore(s => s.lang)
  const patch = useSettingStore(s => s.patch)

  // 首次进入且未手动选过语言时，按访客地区推荐界面语言；只跑一次
  useEffect(() => {
    if (!useSettingStore.getState().langAuto) return
    let cancelled = false
    recommendLocale().then(rec => {
      if (cancelled) return
      const st = useSettingStore.getState()
      if (!st.langAuto) return
      if (rec && rec !== st.lang) st.patch({ lang: rec, langAuto: false })
      else st.patch({ langAuto: false })
    })
    return () => {
      cancelled = true
    }
  }, [])

  // 移动端语音引擎要在首次用户手势里解锁，否则进入练习后的自动发音会被静默拦截
  useEffect(() => {
    const unlock = () => unlockSpeech()
    window.addEventListener('pointerdown', unlock, { once: true })
    window.addEventListener('keydown', unlock, { once: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  // html lang 跟随界面语言（TTS 的发音语言是显式指定的 zh-CN，不受影响）
  useEffect(() => {
    document.documentElement.lang = htmlLangOf(locale)
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    // 只翻译应用默认标题，保留路由自己的标题。
    if (Object.values(PACKS).some(pack => pack.app.title === document.title)) {
      document.title = (PACKS[locale] ?? en).app.title
    }
  }, [locale])

  const value = useMemo<I18nValue>(() => {
    const pack = PACKS[locale] ?? en
    return {
      locale,
      t: ((key: MessageKey, params?: Record<string, string | number>) => {
        const text = lookup(pack, key) ?? lookup(en, key) ?? key
        return interpolate(text, params)
      }) as TFn,
      setLocale: next => patch({ lang: next, langAuto: false }),
    }
  }, [locale, patch])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function I18nOverride({ locale, children }: { locale: Locale; children: ReactNode }) {
  const patch = useSettingStore(s => s.patch)

  useEffect(() => {
    const st = useSettingStore.getState()
    if (st.lang !== locale || st.langAuto) {
      patch({ lang: locale, langAuto: false })
    }
  }, [locale, patch])

  const value = useMemo<I18nValue>(() => {
    const pack = PACKS[locale] ?? en
    return {
      locale,
      t: ((key: MessageKey, params?: Record<string, string | number>) => {
        const text = lookup(pack, key) ?? lookup(en, key) ?? key
        return interpolate(text, params)
      }) as TFn,
      setLocale: next => patch({ lang: next, langAuto: false }),
    }
  }, [locale, patch])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  return useContext(I18nContext)
}
