import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SITE_LOCALES } from '../../lib/i18n/locales';
import { getLocaleDestination } from '../../lib/i18n/routes';
import { siteNavigation } from '../../lib/i18n/site-navigation';
import {
    getLanguageSwitcherCopy,
    getLanguageSwitcherTargets,
    LANGUAGE_SWITCHER_COPY_EN,
} from '../../lib/layout/language-switcher';
import { resolveLanguageSwitchHref } from '../../lib/layout/language-switcher-copy-en';
import LanguageSwitcher from './LanguageSwitcher';

describe('language switcher server output', () => {
    it('provides crawlable native links for every editor language before hydration', () => {
        const html = renderToStaticMarkup(createElement(LanguageSwitcher, {
            locale: 'fr',
            copy: getLanguageSwitcherCopy('fr'),
            targets: getLanguageSwitcherTargets('/fr/editor'),
        }));
        for (const href of ['/editor', '/de/editor', '/fr/editor', '/ja/editor']) expect(html).toContain(`href="${href}"`);
        expect(html.match(/<a\b/g)).toHaveLength(4);
        expect(html).toContain('<details');
        expect(html).toContain('<summary');
        expect(html).toContain('aria-label="Langue: Français"');
        expect(html).not.toContain('cette page n’est pas disponible');
    });

    it('labels a relevant library fallback instead of pretending a selected download page is translated', () => {
        const html = renderToStaticMarkup(createElement(LanguageSwitcher, {
            locale: 'fr',
            copy: getLanguageSwitcherCopy('fr'),
            targets: getLanguageSwitcherTargets('/fr/modeles-perles-a-repasser'),
        }));
        for (const href of ['/patterns', '/de/patterns', '/fr/modeles-perles-a-repasser', '/ja/patterns']) expect(html).toContain(`href="${href}"`);
        expect(html.match(/Voir tous les modèles dans cette langue/g)).toHaveLength(3);
        expect(html).toContain('aria-current="true"');
    });

    it('preserves query strings, localized fragments and fallback handling identically to getLocaleDestination', () => {
        const paths = ['/patterns', '/de/patterns', '/patterns/christmas', '/fr/modeles-perles-a-repasser', '/de/unknown-page', '/editor'];
        const suffixes = [
            {},
            { search: '?theme=pokemon&q=cat' },
            { hash: '#printing' },
            { hash: '#drucken' },
            { hash: '#imprimer' },
            { search: '?q=santa', hash: '#imprimer' },
            { hash: '#%E0%A4%A' },
        ];
        for (const pathname of paths) {
            const targets = getLanguageSwitcherTargets(pathname);
            expect(targets).toHaveLength(SITE_LOCALES.length);
            for (const target of targets) {
                for (const suffix of suffixes) {
                    const expected = getLocaleDestination(pathname, target.locale, suffix);
                    expect(target.isFallback).toBe(expected.isFallback);
                    expect(target.fallback).toBe(expected.fallback);
                    expect(resolveLanguageSwitchHref(target, suffix)).toBe(expected.href);
                }
            }
        }
    });

    it('extracts single-locale copy matching siteNavigation and keeps LanguageSwitcher isolated from siteNavigation and routes', () => {
        expect(LANGUAGE_SWITCHER_COPY_EN).toEqual(getLanguageSwitcherCopy('en'));
        for (const locale of SITE_LOCALES) {
            expect(getLanguageSwitcherCopy(locale)).toEqual({
                language: siteNavigation[locale].language,
                fallback: siteNavigation[locale].fallback,
                collectionFallback: siteNavigation[locale].collectionFallback,
            });
        }
        const source = readFileSync(new URL('./LanguageSwitcher.tsx', import.meta.url), 'utf8')
            .replace(/^\s*import\s+type\b[^;]+;/gm, '');
        expect(source).not.toContain('siteNavigation');
        expect(source).not.toContain('i18n/routes');
        expect(source).not.toContain('usePathname');
    });
});
