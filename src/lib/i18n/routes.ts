import { qrBeadPaths } from '../qr-beads/routes';
import { spritePaths } from '../sprites/routes';
import { brickPaths } from '../brick-mosaic/routes';
import { bannerPaths } from '../minecraft-banners/routes';
import { hamaMakerPaths } from '../hama-maker/routes';
import { perlerColorChartPaths } from '../color-chart/routes';
import { beadLetterPaths } from '../bead-letters/routes';
import { blockShapePaths } from '../block-shapes/routes';
import { chromeExtensionPaths } from '../chrome-extension/routes';
import { guideRouteGroups, guideIndexHref } from '../guides/routes';
import { patternSectionRouteGroups } from '../patterns/section-routes';
import { sitePageHref, sitePageRouteGroups } from '../site-pages/routes';
import patternSlugs from '../patterns/route-slugs.json';
import { loomPatternLibraryPaths } from '../bead-loom/routes';
import { isSiteLocale, type SiteLocale } from './locales';

const siteInfoRoutes = (locale: SiteLocale) => ({
    extension: chromeExtensionPaths[locale],
    about: sitePageHref('about', locale),
    privacy: sitePageHref('privacy-policy', locale),
    terms: sitePageHref('terms-of-service', locale),
});
export const localeRoutes: Record<SiteLocale, { home: string; hamaMaker: string; patterns: string; hamaPatterns: string; editor: string; guides: string; pixelGrid?: string; beadLoom: string; beadLoomPatterns: string; qrBeads: string; sprites: string; bannerMaker: string; bannerLetters: string; beadLetters: string; blockShapes: string; extension: string; about: string; privacy: string; terms: string }> = {
    en: { ...siteInfoRoutes('en'), qrBeads: qrBeadPaths.en, sprites: spritePaths.en, bannerMaker: bannerPaths.designer.en, bannerLetters: bannerPaths.letters.en, beadLetters: beadLetterPaths.en, blockShapes: blockShapePaths.en, guides: guideIndexHref('en'), home: '/', hamaMaker: hamaMakerPaths.en, patterns: '/patterns', hamaPatterns: '/patterns/hama', editor: '/editor', pixelGrid: '/pixel-art-grid', beadLoom: '/bead-loom-pattern-maker', beadLoomPatterns: loomPatternLibraryPaths.en },
    de: { ...siteInfoRoutes('de'), qrBeads: qrBeadPaths.de, sprites: spritePaths.de, bannerMaker: bannerPaths.designer.de, bannerLetters: bannerPaths.letters.de, beadLetters: beadLetterPaths.de, blockShapes: blockShapePaths.de, guides: guideIndexHref('de'), home: '/de', hamaMaker: hamaMakerPaths.de, patterns: '/de/patterns', hamaPatterns: '/de/hama-perlen-vorlagen', editor: '/de/editor', pixelGrid: '/de/pixel-art-generator', beadLoom: '/de/perlenwebmuster-generator', beadLoomPatterns: loomPatternLibraryPaths.de },
    fr: { ...siteInfoRoutes('fr'), qrBeads: qrBeadPaths.fr, sprites: spritePaths.fr, bannerMaker: bannerPaths.designer.fr, bannerLetters: bannerPaths.letters.fr, beadLetters: beadLetterPaths.fr, blockShapes: blockShapePaths.fr, guides: guideIndexHref('fr'), home: '/fr', hamaMaker: hamaMakerPaths.fr, patterns: '/fr/patterns', hamaPatterns: '/fr/patterns/hama', editor: '/fr/editor', pixelGrid: '/fr/image-en-pixel-art', beadLoom: '/fr/generateur-motif-metier-a-perles', beadLoomPatterns: loomPatternLibraryPaths.fr },
    ja: { ...siteInfoRoutes('ja'), qrBeads: qrBeadPaths.ja, sprites: spritePaths.ja, bannerMaker: bannerPaths.designer.ja, bannerLetters: bannerPaths.letters.ja, beadLetters: beadLetterPaths.ja, blockShapes: blockShapePaths.ja, guides: guideIndexHref('ja'), home: '/ja', hamaMaker: hamaMakerPaths.ja, patterns: '/ja/patterns', hamaPatterns: '/ja/patterns/hama', editor: '/ja/editor', pixelGrid: '/ja/pixel-art-converter', beadLoom: '/ja/bead-loom-pattern-maker', beadLoomPatterns: loomPatternLibraryPaths.ja },
};

