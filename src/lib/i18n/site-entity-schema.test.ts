import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { Script } from 'node:vm';
import { createElement, type AnchorHTMLAttributes, type ComponentType, type ImgHTMLAttributes } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { chromeExtensionStoreUrl } from '../chrome-extension/routes';
import * as hamaContent from '../hama-maker/content';
import { patternCollections } from '../patterns/catalog';
import * as colorChartData from '../color-chart/data';
import * as colorChartCopyMod from '../color-chart/copy';
import * as colorChartRoutes from '../color-chart/routes';
import * as guideRoutes from '../guides/routes';
import { SITE_LOCALES, type SiteLocale } from './locales';
import * as localeRoutesMod from './routes';
import * as entitySchemaMod from './site-entity-schema';

const require = createRequire(import.meta.url);

function loadColorChartPage(): ComponentType<{ locale: SiteLocale }> {
    const stub = (tag: string) => ({ __esModule: true, default: () => createElement(tag) });
    const modules: Record<string, unknown> = {
        'next/link': {
            __esModule: true,
            default: ({ prefetch, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { prefetch?: boolean }) => {
                void prefetch;
                return createElement('a', props, children);
            },
        },
        'next/image': {
            __esModule: true,
            default: ({ src, alt, width, height, unoptimized }: ImgHTMLAttributes<HTMLImageElement> & { unoptimized?: boolean }) => {
                void unoptimized;
                return createElement('img', { src, alt, width, height });
            },
        },
        '@/components/layout/Breadcrumbs': stub('nav'),
        '@/components/layout/SiteHeader': stub('header'),
        '@/components/layout/SiteFooter': stub('footer'),
        './ColorChart': stub('section'),
        './ColorLabelDownloads': stub('section'),
        '@/lib/color-chart/data': colorChartData,
        '@/lib/color-chart/copy': colorChartCopyMod,
        '@/lib/color-chart/routes': colorChartRoutes,
        '@/lib/guides/routes': guideRoutes,
        '@/lib/i18n/routes': localeRoutesMod,
        '@/lib/i18n/site-entity-schema': entitySchemaMod,
    };
    const code = ts.transpileModule(readFileSync(new URL('../../components/color-chart/ColorChartPage.tsx', import.meta.url), 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    }).outputText;
    const exports: Record<string, unknown> = {};
    new Script(code).runInNewContext({ exports, require: (id: string) => modules[id] ?? require(id) });
    return exports.default as ComponentType<{ locale: SiteLocale }>;
}

describe('GEO llms.txt and site entity structured data', () => {
    it('publishes a valid canonical public/llms.txt index with only real routes', () => {
        const llms = readFileSync(new URL('../../../public/llms.txt', import.meta.url), 'utf8');
        expect(llms.startsWith('# Fuse Bead Patterns\n')).toBe(true);
        expect(llms).not.toMatch(/localhost|127\.0\.0\.1|http:\/\//i);
        const urls = [...llms.matchAll(/https:\/\/[^\s)]+/g)].map(match => match[0]);
        expect(urls.length).toBeGreaterThanOrEqual(25);
        const knownPaths = new Set<string>([
            ...localeRoutesMod.localizedRouteGroups.flatMap(group => Object.values(group)),
            ...patternCollections.map(collection => `/patterns/${collection.slug}`),
        ]);
        for (const raw of urls) {
            const url = new URL(raw);
            expect(url.origin).toBe(entitySchemaMod.SITE_URL);
            expect(url.search).toBe('');
            expect(url.hash).toBe('');
            expect(knownPaths.has(url.pathname)).toBe(true);
        }
    });

    it('builds valid Organization, WebSite and Article publisher schemas across all locales', () => {
        const org = entitySchemaMod.getOrganizationSchema();
        expect(org['@type']).toBe('Organization');
        expect(org['@id']).toBe(entitySchemaMod.ORGANIZATION_ID);
        expect(org.logo.url).toBe(`${entitySchemaMod.SITE_URL}/icon.png`);
        if (chromeExtensionStoreUrl) {
            expect(org.sameAs).toEqual([chromeExtensionStoreUrl]);
        }
        const publisher = entitySchemaMod.getArticlePublisher();
        expect(publisher['@id']).toBe(entitySchemaMod.ORGANIZATION_ID);

        for (const locale of SITE_LOCALES) {
            const graph = entitySchemaMod.getSiteEntityGraph(locale);
            expect(graph['@context']).toBe('https://schema.org');
            expect(graph['@graph']).toHaveLength(2);
            expect(graph['@graph'][1]).toMatchObject({
                '@type': 'WebSite',
                '@id': entitySchemaMod.WEBSITE_ID,
                name: 'Fuse Bead Patterns',
                inLanguage: locale,
                publisher: { '@id': entitySchemaMod.ORGANIZATION_ID },
            });
        }
    });

    it('keeps Hama Maker FAQs and steps non-empty for JSON-LD across all 4 locales', () => {
        for (const locale of SITE_LOCALES) {
            const content = hamaContent.hamaMakerContent[locale];
            expect(content.faqs.length).toBeGreaterThanOrEqual(3);
            expect(content.steps.length).toBeGreaterThanOrEqual(3);
            for (const faq of content.faqs) {
                expect(faq.question.trim().length).toBeGreaterThan(5);
                expect(faq.answer.trim().length).toBeGreaterThan(20);
            }
        }
    });

    it('renders Dataset and WebPage JSON-LD on ColorChartPage across all 4 locales', () => {
        const ColorChartPage = loadColorChartPage();
        for (const locale of SITE_LOCALES) {
            const html = renderToStaticMarkup(createElement(ColorChartPage, { locale }));
            const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
            const dataset = scripts
                .flatMap(entry => Array.isArray(entry['@graph']) ? entry['@graph'] : [entry])
                .find(node => node['@type'] === 'Dataset');
            expect(dataset).toBeDefined();
            expect(dataset.name).toBe(colorChartCopyMod.colorChartCopy[locale].heading);
            expect(dataset.inLanguage).toBe(locale);
            expect(dataset.isAccessibleForFree).toBe(true);
            expect(dataset.variableMeasured).toEqual(['Color Code', 'Color Name', 'Hex', 'RGB']);
        }
    });
});
