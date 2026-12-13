import type { SiteLocale } from '../i18n/locales';

export type LanguageSwitcherCopy = {
    language: string;
    fallback: string;
    collectionFallback: string;
};

export type LanguageSwitchTarget = {
    locale: SiteLocale;
    href: string;
    isFallback: boolean;
    fallback?: 'patterns';
    fragmentFrom?: string;
    fragmentTo?: string;
};

export const LANGUAGE_SWITCHER_COPY_EN: LanguageSwitcherCopy = {
    language: 'Language',
    fallback: 'Home — this page is not available',
    collectionFallback: 'Browse all patterns in this language',
};

export const DEFAULT_LANGUAGE_SWITCH_TARGETS: readonly LanguageSwitchTarget[] = [
    { locale: 'en', href: '/', isFallback: false },
    { locale: 'de', href: '/de', isFallback: false },
    { locale: 'fr', href: '/fr', isFallback: false },
    { locale: 'ja', href: '/ja', isFallback: false },
];

export function resolveLanguageSwitchHref(
    target: LanguageSwitchTarget,
    { search = '', hash = '' }: { search?: string; hash?: string } = {},
): string {
    if (target.isFallback) return target.href;
    const query = search ? (search.startsWith('?') ? search : `?${search}`) : '';
    let fragment = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    if (fragment && target.fragmentFrom && target.fragmentTo) {
        try {
            if (decodeURIComponent(fragment.slice(1)) === target.fragmentFrom) {
                fragment = `#${target.fragmentTo}`;
            }
        } catch {
            // Keep malformed fragment unchanged so navigation still works.
        }
    }
    return `${target.href}${query}${fragment}`;
}
