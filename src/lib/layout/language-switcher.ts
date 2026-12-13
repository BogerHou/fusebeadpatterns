import { SITE_LOCALES, type SiteLocale } from '../i18n/locales';
import { getLocaleDestination, getLocalizedFragmentMapping } from '../i18n/routes';
import { siteNavigation } from '../i18n/site-navigation';
import {
    DEFAULT_LANGUAGE_SWITCH_TARGETS,
    LANGUAGE_SWITCHER_COPY_EN,
    type LanguageSwitcherCopy,
    type LanguageSwitchTarget,
} from './language-switcher-copy-en';

export {
    DEFAULT_LANGUAGE_SWITCH_TARGETS,
    LANGUAGE_SWITCHER_COPY_EN,
    type LanguageSwitcherCopy,
    type LanguageSwitchTarget,
};

export function getLanguageSwitcherCopy(locale: SiteLocale = 'en'): LanguageSwitcherCopy {
    if (locale === 'en') return LANGUAGE_SWITCHER_COPY_EN;
    const nav = siteNavigation[locale];
    return {
        language: nav.language,
        fallback: nav.fallback,
        collectionFallback: nav.collectionFallback,
    };
}

export function getLanguageSwitcherTargets(pathname: string): LanguageSwitchTarget[] {
    return SITE_LOCALES.map(targetLocale => {
        const dest = getLocaleDestination(pathname, targetLocale);
        const mapping = dest.isFallback ? undefined : getLocalizedFragmentMapping(pathname, targetLocale);
        return {
            locale: targetLocale,
            href: dest.href,
            isFallback: dest.isFallback,
            ...(dest.fallback ? { fallback: dest.fallback } : {}),
            ...(mapping ? { fragmentFrom: mapping.from, fragmentTo: mapping.to } : {}),
        };
    });
}
