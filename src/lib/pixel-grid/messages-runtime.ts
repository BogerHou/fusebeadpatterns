import { PixelGridError, type PixelGridErrorCode } from './errors';
import type { ResizeMode } from './core';
import type { PixelBeadWorkspaceCopy } from './bead-entry-copy';
import type { PixelGridPrintCopy } from './print-copy';
import type { PixelPracticeCopy } from './practice-copy';

export type PixelGridLocale = 'en' | 'de' | 'fr' | 'ja';

export const PIXEL_GRID_EN_UI_ERRORS = {
    canvasUnavailable: 'Canvas drawing is unavailable in this browser.',
    imageTooLarge: 'Choose an image no larger than 8 MiB.',
    importUnavailable: 'Image import is unavailable in this browser. Try another browser or open a saved Pixel Grid project.',
    decodeFailed: 'This image could not be decoded. Try a valid static PNG, JPEG or WebP. Your drawing was kept.',
    decodedTooLarge: 'Decoded image exceeds the 2048 × 2048 pixel limit.',
    importContextUnavailable: 'Image import is unavailable in this browser. Your drawing was kept.',
    projectTooLarge: 'Project files must be 512 KiB or smaller.',
    gridExportFailed: 'Grid PNG export failed. Your drawing was kept.',
} as const;

export type PixelGridUiErrorCode = keyof typeof PIXEL_GRID_EN_UI_ERRORS;

export class PixelGridUiError extends Error {
    constructor(readonly code: PixelGridUiErrorCode) {
        super(PIXEL_GRID_EN_UI_ERRORS[code]);
        this.name = 'PixelGridUiError';
    }
}

export interface PixelGridStaticStrings {
    saveWorkspace: string;
    exportedWorkspace: string;
    replaceWorkspace: string;
    workspaceCancelled: string;
    ready: string;
    converterReady: string;
    settings: string;
    settingsAria: string;
    canvasSize: string;
    width: string;
    height: string;
    sizing: string;
    fit: string;
    crop: string;
    stretch: string;
    modeLabels: Record<ResizeMode, string>;
    resizeDrawing: string;
    newBlank: string;
    sizeHelp: string;
    importTitle: string;
    chooseImage: string;
    chooseFile: string;
    importHelp: string;
    reapply: string;
    noImage: string;
    drawingTools: string;
    brush: string;
    eraser: string;
    fill: string;
    picker: string;
    pan: string;
    undo: string;
    redo: string;
    fillUnchanged: string;
    color: string;
    alpha: string;
    zoom: string;
    zoomFit: string;
    grid: string;
    clear: string;
    scrollArea: string;
    drawingHelp: string;
    saveTitle: string;
    dirty: string;
    saved: string;
    saveOriginal: string;
    saveGrid: string;
    saveProject: string;
    exportHelp: string;
    openProject: string;
    projectHelp: string;
    processingHelp: string;
    leave: string;
    languageBusy: string;
    languageSaving: string;
    languageRestoring: string;
    languageRestoreFailed: string;
    languageRetry: string;
    languageRestoreUnavailable: string;
    languageFailed: string;
    languageRestored: string;
    undone: string;
    redone: string;
    cleared: string;
    importing: string;
    opening: string;
    exportingGrid: string;
    exportingOriginal: string;
    exportedProject: string;
    converterTitle: string;
    converterImportHelp: string;
    detail: string;
    detailHelp: string;
    colorLimit: string;
    originalColors: string;
    colorHelp: string;
    reconvert: string;
    reduceCurrent: string;
    converterNoImage: string;
    converterLimitHelp: string;
    exportScale: string;
    saveScaled: string;
    exportingScaled: string;
    scaledHelp: string;
    converterProjectHelp: string;
    unknownError: string;
    uiErrors: Record<PixelGridUiErrorCode, string>;
}

