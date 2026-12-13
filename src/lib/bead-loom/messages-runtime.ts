import { PixelGridError, type PixelGridErrorCode } from '../pixel-grid/errors';
import { createChart, type LoomChart } from './core';
import type { LoomWorkspaceCopy } from './workspace-copy';

export type LoomLocale = 'en' | 'de' | 'fr' | 'ja';

export interface LoomStaticStrings {
    ready: string;
    workspace: string;
    settings: string;
    preparing: string;
    setChart: string;
    columns: string;
    rows: string;
    aspect: string;
    aspectHelp: string;
    startAt: string;
    corners: Record<LoomChart['startCorner'], string>;
    alternate: string;
    apply: string;
    pending: string;
    clear: string;
    example: string;
    exampleTitle: string;
    imageHeading: string;
    chooseImage: string;
    sourceImage: string;
    imageHelp: string;
    imageFit: string;
    fit: string;
    crop: string;
    stretch: string;
    convert: string;
    conversionHelp: string;
    openProject: string;
    projectFile: string;
    drawHeading: string;
    chartName: string;
    paint: string;
    background: string;
    pan: string;
    undo: string;
    redo: string;
    paintColor: string;
    unnamed: string;
    zoom: string;
    fitWidth: string;
    small: string;
    medium: string;
    large: string;
    extraLarge: string;
    scrollable: string;
    dirty: string;
    saved: string;
    paletteHeading: string;
    paletteHelp: string;
    letter: string;
    screenColor: string;
    beadName: string;
    code: string;
    count: string;
    newColor: string;
    replaceTarget: string;
    removeHelp: string;
    saveHeading: string;
    paper: string;
    letterPaper: string;
    pdf: string;
    png: string;
    saveProject: string;
    exportHelp: string;
    rowHelp: string;
    row: string;
    direction: string;
    sequence: string;
    leftToRight: string;
    rightToLeft: string;
    leave: string;
    replaceChart: string;
    replaceProject: string;
    undone: string;
    redone: string;
    beadChanged: string;
    settingsApplied: string;
    chartReady: string;
    imageLoaded: string;
    imageConverted: string;
    projectOpened: string;
    nameUpdated: string;
    paletteUpdated: string;
    backgroundSelected: string;
    languageSaving: string;
    languageRestored: string;
    languageFailed: string;
    languageBusy: string;
    languageRestoreFailed: string;
    retryLanguageRestore: string;
    languageRestoreUnavailable: string;
    unknownError: string;
    actionError: string;
    defaults: string[];
}

export interface LoomMessageTemplates {
    colorAria: [string, string];
    nameAria: [string, string];
    codeAria: [string, string];
    addColor: [string, string];
    colorAdded: [string, string];
    replaceAll: [string, string];
    replaced: [string, string];
    removeUnused: [string, string];
    removed: [string, string];
    rowInstructions: [string, string, string, string];
    summary: {
        localeTag: string;
        prefixC: string;
        betweenCR: string;
        rowUnit: [string, string];
        betweenRN: string;
        beadUnit: [string, string];
        betweenNColors: string;
        colorUnit: [string, string];
    };
    canvasAria: [string, string, string, string, string, string];
    cursor: [string, string, string, string];
    reading: {
        prefix: string;
        cornerMode: 'hyphen-space' | 'lower-corner' | 'raw-corner';
        mid: string;
        alternateYes: string;
        alternateNo: string;
        suffix: string;
    };
    exported: Record<'project' | 'pdf' | 'png', string>;
}

export interface LoomErrorPatternTemplates {
    labels: Record<string, string>;
    object: [string, string, string];
    length: [string, string];
    controls: string;
}

export interface LoomLocaleBundle {
    locale: LoomLocale;
    strings: LoomStaticStrings;
    templates: LoomMessageTemplates;
    workspace: LoomWorkspaceCopy;
    errors?: Record<string, string>;
    errorPatterns?: LoomErrorPatternTemplates;
    pixelCoreErrors?: Record<PixelGridErrorCode, string>;
    pixelCoreUnknown?: string;
}

export type LoomMessages = LoomStaticStrings & {
    colorAria: (letter: string) => string;
    nameAria: (letter: string) => string;
    codeAria: (letter: string) => string;
    addColor: (n: number) => string;
    colorAdded: (letter: string) => string;
    replaceAll: (letter: string) => string;
    replaced: (letter: string) => string;
    removeUnused: (letter: string) => string;
    removed: (letter: string) => string;
    rowInstructions: (n: number) => string;
    summary: (c: number, r: number, n: number, colors: number) => string;
    canvasAria: (c: number, r: number, row: number, column: number, symbol: string) => string;
    cursor: (row: number, column: number, symbol: string) => string;
    reading: (corner: LoomChart['startCorner'], alternate: boolean) => string;
    exported: (kind: 'project' | 'pdf' | 'png') => string;
};

