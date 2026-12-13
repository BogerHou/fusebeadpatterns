'use client';

import { useEffect, useRef, useSyncExternalStore, type MouseEvent } from 'react';
import { localeNames, type SiteLocale } from '../../lib/i18n/locales';
import { LOCALE_NAVIGATION_EVENT, type LocaleNavigationDetail } from '../../lib/i18n/locale-navigation-event';
import {
    DEFAULT_LANGUAGE_SWITCH_TARGETS,
    LANGUAGE_SWITCHER_COPY_EN,
    resolveLanguageSwitchHref,
    type LanguageSwitcherCopy,
    type LanguageSwitchTarget,
} from '../../lib/layout/language-switcher-copy-en';
import { PATTERN_FILTER_CHANGE_EVENT } from '../../lib/patterns/browser-state';
import styles from './LanguageSwitcher.module.css';

function subscribeToLocation(callback: () => void) {
    window.addEventListener('popstate', callback);
    window.addEventListener(PATTERN_FILTER_CHANGE_EVENT, callback);
    window.addEventListener('hashchange', callback);
    return () => {
        window.removeEventListener('popstate', callback);
        window.removeEventListener(PATTERN_FILTER_CHANGE_EVENT, callback);
        window.removeEventListener('hashchange', callback);
    };
}

const readLocationSuffix = () => window.location.search + window.location.hash;
const serverLocationSuffix = () => '';

export default function LanguageSwitcher({
    locale = 'en',
    className = '',
    copy = LANGUAGE_SWITCHER_COPY_EN,
    targets = DEFAULT_LANGUAGE_SWITCH_TARGETS,
}: {
    locale?: SiteLocale;
    className?: string;
    copy?: LanguageSwitcherCopy;
    targets?: readonly LanguageSwitchTarget[];
}) {
    const suffix = useSyncExternalStore(subscribeToLocation, readLocationSuffix, serverLocationSuffix);
    const hashIndex = suffix.indexOf('#');
    const search = hashIndex < 0 ? suffix : suffix.slice(0, hashIndex);
    const hash = hashIndex < 0 ? '' : suffix.slice(hashIndex);
    const detailsRef = useRef<HTMLDetailsElement>(null);
    const summaryRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const dismissOutside = (event: PointerEvent) => {
            if (detailsRef.current && !detailsRef.current.contains(event.target as Node)) detailsRef.current.open = false;
        };
        const dismissWithEscape = (event: KeyboardEvent) => {
            if (event.key !== 'Escape' || !detailsRef.current?.open) return;
            event.preventDefault();
            detailsRef.current.open = false;
            summaryRef.current?.focus();
        };
        document.addEventListener('pointerdown', dismissOutside);
        document.addEventListener('keydown', dismissWithEscape);
        return () => {
            document.removeEventListener('pointerdown', dismissOutside);
            document.removeEventListener('keydown', dismissWithEscape);
        };
    }, []);

    const navigate = (event: MouseEvent<HTMLAnchorElement>, target: LanguageSwitchTarget) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const href = resolveLanguageSwitchHref(target, window.location);
        const navigation = new CustomEvent<LocaleNavigationDetail>(LOCALE_NAVIGATION_EVENT, {
            cancelable: true,
            detail: { href, locale: target.locale },
        });
        if (!window.dispatchEvent(navigation)) return;
        window.location.assign(href);
    };

    return (
        <details ref={detailsRef} className={`${styles.switcher} ${className}`} onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false;
        }}>
            <summary ref={summaryRef} className={styles.summary} aria-label={`${copy.language}: ${localeNames[locale]}`}>
                <span lang={locale} aria-hidden="true">{localeNames[locale]}</span>
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="1.5" /></svg>
            </summary>
            <ul className={styles.menu} aria-label={copy.language}>
                {targets.map(target => (
                    <li key={target.locale}>
                        <a
                            href={resolveLanguageSwitchHref(target, { search, hash })}
                            hrefLang={target.locale}
                            data-locale-navigation
                            className={styles.option}
                            aria-current={target.locale === locale ? 'true' : undefined}
                            onClick={event => navigate(event, target)}
                        >
                            <span lang={target.locale}>{localeNames[target.locale]}</span>
                            {target.isFallback ? <span className={styles.fallback}>{target.fallback === 'patterns' ? copy.collectionFallback : copy.fallback}</span> : null}
                        </a>
                    </li>
                ))}
            </ul>
        </details>
    );
}
