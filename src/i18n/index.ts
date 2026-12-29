import cv from "@cv"
import { ui } from "./ui"

export const LANGUAGES = {
  en: { name: "English", cv },
}

export type Lang = keyof typeof LANGUAGES

export const DEFAULT_LANG: Lang = "en"

export const getCV = (lang: Lang) => LANGUAGES[lang].cv

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "")

export const getAssetPath = (path: string) => `${basePath}/${path}`

export const getLangPath = (lang: Lang) =>
  `${basePath}/${lang === DEFAULT_LANG ? "" : `${lang}/`}`

export const useTranslations = (lang: Lang) => {
  return (
    key: keyof (typeof ui)[typeof DEFAULT_LANG],
    params: Record<string, string> = {}
  ) =>
    ui[lang][key].replace(/\{(\w+)\}/g, (match, param) => params[param] ?? match)
}

export const formatMonthYear = (lang: Lang, date: string) =>
  new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(date))
