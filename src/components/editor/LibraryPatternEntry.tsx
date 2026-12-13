'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { SiteLocale } from '@/lib/i18n/locales';
import { localeRoutes } from '@/lib/i18n/routes';
import type { EditorDraft } from '@/lib/editor/draft';
import { clearRestoredPatternQuery } from '@/lib/editor/locale-navigation';
import { loadLibraryEditorProject } from '@/lib/editor/library-project';
import { getEditorErrorMessage, getEditorTranslator } from '@/lib/editor/messages';
import { getLibraryProject } from '@/lib/patterns/project-links';

export type LibraryPatternEntryProps = {
    locale: SiteLocale;
    hasCurrentPattern: boolean;
    canSaveCurrentPattern: boolean;
    busy: boolean;
    onOpen: (draft: EditorDraft, patternId: string) => void;
    onSave: () => void;
    onLoadingChange: (loading: boolean) => void;
};

function LibraryPatternEntry({
    patternId,
    locale,
    hasCurrentPattern,
    canSaveCurrentPattern,
    busy,
    onOpen,
    onSave,
    onLoadingChange,
}: LibraryPatternEntryProps & { patternId: string }) {
    const t = getEditorTranslator(locale);
    const project = getLibraryProject(patternId, locale);
    const isTutorial = project?.kind === 'tutorial';
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const requestRef = useRef<AbortController | null>(null);
    const autoOpenedRef = useRef<string | null>(null);

    useEffect(() => () => {
        if (requestRef.current) {
            requestRef.current.abort();
            requestRef.current = null;
            autoOpenedRef.current = null;
        }
        onLoadingChange(false);
    }, [onLoadingChange]);

    const clearLibraryRequest = () => {
        // This is client-only state on the same static route. Next's native
        // History integration updates useSearchParams without a cached route
        // navigation restoring the old query string in production.
        window.history.replaceState(null, '', clearRestoredPatternQuery(window.location.href));
    };

    const dismiss = () => {
        requestRef.current?.abort();
        requestRef.current = null;
        onLoadingChange(false);
        clearLibraryRequest();
    };

    const openPattern = useCallback(async () => {
        if (!project || loading || busy || requestRef.current) return;
        const controller = new AbortController();
        requestRef.current = controller;
        setLoading(true);
        onLoadingChange(true);
        setError(null);

        try {
            const draft = await loadLibraryEditorProject(project.id, controller.signal);
            if (controller.signal.aborted) return;
            onOpen(draft, project.id);
            clearLibraryRequest();
        } catch (error) {
            if (!controller.signal.aborted) {
                setError(error instanceof Error ? error.message : 'The pattern could not be loaded. Please try again.');
            }
        } finally {
            if (requestRef.current === controller) {
                requestRef.current = null;
            }
            if (!controller.signal.aborted) {
                setLoading(false);
                onLoadingChange(false);
            }
        }
    }, [busy, loading, onLoadingChange, onOpen, project]);

    useEffect(() => {
        if (project && !hasCurrentPattern && !busy && !loading && !error && autoOpenedRef.current !== patternId) {
            autoOpenedRef.current = patternId;
            void openPattern();
        }
    }, [busy, error, hasCurrentPattern, loading, openPattern, patternId, project]);

    return (
        <section
            aria-label={t(isTutorial ? "Open tutorial example" : "Open library pattern")}
            data-testid="library-pattern-entry"
            className="shrink-0 rounded-lg border border-[#d9ded5] bg-brand-yellow px-3 py-3 text-sm text-brutal-black sm:px-4"
        >
            <p className="font-semibold">
                {project ? t('Open {title}?', { title: project.title }) : t("This pattern is not in the library.")}
            </p>
            <p className="mt-1">
                {project
                    ? hasCurrentPattern
                        ? t("Your current pattern is still open. Save a project copy before replacing it.")
                        : t(isTutorial ? "Open this practice example to follow the tutorial. It is not a finished craft pattern." : "Open this ready-made pattern to edit its beads and colors.")
                    : t("Your current project has not changed. You can continue editing or choose another pattern.")}
            </p>
            {error && <p role="alert" className="mt-2 font-semibold">{getEditorErrorMessage(error, locale)}</p>}
            <div className="mt-2 flex flex-wrap gap-2">
                {project && (
                    <button
                        type="button"
                        data-testid="open-library-pattern"
                        onClick={() => void openPattern()}
                        disabled={loading || busy}
                        className="rounded-lg border border-[#d9ded5] bg-brutal-black px-3 py-2 font-semibold text-white disabled:opacity-50"
                    >
                        {loading ? t("Opening pattern...") : hasCurrentPattern ? t("Replace current pattern") : t(isTutorial ? "Open example" : "Open pattern")}
                    </button>
                )}
                {project && hasCurrentPattern && (
                    <button
                        type="button"
                        onClick={onSave}
                        disabled={!canSaveCurrentPattern || loading || busy}
                        className="rounded-lg border border-[#d9ded5] bg-white px-3 py-2 font-semibold disabled:opacity-50"
                    >
                        {t("Save current project")}
                    </button>
                )}
                <button
                    type="button"
                    data-testid="dismiss-library-pattern"
                    onClick={dismiss}
                    className="rounded-lg border border-[#d9ded5] bg-white px-3 py-2 font-semibold"
                >
                    {hasCurrentPattern ? t("Keep current pattern") : t("Continue without opening")}
                </button>
                {!project && <Link href={localeRoutes[locale].patterns} className="px-2 py-2 font-semibold underline">{t("Browse patterns")}</Link>}
            </div>
        </section>
    );
}

export { LibraryPatternEntry };
