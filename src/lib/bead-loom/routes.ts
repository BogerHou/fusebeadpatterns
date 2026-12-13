export type LoomPatternLocale = 'en' | 'de' | 'fr' | 'ja';

/** Pure route table for global navigation; avoids pulling patterns.json/core.ts into every page. */
export const loomPatternLibraryPaths: Record<LoomPatternLocale, string> = {
    en: '/free-bead-loom-patterns',
    de: '/de/perlenwebmuster',
    fr: '/fr/modeles-metier-a-perles',
    ja: '/ja/bead-loom-patterns',
};

export const loomPatternMakerPaths: Record<LoomPatternLocale, string> = {
    en: '/bead-loom-pattern-maker',
    de: '/de/perlenwebmuster-generator',
    fr: '/fr/generateur-motif-metier-a-perles',
    ja: '/ja/bead-loom-pattern-maker',
};
