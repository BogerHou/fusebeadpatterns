export const SITE_LOCALES = ['en', 'de', 'fr', 'ja'] as const;
export type SiteLocale = typeof SITE_LOCALES[number];

export const localeNames: Record<SiteLocale, string> = {
    en: 'English', de: 'Deutsch', fr: 'Français', ja: '日本語',
};

export function isSiteLocale(value: string): value is SiteLocale {
    return (SITE_LOCALES as readonly string[]).includes(value);
}
