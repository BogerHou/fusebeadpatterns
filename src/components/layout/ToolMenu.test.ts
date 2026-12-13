import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { SITE_LOCALES } from '../../lib/i18n/locales';
import { siteNavigation } from '../../lib/i18n/site-navigation';
import { localeRoutes } from '../../lib/i18n/routes';
import { brickPaths } from '../../lib/brick-mosaic/routes';
import { getToolMenuProps } from '../../lib/layout/tool-menu';
import ToolMenu from './ToolMenu';

let pathname = '/pixel-art-grid';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

describe('tool navigation', () => {
    it('does not import multi-locale routes or dictionaries inside the client component', () => {
        const source = readFileSync(new URL('./ToolMenu.tsx', import.meta.url), 'utf8').replace(/^\s*import\s+type\b[^;]+;/gm, '');
        expect(source).not.toMatch(/routes|locales/);
    });

    it('exposes real native links to the tools in each current language before hydration', () => {
        for (const locale of SITE_LOCALES) {
            const routes = localeRoutes[locale];
            pathname = routes.pixelGrid!;
            const html = renderToStaticMarkup(createElement(ToolMenu, getToolMenuProps(locale)));
            for (const href of [routes.home, routes.hamaMaker, routes.pixelGrid, routes.beadLoom, routes.beadLoomPatterns, routes.beadLetters, routes.blockShapes, routes.qrBeads, routes.sprites, brickPaths[locale], routes.bannerMaker]) expect(html).toContain(`href="${href}"`);
            expect(html.match(/<a\b/g)).toHaveLength(11);
            expect(html).toContain(`aria-label="${siteNavigation[locale].tools}"`);
            expect(html.match(/aria-current="page"/g)).toHaveLength(1);
            expect(html).not.toContain('data-locale-navigation');
        }
    });
});
