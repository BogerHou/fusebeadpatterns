import { beadLetterLabels } from '../bead-letters/routes';
import { blockShapeLabels } from '../block-shapes/routes';
import { brickLabels, brickPaths } from '../brick-mosaic/routes';
import type { SiteLocale } from '../i18n/locales';
import { siteNavigation } from '../i18n/site-navigation';
import { localeRoutes } from '../i18n/routes';
import { bannerLabels } from '../minecraft-banners/routes';
import { qrBeadLabels } from '../qr-beads/routes';
import { spriteLabels } from '../sprites/routes';

export type ToolMenuItem = {
    href: string;
    label: string;
};

export type ToolMenuProps = {
    locale: SiteLocale;
    label: string;
    homeHref: string;
    tools: ToolMenuItem[];
};

const beadLoomPatternLabels: Record<SiteLocale, string> = {
    en: 'Free Bead Loom Patterns',
    de: 'Perlenwebmuster-Vorlagen',
    fr: 'Modèles de métier à perles',
    ja: 'ビーズ織り図案集',
};

export function getToolMenuProps(locale: SiteLocale): ToolMenuProps {
    const copy = siteNavigation[locale];
    const routes = localeRoutes[locale];
    return {
        locale,
        label: copy.tools,
        homeHref: routes.home,
        tools: [
            { href: routes.home, label: copy.beadGenerator },
            { href: routes.hamaMaker, label: copy.hamaMaker },
            { href: routes.pixelGrid!, label: copy.pixelGrid },
            { href: routes.beadLoom, label: copy.beadLoom },
            { href: routes.beadLoomPatterns, label: beadLoomPatternLabels[locale] },
            { href: routes.beadLetters, label: beadLetterLabels[locale] },
            { href: routes.blockShapes, label: blockShapeLabels[locale] },
            { href: routes.qrBeads, label: qrBeadLabels[locale] },
            { href: routes.sprites, label: spriteLabels[locale] },
            { href: brickPaths[locale], label: brickLabels[locale] },
            { href: routes.bannerMaker, label: bannerLabels.designer[locale] },
        ],
    };
}
