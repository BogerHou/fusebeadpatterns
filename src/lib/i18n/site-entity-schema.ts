import { chromeExtensionStoreUrl } from '../chrome-extension/routes';
import type { SiteLocale } from './locales';
import { localeRoutes } from './routes';

export const SITE_URL = 'https://fusebeadpatterns.art';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function getArticlePublisher() {
    return {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'Fuse Bead Patterns',
        url: SITE_URL,
        logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/icon.png`,
        },
    };
}

export function getOrganizationSchema() {
    return {
        ...getArticlePublisher(),
        email: 'mailto:contact@fusebeadpatterns.art',
        ...(chromeExtensionStoreUrl ? { sameAs: [chromeExtensionStoreUrl] } : {}),
    };
}

export function getSiteEntityGraph(locale: SiteLocale = 'en') {
    const homePath = localeRoutes[locale].home;
    const url = homePath === '/' ? SITE_URL : `${SITE_URL}${homePath}`;
    return {
        '@context': 'https://schema.org',
        '@graph': [
            getOrganizationSchema(),
            {
                '@type': 'WebSite',
                '@id': WEBSITE_ID,
                name: 'Fuse Bead Patterns',
                url,
                inLanguage: locale,
                publisher: { '@id': ORGANIZATION_ID },
            },
        ],
    };
}
