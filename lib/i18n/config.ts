export const locales = ["es", "en", "pl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  pl: "Polski",
};

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}