/** Build typed UI message helpers for a single pre-bundled locale without importing other languages. */
export function createLoomMessages(bundle: LoomLocaleBundle): LoomMessages {
    const { strings, templates } = bundle;
    const { summary: sum, reading: read } = templates;
    return {
        ...strings,
        colorAria: (letter: string) => `${templates.colorAria[0]}${letter}${templates.colorAria[1]}`,
        nameAria: (letter: string) => `${templates.nameAria[0]}${letter}${templates.nameAria[1]}`,
        codeAria: (letter: string) => `${templates.codeAria[0]}${letter}${templates.codeAria[1]}`,
        addColor: (n: number) => `${templates.addColor[0]}${n}${templates.addColor[1]}`,
        colorAdded: (letter: string) => `${templates.colorAdded[0]}${letter}${templates.colorAdded[1]}`,
        replaceAll: (letter: string) => `${templates.replaceAll[0]}${letter}${templates.replaceAll[1]}`,
        replaced: (letter: string) => `${templates.replaced[0]}${letter}${templates.replaced[1]}`,
        removeUnused: (letter: string) => `${templates.removeUnused[0]}${letter}${templates.removeUnused[1]}`,
        removed: (letter: string) => `${templates.removed[0]}${letter}${templates.removed[1]}`,
        rowInstructions: (n: number) => `${templates.rowInstructions[0]}${n}${n === 1 ? templates.rowInstructions[1] : templates.rowInstructions[2]}${templates.rowInstructions[3]}`,
        summary: (c: number, r: number, n: number, colors: number) =>
            `${sum.prefixC}${c}${sum.betweenCR}${r}${r === 1 ? sum.rowUnit[0] : sum.rowUnit[1]}${sum.betweenRN}${n.toLocaleString(sum.localeTag)}${n === 1 ? sum.beadUnit[0] : sum.beadUnit[1]}${sum.betweenNColors}${colors}${colors === 1 ? sum.colorUnit[0] : sum.colorUnit[1]}`,
        canvasAria: (c: number, r: number, row: number, column: number, symbol: string) =>
            `${templates.canvasAria[0]}${c}${templates.canvasAria[1]}${r}${templates.canvasAria[2]}${row}${templates.canvasAria[3]}${column}${templates.canvasAria[4]}${symbol}${templates.canvasAria[5]}`,
        cursor: (row: number, column: number, symbol: string) =>
            `${templates.cursor[0]}${row}${templates.cursor[1]}${column}${templates.cursor[2]}${symbol}${templates.cursor[3]}`,
        reading: (corner: LoomChart['startCorner'], alternate: boolean) => {
            const cornerText = read.cornerMode === 'hyphen-space'
                ? corner.replace('-', ' ')
                : read.cornerMode === 'lower-corner'
                    ? strings.corners[corner].toLowerCase()
                    : strings.corners[corner];
            return `${read.prefix}${cornerText}${read.mid}${alternate ? read.alternateYes : read.alternateNo}${read.suffix}`;
        },
        exported: (kind: 'project' | 'pdf' | 'png') => templates.exported[kind],
    };
}

/** Default/example names are translated only on creation. Imported/user-edited names are data. */
export function createLoomChartWithDefaults(defaults: readonly string[], columns = 11, rows = 31): LoomChart {
    const chart = createChart(columns, rows);
    chart.palette.forEach((color, index) => {
        color.name = defaults[index];
    });
    return chart;
}

/** Translate stable model/UI errors using only the active locale bundle. */
export function formatLoomError(error: unknown, bundle: LoomLocaleBundle, action = false): string {
    if (error instanceof PixelGridError) {
        if (bundle.locale === 'en') return error.message;
        return bundle.pixelCoreErrors?.[error.code] ?? bundle.pixelCoreUnknown ?? bundle.strings.unknownError;
    }
    if (bundle.locale === 'en' && error instanceof Error) return error.message;
    if (error instanceof Error && bundle.errors && bundle.errorPatterns) {
        if (Object.hasOwn(bundle.errors, error.message)) return bundle.errors[error.message];
        const { labels, object, length, controls } = bundle.errorPatterns;
        const objectMatch = /^(Chart|Color|Project) (must be an object|has missing or unsupported fields)\.$/.exec(error.message);
        if (objectMatch) {
            return `${labels[objectMatch[1]]}${object[0]}${objectMatch[2] === 'must be an object' ? object[1] : object[2]}`;
        }
        const lengthMatch = /^(Title|Color name|Color code) must contain at most (80|60|40) characters\.$/.exec(error.message);
        if (lengthMatch) {
            return `${labels[lengthMatch[1]]}${length[0]}${lengthMatch[2]}${length[1]}`;
        }
        const controlsMatch = /^(Title|Color name|Color code) must be a single line without control characters\.$/.exec(error.message);
        if (controlsMatch) {
            return `${labels[controlsMatch[1]]}${controls}`;
        }
    }
    return action ? bundle.strings.actionError : bundle.strings.unknownError;
}
