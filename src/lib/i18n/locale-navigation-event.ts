import type { SiteLocale } from './locales';

export const LOCALE_NAVIGATION_EVENT = 'fusebead:locale-navigation';
export type LocaleNavigationDetail = { href: string; locale: SiteLocale };
