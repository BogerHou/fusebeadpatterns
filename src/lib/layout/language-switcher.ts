import type { SiteLocale } from '../i18n/locales';
import { siteNavigation } from '../i18n/site-navigation';
import { LANGUAGE_SWITCHER_COPY_EN, type LanguageSwitcherCopy } from './language-switcher-copy-en';

export { LANGUAGE_SWITCHER_COPY_EN, type LanguageSwitcherCopy };

export function getLanguageSwitcherCopy(locale: SiteLocale = 'en'): LanguageSwitcherCopy {
    if (locale === 'en') return LANGUAGE_SWITCHER_COPY_EN;
    const nav = siteNavigation[locale];
    return {
        language: nav.language,
        fallback: nav.fallback,
        collectionFallback: nav.collectionFallback,
    };
}