// These groups share the same purpose and content. Selected pattern collections
// and translated guides with different coverage are intentionally not equivalents.
export const localizedRouteGroups: ReadonlyArray<Partial<Record<SiteLocale, string>>> = [
    { en: '/', de: '/de', fr: '/fr', ja: '/ja' },
    chromeExtensionPaths,
    hamaMakerPaths,
    perlerColorChartPaths,
    beadLetterPaths,
    qrBeadPaths,
    spritePaths,
    brickPaths,
    bannerPaths.designer,
    bannerPaths.letters,
    blockShapePaths,
    { en: '/patterns', de: '/de/patterns', fr: '/fr/patterns', ja: '/ja/patterns' },
    ...patternSlugs.map(slug => ({ en: `/patterns/${slug}`, de: `/de/patterns/${slug}`, fr: `/fr/patterns/${slug}`, ja: `/ja/patterns/${slug}` })),
    ...patternSectionRouteGroups,
    ...guideRouteGroups,
    ...sitePageRouteGroups,
    { en: '/editor', de: '/de/editor', fr: '/fr/editor', ja: '/ja/editor' },
    { en: '/pixel-art-grid', de: '/de/pixel-art-generator', fr: '/fr/image-en-pixel-art', ja: '/ja/pixel-art-converter' },
    { en: '/bead-loom-pattern-maker', de: '/de/perlenwebmuster-generator', fr: '/fr/generateur-motif-metier-a-perles', ja: '/ja/bead-loom-pattern-maker' },
    loomPatternLibraryPaths,
    { en: '/patterns/hama', de: '/de/hama-perlen-vorlagen', fr: '/fr/patterns/hama', ja: '/ja/patterns/hama' },
];

export function getLocaleFromPath(pathname: string): SiteLocale {
    const segment = pathname.split('/')[1];
    return isSiteLocale(segment) ? segment : 'en';
}

export type LocaleDestination = { href: string; isFallback: boolean; fallback?: 'patterns' };

// Keep existing bookmarked IDs while linking to the equivalent section in each
// language. Only these registered page groups have a shared printing section.
const printingSectionFragments: Readonly<Record<string, Readonly<Record<SiteLocale, string>>>> = {
    '/patterns': { en: 'printing', de: 'drucken', fr: 'printing', ja: 'printing' },
    '/patterns/christmas': { en: 'printing', de: 'printing', fr: 'imprimer', ja: 'printing' },
};

function getLocalizedFragment(
    group: Partial<Record<SiteLocale, string>> | undefined,
    currentPath: string,
    destination: string,
    locale: SiteLocale,
    hash: string,
): string {
    const fragment = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    if (!fragment || destination === currentPath) return fragment;
    const sections = group?.en ? printingSectionFragments[group.en] : undefined;
    if (!sections) return fragment;
    try {
        return decodeURIComponent(fragment.slice(1)) === sections[getLocaleFromPath(currentPath)]
            ? `#${sections[locale]}`
            : fragment;
    } catch {
        // A malformed fragment must not prevent the language change.
        return fragment;
    }
}

export function getLocaleDestination(
    pathname: string,
    locale: SiteLocale,
    { search = '', hash = '' }: { search?: string; hash?: string } = {},
): LocaleDestination {
    if (!pathname.startsWith('/') || pathname.startsWith('//') || pathname.includes('\\')) {
        return { href: localeRoutes[locale].home, isFallback: true };
    }
    const currentPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const group = localizedRouteGroups.find(routes => Object.values(routes).includes(currentPath));
    const destination = group?.[locale] ?? (getLocaleFromPath(currentPath) === locale ? currentPath : undefined);

    if (!destination) {
        // A selected download page is not a translation of the full library.
        // Give visitors a relevant, explicitly labelled next step instead.
        if (currentPath === '/fr/modeles-perles-a-repasser') {
            return { href: localeRoutes[locale].patterns, isFallback: true, fallback: 'patterns' };
        }
        return { href: localeRoutes[locale].home, isFallback: true };
    }
    const query = search ? (search.startsWith('?') ? search : `?${search}`) : '';
    const fragment = getLocalizedFragment(group, currentPath, destination, locale, hash);
    return { href: `${destination}${query}${fragment}`, isFallback: false };
}

export { LOCALE_NAVIGATION_EVENT, type LocaleNavigationDetail } from './locale-navigation-event';

export function getLocalizedFragmentMapping(
    pathname: string,
    locale: SiteLocale,
): { from: string; to: string } | undefined {
    if (!pathname.startsWith('/') || pathname.startsWith('//') || pathname.includes('\\')) return undefined;
    const currentPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const group = localizedRouteGroups.find(routes => Object.values(routes).includes(currentPath));
    const destination = group?.[locale] ?? (getLocaleFromPath(currentPath) === locale ? currentPath : undefined);
    if (!destination || destination === currentPath || !group?.en) return undefined;
    const sections = printingSectionFragments[group.en];
    if (!sections) return undefined;
    const from = sections[getLocaleFromPath(currentPath)];
    const to = sections[locale];
    return from === to ? undefined : { from, to };
}