export interface PixelGridMessageTemplates {
    localeTag: string;
    workspaceOpened: [string, string];
    newSize: [string, string, string];
    lastImage: { parts: [string, string, string, string]; formatDims: boolean };
    pixels: { parts: [string, string, string]; formatDims: boolean };
    visiblePixels: [string, string];
    filled: [string, string];
    picked: [string, string, string];
    canvasAria: [string, string, string, string, string];
    cursor: [string, string, string, string];
    created: [string, string, string];
    resized: {
        sourceTrue: string;
        sourceFalse: string;
        beforeW: string;
        betweenWH: string;
        beforeMode: string;
        afterMode: string;
    };
    imported: { parts: [string, string, string, string, string, string, string]; formatSourceDims: boolean };
    opened: [string, string, string, string];
    exportedGrid: { parts: [string, string, string]; formatDims: boolean };
    exportedOriginal: [string, string, string];
    colors: [string, string];
    converterLastImage: [string, string, string, string];
    reduced: [string, string];
    converted: [string, string, string, string];
    visibleColors: [string, string];
    exportDimensions: [string, string, string, string];
    exportedScaled: [string, string, string];
}

export interface PixelCropEntryBundle {
    open: string;
    summaryParts: [string, string, string, string, string];
    wholeSummary: string;
    applied: string;
}

export interface PixelGridLocaleBundle {
    locale: PixelGridLocale;
    strings: PixelGridStaticStrings;
    templates: PixelGridMessageTemplates;
    print: PixelGridPrintCopy;
    bead: PixelBeadWorkspaceCopy;
    cropEntry: PixelCropEntryBundle;
    practice: PixelPracticeCopy;
    editorHref: string;
    pixelCoreErrors?: Record<PixelGridErrorCode, string>;
    pixelCoreUnknown?: string;
}

export type PixelGridMessages = PixelGridStaticStrings & {
    workspaceOpened: (name: string) => string;
    number: (value: number) => string;
    newSize: (w: number, h: number) => string;
    lastImage: (name: string, w: number, h: number) => string;
    pixels: (w: number, h: number) => string;
    visiblePixels: (n: number) => string;
    filled: (n: number) => string;
    picked: (hex: string, opacity: number) => string;
    canvasAria: (w: number, h: number, x: number, y: number) => string;
    cursor: (x: number, y: number, scale: number) => string;
    created: (w: number, h: number) => string;
    resized: (source: boolean, w: number, h: number, mode: ResizeMode) => string;
    imported: (name: string, sw: number, sh: number, w: number, h: number, mode: ResizeMode) => string;
    opened: (name: string, w: number, h: number) => string;
    exportedGrid: (w: number, h: number) => string;
    exportedOriginal: (w: number, h: number) => string;
    detailButton: (n: number) => string;
    colors: (n: number) => string;
    converterLastImage: (name: string, w: number, h: number) => string;
    reduced: (n: number) => string;
    converted: (w: number, h: number, n: number) => string;
    visibleColors: (n: number) => string;
    exportDimensions: (w: number, h: number, scale: number) => string;
    exportedScaled: (w: number, h: number) => string;
};

