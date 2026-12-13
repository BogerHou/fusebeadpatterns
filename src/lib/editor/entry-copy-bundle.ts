import type { SiteLocale } from '../i18n/locales';
import { PIXEL_BEAD_RETURN_LABELS } from '../pixel-grid/bead-return-labels';
import { getBeadColorLimitCopy } from './bead-color-limit-copy';
import { getBoardMaterialsEntryCopy } from './board-materials-entry-copy';
import { getCraftProgressEntryCopy } from './craft-progress-entry-copy';
import { EDITOR_ENTRY_COPY_EN, type EditorEntryCopyBundle, type LargePatternTemplates } from './entry-copy-bundle-en';
import { getLanguageSwitcherCopy } from '../layout/language-switcher';
import { getProjectOpenCopy } from './project-open-copy';
import { getSourceBackgroundEntryCopy } from './source-background-entry-copy';
import { getSourceCropEntryCopy } from './source-crop-entry-copy';

export { EDITOR_ENTRY_COPY_EN, type EditorEntryCopyBundle, type LargePatternTemplates };

const LARGE_PATTERN_TEMPLATES: Record<SiteLocale, LargePatternTemplates> = {
    en: EDITOR_ENTRY_COPY_EN.largePatternTemplates,
    de: {
        warning: '{count} Perlenpositionen. Große Vorlagen können langsam verarbeitet werden. Reduziere die Plattenzahl oder deaktiviere Dithering.',
        confirm: 'Diese Einstellung erzeugt {count} Perlenpositionen. Der Browser kann dadurch langsam werden oder vorübergehend nicht reagieren.\n\nFortfahren? Weniger Platten oder kein Dithering beschleunigen die Verarbeitung.',
    },
    fr: {
        warning: '{count} emplacements de perles. Les grands modèles peuvent être lents à traiter ; réduisez les plaques ou désactivez le tramage si nécessaire.',
        confirm: 'Ce réglage crée {count} emplacements de perles et peut ralentir ou bloquer temporairement le navigateur.\n\nContinuer ? Pour accélérer le traitement, réduisez les plaques ou désactivez le tramage.',
    },
    ja: {
        warning: '{count} 個分の図案です。処理が遅い場合はプレートを減らすかディザリングをオフにしてください。',
        confirm: '{count} 個分の図案を作成します。ブラウザが遅くなったり、一時的に応答しなくなったりする場合があります。\n\n続行しますか？プレートを減らすかディザリングをオフにすると速くなります。',
    },
};

/** Extract a single-locale entry copy bundle on the server so Editor avoids bundling 4-locale tables. */
export function getEditorEntryCopyBundle(locale: SiteLocale = 'en'): EditorEntryCopyBundle {
    if (locale === 'en') return EDITOR_ENTRY_COPY_EN;
    return {
        beadColorLimit: getBeadColorLimitCopy(locale),
        projectOpen: getProjectOpenCopy(locale),
        sourceCropEntry: getSourceCropEntryCopy(locale),
        sourceBackgroundEntry: getSourceBackgroundEntryCopy(locale),
        craftProgressEntry: getCraftProgressEntryCopy(locale),
        boardMaterialsEntry: getBoardMaterialsEntryCopy(locale),
        pixelBeadReturnLabel: PIXEL_BEAD_RETURN_LABELS[locale],
        largePatternTemplates: LARGE_PATTERN_TEMPLATES[locale],
        languageSwitcher: getLanguageSwitcherCopy(locale),
    };
}
