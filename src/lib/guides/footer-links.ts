import type { SiteLocale } from '../i18n/locales';
import { guideHref, type TranslatedGuideSlug } from './routes';

const footerGuideTitles: ReadonlyArray<{
    slug: TranslatedGuideSlug;
    titles: Record<SiteLocale, string>;
}> = [
    {
        slug: 'perler-beads-for-beginners',
        titles: {
            en: 'What Are Perler Beads? A Beginner’s Guide',
            de: 'Bügelperlen für Anfänger: Was sind Perler-Perlen?',
            fr: 'Perles à repasser : le guide pour débuter',
            ja: 'アイロンビーズの始め方：Perlerビーズとは？',
        },
    },
    {
        slug: 'photo-to-perler-bead-pattern',
        titles: {
            en: 'How to Turn a Photo Into a Perler Bead Pattern',
            de: 'Ein Foto in eine Bügelperlen-Vorlage umwandeln',
            fr: 'Transformer une photo en modèle de perles à repasser',
            ja: '画像からアイロンビーズ図案を作る方法',
        },
    },
    {
        slug: 'perler-bead-pegboards',
        titles: {
            en: 'Perler Bead Pegboard Size Guide',
            de: 'Steckplatten und Größen für Bügelperlen-Vorlagen',
            fr: 'Choisir la taille des plaques pour perles à repasser',
            ja: 'アイロンビーズのプレートサイズと印刷倍率',
        },
    },
    {
        slug: 'perler-to-hama-artkal',
        titles: {
            en: 'How to Convert a Perler Pattern to Hama or Artkal Colors',
            de: 'Perler-Vorlagen auf Hama- oder Artkal-Farben umstellen',
            fr: 'Convertir un modèle Perler aux couleurs Hama ou Artkal',
            ja: 'Perlerの図案をHama・Artkalの色に変える方法',
        },
    },
    {
        slug: 'perler-vs-hama-vs-artkal',
        titles: {
            en: 'Perler vs Hama vs Artkal: Sizes, Colors and Mixing',
            de: 'Perler, Hama und Artkal: Größen, Farben und Mischbarkeit',
            fr: 'Perler, Hama ou Artkal : tailles, couleurs et mélanges',
            ja: 'Perler・Hama・Artkalの違い：サイズ、色、混ぜ方',
        },
    },
    {
        slug: 'mini-perler-beads',
        titles: {
            en: 'Mini Perler Beads Guide for Detailed Patterns',
            de: 'Mini-Bügelperlen: kleine Motive mit vielen Details',
            fr: 'Les perles Mini pour des motifs petits et détaillés',
            ja: 'ミニアイロンビーズで小さく細かい図案を作る',
        },
    },
    {
        slug: 'perler-bead-kits-and-storage',
        titles: {
            en: 'Beginner Perler Bead Kit and Storage Guide',
            de: 'Bügelperlen für Anfänger: Zubehör und Aufbewahrung',
            fr: 'Débuter les perles à repasser : matériel et rangement',
            ja: 'アイロンビーズ初心者の道具と収納',
        },
    },
    {
        slug: 'how-to-iron-perler-beads',
        titles: {
            en: 'How to Iron Perler Beads',
            de: 'Perler-Bügelperlen richtig bügeln',
            fr: 'Comment repasser les perles Perler',
            ja: 'Perlerアイロンビーズのアイロンのかけ方',
        },
    },
    {
        slug: 'how-to-make-perler-bead-keychains',
        titles: {
            en: 'How to Make Perler Bead Keychains',
            de: 'Schlüsselanhänger aus Bügelperlen machen',
            fr: 'Faire un porte-clés en perles à repasser',
            ja: 'アイロンビーズのキーホルダーの作り方',
        },
    },
    {
        slug: 'beadifier-alternative',
        titles: {
            en: 'A Free Beadifier Alternative for Editing Bead Patterns',
            de: 'Eine kostenlose Beadifier-Alternative zum Bearbeiten von Perlenvorlagen',
            fr: 'Une alternative gratuite à Beadifier pour retoucher vos modèles de perles',
            ja: 'Beadifierの代わりに使える無料のアイロンビーズ図案編集ツール',
        },
    },
];

export type FooterGuideLink = {
    slug: TranslatedGuideSlug;
    title: string;
    href: string;
    language: SiteLocale;
};

/**
 * Lightweight guide link table for SiteFooter so client wrappers like NotFoundDocument
 * do not bundle full multi-locale guide copy or pattern catalog data.
 */
export function getFooterGuideLinks(locale: SiteLocale): FooterGuideLink[] {
    return footerGuideTitles.map(({ slug, titles }) => {
        const href = guideHref(slug, locale);
        const language: SiteLocale =
            locale === 'en' || href.startsWith(`/${locale}/`) ? locale : 'en';
        return {
            slug,
            title: titles[locale],
            href,
            language,
        };
    });
}