/** Build typed UI message helpers for a single pre-bundled locale without importing other languages. */
export function createPixelGridMessages(bundle: PixelGridLocaleBundle): PixelGridMessages {
    const { strings, templates } = bundle;
    const fmt = (value: number) => value.toLocaleString(templates.localeTag);
    const fmtDim = (value: number, enabled: boolean) => (enabled ? fmt(value) : String(value));
    const r = templates.resized;
    return {
        ...strings,
        workspaceOpened: (name: string) => `${templates.workspaceOpened[0]}${name}${templates.workspaceOpened[1]}`,
        number: fmt,
        newSize: (w: number, h: number) => `${templates.newSize[0]}${w}${templates.newSize[1]}${h}${templates.newSize[2]}`,
        lastImage: (name: string, w: number, h: number) =>
            `${templates.lastImage.parts[0]}${name}${templates.lastImage.parts[1]}${fmtDim(w, templates.lastImage.formatDims)}${templates.lastImage.parts[2]}${fmtDim(h, templates.lastImage.formatDims)}${templates.lastImage.parts[3]}`,
        pixels: (w: number, h: number) =>
            `${fmtDim(w, templates.pixels.formatDims)}${templates.pixels.parts[0]}${fmtDim(h, templates.pixels.formatDims)}${templates.pixels.parts[1]}${templates.pixels.parts[2]}`,
        visiblePixels: (n: number) => `${templates.visiblePixels[0]}${fmt(n)}${templates.visiblePixels[1]}`,
        filled: (n: number) => `${templates.filled[0]}${fmt(n)}${templates.filled[1]}`,
        picked: (hex: string, opacity: number) => `${templates.picked[0]}${hex}${templates.picked[1]}${fmt(opacity)}${templates.picked[2]}`,
        canvasAria: (w: number, h: number, x: number, y: number) =>
            `${templates.canvasAria[0]}${w}${templates.canvasAria[1]}${h}${templates.canvasAria[2]}${x}${templates.canvasAria[3]}${y}${templates.canvasAria[4]}`,
        cursor: (x: number, y: number, scale: number) =>
            `${templates.cursor[0]}${x}${templates.cursor[1]}${y}${templates.cursor[2]}${scale}${templates.cursor[3]}`,
        created: (w: number, h: number) => `${templates.created[0]}${w}${templates.created[1]}${h}${templates.created[2]}`,
        resized: (source: boolean, w: number, h: number, mode: ResizeMode) =>
            `${source ? r.sourceTrue : r.sourceFalse}${r.beforeW}${w}${r.betweenWH}${h}${r.beforeMode}${strings.modeLabels[mode]}${r.afterMode}`,
        imported: (name: string, sw: number, sh: number, w: number, h: number, mode: ResizeMode) => {
            const p = templates.imported.parts;
            const sd = templates.imported.formatSourceDims;
            return `${p[0]}${name}${p[1]}${fmtDim(sw, sd)}${p[2]}${fmtDim(sh, sd)}${p[3]}${w}${p[4]}${h}${p[5]}${strings.modeLabels[mode]}${p[6]}`;
        },
        opened: (name: string, w: number, h: number) => `${templates.opened[0]}${name}${templates.opened[1]}${w}${templates.opened[2]}${h}${templates.opened[3]}`,
        exportedGrid: (w: number, h: number) =>
            `${templates.exportedGrid.parts[0]}${fmtDim(w, templates.exportedGrid.formatDims)}${templates.exportedGrid.parts[1]}${fmtDim(h, templates.exportedGrid.formatDims)}${templates.exportedGrid.parts[2]}`,
        exportedOriginal: (w: number, h: number) => `${templates.exportedOriginal[0]}${w}${templates.exportedOriginal[1]}${h}${templates.exportedOriginal[2]}`,
        detailButton: (n: number) => `${n} × ${n}`,
        colors: (n: number) => `${templates.colors[0]}${n}${templates.colors[1]}`,
        converterLastImage: (name: string, w: number, h: number) =>
            `${templates.converterLastImage[0]}${name}${templates.converterLastImage[1]}${fmt(w)}${templates.converterLastImage[2]}${fmt(h)}${templates.converterLastImage[3]}`,
        reduced: (n: number) => `${templates.reduced[0]}${fmt(n)}${templates.reduced[1]}`,
        converted: (w: number, h: number, n: number) =>
            `${templates.converted[0]}${w}${templates.converted[1]}${h}${templates.converted[2]}${fmt(n)}${templates.converted[3]}`,
        visibleColors: (n: number) => `${templates.visibleColors[0]}${fmt(n)}${templates.visibleColors[1]}`,
        exportDimensions: (w: number, h: number, scale: number) =>
            `${fmt(w * scale)}${templates.exportDimensions[0]}${fmt(h * scale)}${templates.exportDimensions[1]}${scale}${templates.exportDimensions[2]}${templates.exportDimensions[3]}`,
        exportedScaled: (w: number, h: number) => `${templates.exportedScaled[0]}${fmt(w)}${templates.exportedScaled[1]}${fmt(h)}${templates.exportedScaled[2]}`,
    };
}

export function createPixelCropEntryCopy(entry: PixelCropEntryBundle) {
    const [p0, p1, p2, p3, p4] = entry.summaryParts;
    return {
        open: entry.open,
        wholeSummary: entry.wholeSummary,
        applied: entry.applied,
        summary: (x: number, y: number, width: number, height: number) => `${p0}${x}${p1}${y}${p2}${width}${p3}${height}${p4}`,
    };
}

/** Translate UI and core errors using only the active locale bundle. */
export function formatPixelGridError(error: unknown, bundle: PixelGridLocaleBundle): string {
    if (error instanceof PixelGridUiError) return bundle.strings.uiErrors[error.code];
    if (error instanceof PixelGridError) {
        if (bundle.locale === 'en') return error.message;
        return bundle.pixelCoreErrors?.[error.code] ?? bundle.pixelCoreUnknown ?? bundle.strings.unknownError;
    }
    if (bundle.locale !== 'en') return bundle.strings.unknownError;
    return error instanceof Error && !(error instanceof TypeError) ? error.message : bundle.strings.unknownError;
}
