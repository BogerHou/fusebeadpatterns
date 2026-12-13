import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SITE_LOCALES } from '../i18n/locales';
import { hamaMakerPaths } from '../hama-maker/routes';
import { localeRoutes } from '../i18n/routes';
import { getLanguageSwitcherCopy, getLanguageSwitcherTargets } from '../layout/language-switcher';
import { PIXEL_BEAD_RETURN_LABELS } from '../pixel-grid/bead-return-labels';
import { getBeadColorLimitCopy } from './bead-color-limit-copy';
import { getBoardMaterialsEntryCopy } from './board-materials-entry-copy';
import { getCraftProgressEntryCopy } from './craft-progress-entry-copy';
import { EDITOR_ENTRY_COPY_EN, getEditorEntryCopyBundle } from './entry-copy-bundle';
import { getProjectOpenCopy } from './project-open-copy';
import { getSourceBackgroundEntryCopy } from './source-background-entry-copy';
import { getSourceCropEntryCopy } from './source-crop-entry-copy';

describe('editor entry copy bundle isolation and parity', () => {
    it('matches every per-locale source dictionary and keeps English fallback exact', () => {
        expect(EDITOR_ENTRY_COPY_EN).toEqual(getEditorEntryCopyBundle('en', '/'));
        for (const locale of SITE_LOCALES) {
            const bundle = getEditorEntryCopyBundle(locale);
            expect(bundle.beadColorLimit).toEqual(getBeadColorLimitCopy(locale));
            expect(bundle.projectOpen).toEqual(getProjectOpenCopy(locale));
            expect(bundle.sourceCropEntry).toEqual(getSourceCropEntryCopy(locale));
            expect(bundle.sourceBackgroundEntry).toEqual(getSourceBackgroundEntryCopy(locale));
            expect(bundle.craftProgressEntry).toEqual(getCraftProgressEntryCopy(locale));
            expect(bundle.boardMaterialsEntry).toEqual(getBoardMaterialsEntryCopy(locale));
            expect(bundle.pixelBeadReturnLabel).toBe(PIXEL_BEAD_RETURN_LABELS[locale]);
            expect(bundle.languageSwitcher).toEqual(getLanguageSwitcherCopy(locale));
            expect(bundle.languageSwitchTargets).toEqual(getLanguageSwitcherTargets(localeRoutes[locale].editor));
            expect(getEditorEntryCopyBundle(locale, localeRoutes[locale].home).languageSwitchTargets).toEqual(getLanguageSwitcherTargets(localeRoutes[locale].home));
            expect(getEditorEntryCopyBundle(locale, hamaMakerPaths[locale]).languageSwitchTargets).toEqual(getLanguageSwitcherTargets(hamaMakerPaths[locale]));
            expect(bundle.largePatternTemplates.warning).toContain('{count}');
            expect(bundle.largePatternTemplates.confirm).toContain('{count}');
        }
    });

    it('keeps 4-locale entry copy tables out of Editor and BoardMaterialsPanel client bundles', () => {
        const stripTypeImports = (code: string) => code.replace(/^\s*import\s+type\b[^;]+;/gm, '');
        const editorSource = stripTypeImports(readFileSync(new URL('../../components/editor/Editor.tsx', import.meta.url), 'utf8'));
        const panelSource = stripTypeImports(readFileSync(new URL('../../components/editor/BoardMaterialsPanel.tsx', import.meta.url), 'utf8'));
        const enFallbackSource = stripTypeImports(readFileSync(new URL('./entry-copy-bundle-en.ts', import.meta.url), 'utf8'));
        const localeContextSource = stripTypeImports(readFileSync(new URL('./locale-context.ts', import.meta.url), 'utf8'));
        const beadReturnSource = stripTypeImports(readFileSync(new URL('../pixel-grid/bead-return-href.ts', import.meta.url), 'utf8'));
        expect(editorSource).not.toMatch(/from\s+['"](@\/lib\/editor\/(bead-color-limit-copy|project-open-copy|source-crop-entry-copy|source-background-entry-copy|craft-progress-entry-copy|board-materials-entry-copy)|@\/lib\/pixel-grid\/bead-return-labels)['"]/);
        expect(editorSource).not.toMatch(/from\s+['"]@\/lib\/core\/printer\/(raster|messages)['"]/);
        expect(editorSource).not.toMatch(/from\s+['"]@\/lib\/i18n\/routes['"]/);
        expect(localeContextSource).not.toContain('i18n/routes');
        expect(beadReturnSource).not.toContain('i18n/routes');
        expect(editorSource).not.toContain('Perlenpositionen');
        expect(editorSource).not.toContain('emplacements de perles');
        expect(panelSource).not.toContain('board-materials-entry-copy');
        expect(enFallbackSource).not.toContain('Perlenpositionen');
    });
});
