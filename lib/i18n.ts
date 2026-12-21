// The site's languages. English lives at the root (shoxruxasadov.uz), the
// others under their code (/uz, /ru): next.config rewrites "/" to "/en".

export const locales = ["en", "uz", "ru"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** The address of a language's page. */
export const localePath = (lang: Locale) => (lang === "en" ? "/" : `/${lang}`);

/** Each language named in itself, for the language menu. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  uz: "O‘zbekcha",
  ru: "Русский",
};
