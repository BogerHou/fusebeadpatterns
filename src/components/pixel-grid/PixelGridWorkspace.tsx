'use client';

import { useCallback, useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from 'react';
import { Undo2, Redo2 } from 'lucide-react';
import dynamic from 'next/dynamic';
import { getPixelBeadWorkspaceCopy } from '@/lib/pixel-grid/bead-entry-copy';
import { PIXEL_CROP_ENTRY_COPY } from '@/lib/pixel-grid/crop-entry-copy';
import { decodePixelPracticeImage, openPixelPractice, type PixelPracticeId } from '@/lib/pixel-grid/practice';
import { PIXEL_PRACTICE_COPY } from '@/lib/pixel-grid/practice-copy';
import { usePixelPracticeRegistration } from './PixelPracticeProvider';
import { cropPixelSource, validatePixelSourceCrop, type PixelSourceCrop } from '@/lib/pixel-grid/source-crop';
import { savePixelBeadTransfer, readPixelBeadReturn, finishPixelBeadReturn, isPixelBeadReturn, clearPixelBeadReturnQuery } from '@/lib/pixel-grid/bead-transfer';
import { trackPixelGridExport } from '@/lib/tool-analytics';
import {
    LIMITS, createGrid, dimensions, paintLine, floodFill, readPixel, resizeImage, GridHistory, gridsEqual,
    serializeProject, parseProject, inspectImage, encodePng,
    type PixelGrid, type PixelPoint, type ResizeMode, type RgbaSource,
} from '@/lib/pixel-grid/core';
import { reducePixelGridColors, countVisibleColors, encodeScaledPng, type ColorLimit } from '@/lib/pixel-grid/conversion';
import { MAX_PIXEL_WORKSPACE_PROJECT_BYTES, PIXEL_WORKSPACE_PROJECT_FORMAT, parsePixelWorkspaceProject, serializePixelWorkspaceProject } from '@/lib/pixel-grid/workspace-project';
import { PixelGridError } from '@/lib/pixel-grid/errors';
import { PIXEL_GRID_MESSAGES, PixelGridUiError, pixelGridErrorMessage, type PixelGridLocale } from '@/lib/pixel-grid/messages';
import { PIXEL_GRID_PRINT_COPY } from '@/lib/pixel-grid/print-copy';
import { getPixelGridPrintPreferences, getServerPixelGridPrintPreferences, setPixelGridPrintPreferences, subscribePixelGridPrintPreferences } from '@/lib/pixel-grid/print-preferences';
import { localeRoutes, LOCALE_NAVIGATION_EVENT, type LocaleNavigationDetail } from '@/lib/i18n/routes';
import { consumePixelLocaleSnapshot, consumeLargePixelLocaleSnapshot, hasLargePixelLocaleSnapshot, hasPixelLocaleWork, isPixelLocaleNavigation, savePixelLocaleSnapshot, saveLargePixelLocaleSnapshot, type PixelLocaleSnapshot, type PixelTool } from '@/lib/pixel-grid/locale-navigation';
import styles from './PixelGridWorkspace.module.css';

const PixelBeadDialog = dynamic(() => import('./PixelBeadDialog'), { ssr: false });
const PixelSourceCropDialog = dynamic(() => import('./PixelSourceCropDialog'), { ssr: false });

type Tool = PixelTool;
type Zoom = 'fit' | '4' | '8' | '16' | '24' | '32';
type Color = [number, number, number, number];
type SourceImage = RgbaSource & { name: string };
type Stroke = {
    id: number; tool: 'brush' | 'eraser'; last: PixelPoint | null; color: Color; before: PixelGrid;
} | { id: number; tool: 'pan'; start: PixelPoint; scroll: PixelPoint }
  | { id: number; tool: 'fill' | 'picker' };

const MOVES: Record<string, PixelPoint> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const TOOL_KEYS: Record<string, Tool> = { b: 'brush', e: 'eraser', f: 'fill', i: 'picker', p: 'pan' };

function subscribeWideViewport(callback: () => void) {
    const query = window.matchMedia('(min-width: 761px)');
    query.addEventListener('change', callback);
    return () => query.removeEventListener('change', callback);
}
function wideViewport() { return window.matchMedia('(min-width: 761px)').matches; }
function serverViewport() { return false; }

function drawGrid(target: HTMLCanvasElement, grid: PixelGrid, scale: number, lines: boolean, cursor?: PixelPoint) {
    target.width = grid.width * scale;
    target.height = grid.height * scale;
    const context = target.getContext('2d');
    const source = document.createElement('canvas');
    source.width = grid.width;
    source.height = grid.height;
    const sourceContext = source.getContext('2d');
    if (!context || !sourceContext) throw new PixelGridUiError('canvasUnavailable');
    sourceContext.putImageData(new ImageData(new Uint8ClampedArray(grid.pixels), grid.width, grid.height), 0, 0);
    context.imageSmoothingEnabled = false;
    context.drawImage(source, 0, 0, target.width, target.height);
    if (lines) {
        context.strokeStyle = 'rgba(48,66,57,.45)';
        context.lineWidth = 1;
        context.beginPath();
        for (let x = 0; x <= grid.width; x++) {
            const p = Math.min(target.width - .5, x * scale + .5);
            context.moveTo(p, 0); context.lineTo(p, target.height);
        }
        for (let y = 0; y <= grid.height; y++) {
            const p = Math.min(target.height - .5, y * scale + .5);
            context.moveTo(0, p); context.lineTo(target.width, p);
        }
        context.stroke();
    }
    if (cursor) {
        context.strokeStyle = '#b5444a';
        context.lineWidth = 1;
        context.strokeRect(cursor[0] * scale + .5, cursor[1] * scale + .5, Math.max(0, scale - 1), Math.max(0, scale - 1));
    }
    source.width = source.height = 0;
}

export interface PixelGridWorkspaceProps {
    locale?: PixelGridLocale;
    experience?: 'grid' | 'converter';
}

export default function PixelGridWorkspace({ locale = 'en', experience = 'grid' }: PixelGridWorkspaceProps = {}) {
    const text = PIXEL_GRID_MESSAGES[locale];
    const printText = PIXEL_GRID_PRINT_COPY[locale];
    const printPreferences = useSyncExternalStore(subscribePixelGridPrintPreferences, getPixelGridPrintPreferences, getServerPixelGridPrintPreferences);
    const beadText = getPixelBeadWorkspaceCopy(locale);
    const cropText = PIXEL_CROP_ENTRY_COPY[locale];
    const practiceText = PIXEL_PRACTICE_COPY[locale];
    const practiceController = useRef<AbortController | null>(null);
    const practiceFocusFrame = useRef<number | null>(null);
    const workspaceRef = useRef<HTMLDivElement>(null);
    const [cropSource, setCropSource] = useState<SourceImage | null>(null);
    const cropDialogRef = useRef(false);
    const [sourceCrop, setSourceCrop] = useState<PixelSourceCrop | null>(null);
    const sourceCropRef = useRef<PixelSourceCrop | null>(null);
    const [beadDialog, setBeadDialog] = useState(false);
    const beadDialogRef = useRef(false);
    const [beadError, setBeadError] = useState<string | null>(null);
    const [beadReturnPending, setBeadReturnPending] = useState(false);
    const beadController = useRef<AbortController | null>(null);
    const beadReturnPromise = useRef<Promise<PixelLocaleSnapshot | null> | null>(null);
    const beadReturnDone = useRef(false);
    const converter = experience === 'converter';
    const initialSide = converter ? 64 : 16;
    const isWideViewport = useSyncExternalStore(subscribeWideViewport, wideViewport, serverViewport);
    const [settingsExpanded, setSettingsExpanded] = useState<boolean | null>(null);
    const [grid, setGrid] = useState(() => createGrid(initialSide, initialSide));
    const [width, setWidth] = useState(String(initialSide));
    const [height, setHeight] = useState(String(initialSide));
    const [mode, setMode] = useState<ResizeMode>('fit');
    const [tool, setTool] = useState<Tool>('brush');
    const [color, setColor] = useState('#f06a45');
    const [alpha, setAlpha] = useState(255);
    const [zoom, setZoom] = useState<Zoom>('fit');
    const [showGrid, setShowGrid] = useState(!converter);
    const [colorLimit, setColorLimit] = useState<ColorLimit>('original');
    const [exportScale, setExportScale] = useState<1 | 2 | 4 | 8 | 16>(8);
    const [cursor, setCursor] = useState<PixelPoint>([0, 0]);
    const [focused, setFocused] = useState(false);
    const [panning, setPanning] = useState(false);
    const [viewportSize, setViewportSize] = useState({ width: 640, height: 480 });
    const [historyState, setHistoryState] = useState({ undo: false, redo: false });
    const [dirty, setDirty] = useState(false);
    const [sourceInfo, setSourceInfo] = useState<{ name: string; width: number; height: number } | null>(null);
    const [busy, setBusy] = useState(false);
    const [localeRecoveryPending, setLocaleRecoveryPending] = useState(false);
    const [status, setStatus] = useState({ text: converter ? text.converterReady : text.ready, error: false });
    const imageFileRef = useRef<HTMLInputElement>(null);
    const projectFileRef = useRef<HTMLInputElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef(grid);
    const savedRef = useRef(grid);
    const cursorRef = useRef<PixelPoint>([0, 0]);
    const sourceRef = useRef<SourceImage | null>(null);
    const historyRef = useRef(new GridHistory(50));
    const strokeRef = useRef<Stroke | null>(null);
    const practiceProtectedStroke = useRef<Stroke | null>(null);
    const dirtyRef = useRef(false);
    const busyRef = useRef(false);
    const mountedRef = useRef(false);
    const taskId = useRef(0);
    const allowUnload = useRef(false);
    const downloads = useRef(new Map<string, number>());
    const localeReadyRef = useRef(false);
    const localeRestoreRef = useRef<PixelLocaleSnapshot | null | undefined>(undefined);
    const largeLocaleRestoreRef = useRef<Promise<PixelLocaleSnapshot | null> | null>(null);
    const localeRecoveryPendingRef = useRef(false);
    const locked = busy || localeRecoveryPending || cropSource !== null;

    const scale = zoom === 'fit'
        ? Math.max(1, Math.min(24, Math.floor(Math.min(Math.max(1, viewportSize.width - 24) / grid.width, Math.max(1, viewportSize.height - 24) / grid.height))))
        : Number(zoom);
    let nontransparent = 0;
    for (let i = 3; i < grid.pixels.length; i += 4) if (grid.pixels[i] > 0) nontransparent++;

    const syncHistory = useCallback(() => {
        setHistoryState({ undo: historyRef.current.canUndo, redo: historyRef.current.canRedo });
        dirtyRef.current = !gridsEqual(gridRef.current, savedRef.current);
        setDirty(dirtyRef.current);
    }, []);

    const finishStroke = useCallback((pointerId?: number) => {
        const current = strokeRef.current;
        if (!current || (pointerId !== undefined && pointerId !== current.id)) return;
        strokeRef.current = null;
        practiceProtectedStroke.current = null;
        if (current.tool === 'brush' || current.tool === 'eraser') historyRef.current.push(current.before, gridRef.current);
        const canvas = canvasRef.current;
        if (canvas?.hasPointerCapture(current.id)) canvas.releasePointerCapture(current.id);
        setPanning(false);
        syncHistory();
    }, [syncHistory]);

    const publish = useCallback((next: PixelGrid, message?: string) => {
        const changedSize = next.width !== gridRef.current.width || next.height !== gridRef.current.height;
        gridRef.current = next;
        setGrid(next);
        cursorRef.current = [Math.min(cursorRef.current[0], next.width - 1), Math.min(cursorRef.current[1], next.height - 1)];
        setCursor(cursorRef.current);
        setWidth(String(next.width)); setHeight(String(next.height));
        if (changedSize) {
            setZoom('fit');
            if (viewportRef.current) viewportRef.current.scrollLeft = viewportRef.current.scrollTop = 0;
        }
        syncHistory();
        if (message) setStatus({ text: message, error: false });
    }, [syncHistory]);

    const commit = useCallback((next: PixelGrid, message: string) => {
        finishStroke();
        historyRef.current.push(gridRef.current, next);
        publish(next, message);
    }, [finishStroke, publish]);

    const action = useCallback((callback: () => void) => {
        if (busyRef.current || cropDialogRef.current || localeRecoveryPendingRef.current || !localeReadyRef.current) return;
        finishStroke();
        try { callback(); } catch (error) { setStatus({ text: pixelGridErrorMessage(error, locale), error: true }); }
    }, [finishStroke, locale]);

    const undo = useCallback((redo = false) => action(() => {
        const next = redo ? historyRef.current.redo(gridRef.current) : historyRef.current.undo(gridRef.current);
        if (next) publish(next, redo ? text.redone : text.undone);
    }), [action, publish, text]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        try { drawGrid(canvas, grid, scale, showGrid, focused && tool !== 'pan' ? cursor : undefined); }
        catch (error) {
            // Report browser drawing failures without throwing out the workspace.
            // Cancel the queued report if a newer render or unmount supersedes it.
            const timer = window.setTimeout(() => {
                if (mountedRef.current) setStatus({ text: pixelGridErrorMessage(error, locale), error: true });
            }, 0);
            return () => window.clearTimeout(timer);
        }
    }, [grid, scale, showGrid, focused, tool, cursor, locale]);

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const measure = () => setViewportSize({ width: viewport.clientWidth, height: viewport.clientHeight });
        const observer = new ResizeObserver(measure);
        observer.observe(viewport);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const viewport = viewportRef.current, canvas = canvasRef.current;
        if (!viewport || !canvas || zoom === 'fit') return;
        const cellSize = Number(zoom);
        const canvasBounds = canvas.getBoundingClientRect(), viewportBounds = viewport.getBoundingClientRect();
        viewport.scrollLeft += canvasBounds.left - viewportBounds.left + (cursorRef.current[0] + .5) * cellSize - viewport.clientWidth / 2;
        viewport.scrollTop += canvasBounds.top - viewportBounds.top + (cursorRef.current[1] + .5) * cellSize - viewport.clientHeight / 2;
    }, [zoom]);

    useEffect(() => {
        mountedRef.current = true;
        const activeDownloads = downloads.current;
        const sequence = taskId;
        const beforeUnload = (event: BeforeUnloadEvent) => {
            if ((dirtyRef.current || busyRef.current || localeRecoveryPendingRef.current) && !allowUnload.current) { event.preventDefault(); event.returnValue = ''; }
        };
        // A document capture listener sees the surrounding layout's Next Links before
        // their client-router handlers. Confirmed exits use a real navigation so the
        // workspace does not need to inject state into the shared site layout.
        const navigate = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (!dirtyRef.current && !busyRef.current && !localeRecoveryPendingRef.current && !cropDialogRef.current)) return;
            const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
            if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
            const destination = new URL(anchor.href, location.href);
            if (!['http:', 'https:'].includes(destination.protocol)) return;
            if (anchor.hasAttribute('data-locale-navigation') && isPixelLocaleNavigation(location.href, destination.href)) return;
            if (destination.origin === location.origin && destination.pathname === location.pathname && destination.search === location.search) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            if (cropDialogRef.current) return;
            if (localeRecoveryPendingRef.current) { setStatus({ text: text.languageRestoreFailed, error: true }); return; }
            if (busyRef.current) { setStatus({ text: text.languageBusy, error: true }); return; }
            finishStroke();
            if (window.confirm(text.leave)) {
                allowUnload.current = true;
                window.location.assign(destination.href);
            }
        };
        const keyboard = (event: globalThis.KeyboardEvent) => {
            if (beadDialogRef.current || cropDialogRef.current || busyRef.current || localeRecoveryPendingRef.current || !(event.ctrlKey || event.metaKey) || event.altKey) return;
            if (event.target instanceof Element && event.target.closest('input,select,textarea,[contenteditable="true"]')) return;
            if (event.key.toLowerCase() === 'z') { event.preventDefault(); undo(event.shiftKey); }
            else if (event.key.toLowerCase() === 'y') { event.preventDefault(); undo(true); }
        };
        const blur = () => { if (!strokeRef.current || practiceProtectedStroke.current !== strokeRef.current) finishStroke(); };
        const pageShow = () => { allowUnload.current = false; };
        window.addEventListener('beforeunload', beforeUnload);
        window.addEventListener('blur', blur);
        window.addEventListener('pageshow', pageShow);
        document.addEventListener('click', navigate, true);
        document.addEventListener('keydown', keyboard);
        return () => {
            mountedRef.current = false;
            sequence.current++;
            beadController.current?.abort();
            practiceController.current?.abort();
            if (practiceFocusFrame.current !== null) window.cancelAnimationFrame(practiceFocusFrame.current);
            busyRef.current = false;
            strokeRef.current = null;
            practiceProtectedStroke.current = null;
            sourceRef.current = null;
            window.removeEventListener('beforeunload', beforeUnload);
            window.removeEventListener('blur', blur);
            window.removeEventListener('pageshow', pageShow);
            document.removeEventListener('click', navigate, true);
            document.removeEventListener('keydown', keyboard);
            for (const [url, timer] of activeDownloads) { window.clearTimeout(timer); URL.revokeObjectURL(url); }
            activeDownloads.clear();
        };
    }, [finishStroke, undo, text]);

    const applyLocaleSnapshot = useCallback((snapshot: PixelLocaleSnapshot | null) => {
        if (snapshot) {
            gridRef.current = snapshot.grid; savedRef.current = snapshot.saved;
            sourceRef.current = snapshot.source; cursorRef.current = snapshot.cursor;
            sourceCropRef.current = snapshot.sourceCrop ?? null; setSourceCrop(sourceCropRef.current);
            historyRef.current.restore(snapshot.history);
            setGrid(snapshot.grid); setCursor(snapshot.cursor);
            setWidth(snapshot.width); setHeight(snapshot.height); setMode(snapshot.mode);
            setTool(snapshot.tool); setColor(snapshot.color); setAlpha(snapshot.alpha);
            setZoom(snapshot.zoom); setShowGrid(snapshot.showGrid); setColorLimit(snapshot.colorLimit);
            setExportScale(snapshot.exportScale); setSettingsExpanded(snapshot.settingsExpanded);
            setSourceInfo(snapshot.source ? { name: snapshot.source.name, width: snapshot.source.width, height: snapshot.source.height } : null);
            syncHistory();
            setStatus({ text: text.languageRestored, error: false });
        }
        localeRecoveryPendingRef.current = false; setLocaleRecoveryPending(false);
        localeReadyRef.current = true;
    }, [syncHistory, text.languageRestored]);

    const protectLocaleRecovery = useCallback(() => {
        largeLocaleRestoreRef.current = null;
        busyRef.current = false; setBusy(false);
        localeReadyRef.current = false;
        localeRecoveryPendingRef.current = true; setLocaleRecoveryPending(true);
        setStatus({ text: text.languageRestoreFailed, error: true });
    }, [text.languageRestoreFailed]);

    const restoreLocale = useCallback(() => {
        if ((largeLocaleRestoreRef.current || beadReturnPromise.current) && busyRef.current) return;
        try {
            if (!beadReturnDone.current && isPixelBeadReturn(window.location.href)) {
                const returnUrl = window.location.href;
                localeReadyRef.current = false;
                localeRecoveryPendingRef.current = true; setLocaleRecoveryPending(true);
                busyRef.current = true; setBusy(true); setBeadReturnPending(true);
                setStatus({ text: beadText.returnRestoring, error: false });
                beadReturnPromise.current ??= readPixelBeadReturn(returnUrl, window.sessionStorage);
                void beadReturnPromise.current.then(snapshot => {
                    if (!mountedRef.current) return;
                    if (!snapshot) throw new Error('Missing pixel return drawing');
                    beadReturnDone.current = true;
                    busyRef.current = false; setBusy(false); setBeadReturnPending(false);
                    localeRestoreRef.current = snapshot;
                    applyLocaleSnapshot(snapshot);
                    setStatus({ text: beadText.returnRestored, error: false });
                    window.history.replaceState(null, '', clearPixelBeadReturnQuery(returnUrl));
                    void finishPixelBeadReturn(returnUrl, window.sessionStorage).catch(() => { /* Restored drawing is already safe in memory. */ });
                }).catch(() => {
                    if (!mountedRef.current) return;
                    beadReturnPromise.current = null;
                    protectLocaleRecovery();
                    setStatus({ text: beadText.returnFailed, error: true });
                });
                return;
            }
            // Probe again on retry: a failed read may conceal either supported
            // version, so pending recovery alone must not force the large path.
            if (hasLargePixelLocaleSnapshot(window.sessionStorage) || largeLocaleRestoreRef.current) {
                localeReadyRef.current = false;
                localeRecoveryPendingRef.current = true; setLocaleRecoveryPending(true);
                busyRef.current = true; setBusy(true);
                setStatus({ text: text.languageRestoring, error: false });
                largeLocaleRestoreRef.current ??= consumeLargePixelLocaleSnapshot(window.location.href, window.sessionStorage);
                void largeLocaleRestoreRef.current.then(snapshot => {
                    if (!mountedRef.current) return;
                    busyRef.current = false; setBusy(false);
                    if (snapshot) {
                        localeRestoreRef.current = snapshot;
                        applyLocaleSnapshot(snapshot);
                        return;
                    }
                    // A read can fail while the full workspace is still saved.
                    // Keep the canvas protected and allow a fresh attempt instead
                    // of caching a failed promise or overwriting it with a blank.
                    largeLocaleRestoreRef.current = null;
                    try {
                        if (hasLargePixelLocaleSnapshot(window.sessionStorage)) {
                            protectLocaleRecovery();
                        } else {
                            localeRestoreRef.current = consumePixelLocaleSnapshot(window.location.href, window.sessionStorage);
                            applyLocaleSnapshot(localeRestoreRef.current);
                            if (!localeRestoreRef.current) setStatus({ text: text.languageRestoreUnavailable, error: true });
                        }
                    } catch {
                        protectLocaleRecovery();
                    }
                }, () => {
                    if (!mountedRef.current) return;
                    protectLocaleRecovery();
                });
                return;
            }
            if (localeRestoreRef.current === undefined || localeRecoveryPendingRef.current) {
                localeRestoreRef.current = consumePixelLocaleSnapshot(window.location.href, window.sessionStorage);
            }
        } catch {
            protectLocaleRecovery();
            if (isPixelBeadReturn(window.location.href)) setStatus({ text: beadText.returnFailed, error: true });
            return;
        }
        applyLocaleSnapshot(localeRestoreRef.current ?? null);
    }, [applyLocaleSnapshot, protectLocaleRecovery, text.languageRestoring, text.languageRestoreUnavailable, beadText.returnRestoring, beadText.returnRestored, beadText.returnFailed]);

    useEffect(() => { restoreLocale(); }, [restoreLocale]);

    const handleLocaleNavigation = useEffectEvent((event: Event) => {
            const detail = (event as CustomEvent<LocaleNavigationDetail>).detail;
            if (!detail?.href || !isPixelLocaleNavigation(window.location.href, detail.href)) return;
            if (!localeReadyRef.current || busyRef.current || cropDialogRef.current) {
                event.preventDefault();
                setStatus({ text: localeRecoveryPendingRef.current ? text.languageRestoreFailed : text.languageBusy, error: true });
                return;
            }
            try {
                finishStroke();
                const snapshot: PixelLocaleSnapshot = {
                    grid: gridRef.current, saved: savedRef.current, source: sourceRef.current, sourceCrop: sourceCropRef.current,
                    history: historyRef.current.snapshot(), width, height, mode, tool, color, alpha,
                    zoom, showGrid, colorLimit, exportScale, cursor: cursorRef.current, settingsExpanded,
                };
                if (savePixelLocaleSnapshot(hasPixelLocaleWork(snapshot, initialSide, converter) ? snapshot : null, detail.href, window.sessionStorage)) {
                    allowUnload.current = true;
                    return;
                }
                event.preventDefault();
                void task(text.languageSaving, async current => {
                    const saved = await saveLargePixelLocaleSnapshot(snapshot, detail.href, window.sessionStorage);
                    if (!current()) return;
                    if (!saved) { setStatus({ text: text.languageFailed, error: true }); return; }
                    allowUnload.current = true;
                    window.location.assign(detail.href);
                });
                return;
            } catch { /* Browser storage can be blocked before its methods are available. */ }
            event.preventDefault();
            setStatus({ text: text.languageFailed, error: true });
    });

    useEffect(() => {
        const navigate = (event: Event) => handleLocaleNavigation(event);
        window.addEventListener(LOCALE_NAVIGATION_EVENT, navigate);
        return () => window.removeEventListener(LOCALE_NAVIGATION_EVENT, navigate);
    }, []);

    function paintColor(): Color {
        return [parseInt(color.slice(1, 3), 16), parseInt(color.slice(3, 5), 16), parseInt(color.slice(5, 7), 16), alpha];
    }

    function point(event: PointerEvent<HTMLCanvasElement>): PixelPoint | null {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width, y = (event.clientY - rect.top) / rect.height;
        if (x < 0 || x >= 1 || y < 0 || y >= 1) return null;
        return [Math.floor(x * gridRef.current.width), Math.floor(y * gridRef.current.height)];
    }

    function paint(from: PixelPoint, to: PixelPoint, rgba: Color) {
        // Each render receives its own pixel snapshot; the history still records a
        // whole pointer stroke once rather than one entry per pointermove.
        const next = createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels);
        paintLine(next, from, to, rgba);
        gridRef.current = next;
        setGrid(next);
        cursorRef.current = to; setCursor(to);
        dirtyRef.current = !gridsEqual(next, savedRef.current); setDirty(dirtyRef.current);
    }

    function fill(cell: PixelPoint) {
        const next = createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels);
        const changed = floodFill(next, cell[0], cell[1], paintColor());
        if (changed) {
            // Commit here rather than pointer-up: one click is one complete operation.
            historyRef.current.push(gridRef.current, next);
            gridRef.current = next; setGrid(next); syncHistory();
            setStatus({ text: text.filled(changed), error: false });
        } else setStatus({ text: text.fillUnchanged, error: false });
    }

    function pick(cell: PixelPoint) {
        const rgba = readPixel(gridRef.current, cell[0], cell[1]);
        if (!rgba) return;
        const hex = `#${rgba.slice(0, 3).map(value => value.toString(16).padStart(2, '0')).join('')}`;
        setColor(hex); setAlpha(rgba[3]);
        setStatus({ text: text.picked(hex, rgba[3]), error: false });
    }

    function pointerDown(event: PointerEvent<HTMLCanvasElement>) {
        if (busyRef.current || cropDialogRef.current || localeRecoveryPendingRef.current || !localeReadyRef.current || event.button !== 0 || event.isPrimary === false) return;
        // A cancelled example can retain an unfinished stroke after the browser
        // loses capture. The next real gesture settles it once before drawing.
        if (strokeRef.current && practiceProtectedStroke.current === strokeRef.current && !event.currentTarget.hasPointerCapture(strokeRef.current.id)) finishStroke();
        if (strokeRef.current) return;
        const cell = point(event), viewport = viewportRef.current;
        if (!cell || !viewport) return;
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        event.currentTarget.setPointerCapture(event.pointerId);
        if (tool === 'pan') {
            strokeRef.current = { id: event.pointerId, tool, start: [event.clientX, event.clientY], scroll: [viewport.scrollLeft, viewport.scrollTop] };
            setPanning(true);
        } else if (tool === 'fill' || tool === 'picker') {
            cursorRef.current = cell; setCursor(cell);
            strokeRef.current = { id: event.pointerId, tool };
            if (tool === 'fill') fill(cell);
            else pick(cell);
        } else {
            const rgba: Color = tool === 'eraser' ? [0, 0, 0, 0] : paintColor();
            strokeRef.current = { id: event.pointerId, tool, last: cell, color: rgba, before: createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels) };
            paint(cell, cell, rgba);
        }
    }

    function pointerMove(event: PointerEvent<HTMLCanvasElement>) {
        const stroke = strokeRef.current;
        if (busyRef.current || cropDialogRef.current || localeRecoveryPendingRef.current || !stroke || stroke.id !== event.pointerId) return;
        if (practiceProtectedStroke.current === stroke && !event.currentTarget.hasPointerCapture(stroke.id)) return;
        event.preventDefault();
        if (stroke.tool === 'pan') {
            const viewport = viewportRef.current;
            if (viewport) {
                viewport.scrollLeft = stroke.scroll[0] + stroke.start[0] - event.clientX;
                viewport.scrollTop = stroke.scroll[1] + stroke.start[1] - event.clientY;
            }
        } else if (stroke.tool === 'brush' || stroke.tool === 'eraser') {
            const next = point(event);
            if (next) paint(stroke.last ?? next, next, stroke.color);
            stroke.last = next;
        }
    }

    function keyboard(event: KeyboardEvent<HTMLCanvasElement>) {
        if (busyRef.current || cropDialogRef.current || localeRecoveryPendingRef.current || !localeReadyRef.current || event.ctrlKey || event.metaKey || event.altKey || event.nativeEvent?.isComposing || event.target !== event.currentTarget) return;
        const key = event.key.toLowerCase();
        const selectedTool = Object.hasOwn(TOOL_KEYS, key) ? TOOL_KEYS[key] : undefined;
        if (selectedTool) {
            event.preventDefault(); finishStroke(); setTool(selectedTool);
            return;
        }
        const move = Object.hasOwn(MOVES, event.key) ? MOVES[event.key] : undefined;
        if (tool === 'pan') {
            if (move && viewportRef.current) { event.preventDefault(); viewportRef.current.scrollLeft += move[0] * 64; viewportRef.current.scrollTop += move[1] * 64; }
            return;
        }
        if (move) {
            event.preventDefault();
            cursorRef.current = [Math.max(0, Math.min(gridRef.current.width - 1, cursorRef.current[0] + move[0])), Math.max(0, Math.min(gridRef.current.height - 1, cursorRef.current[1] + move[1]))];
            setCursor(cursorRef.current);
            const viewport = viewportRef.current, canvas = canvasRef.current;
            if (viewport && canvas) {
                const viewBounds = viewport.getBoundingClientRect(), canvasBounds = canvas.getBoundingClientRect();
                const left = canvasBounds.left + cursorRef.current[0] * scale, top = canvasBounds.top + cursorRef.current[1] * scale;
                if (left < viewBounds.left + 4) viewport.scrollLeft -= viewBounds.left + 4 - left;
                else if (left + scale > viewBounds.right - 4) viewport.scrollLeft += left + scale - viewBounds.right + 4;
                if (top < viewBounds.top + 4) viewport.scrollTop -= viewBounds.top + 4 - top;
                else if (top + scale > viewBounds.bottom - 4) viewport.scrollTop += top + scale - viewBounds.bottom + 4;
            }
        } else if ([' ', 'Enter', 'Delete', 'Backspace'].includes(event.key)) {
            event.preventDefault(); finishStroke();
            if (!['Delete', 'Backspace'].includes(event.key)) {
                if (tool === 'picker') { pick(cursorRef.current); return; }
                if (tool === 'fill') { fill(cursorRef.current); return; }
            }
            const before = createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels);
            paint(cursorRef.current, cursorRef.current, ['Delete', 'Backspace'].includes(event.key) || tool === 'eraser' ? [0, 0, 0, 0] : paintColor());
            historyRef.current.push(before, gridRef.current); syncHistory();
        }
    }

    function newCanvas(w = Number(width), h = Number(height)) {
        action(() => commit(createGrid(w, h), text.created(w, h)));
    }

    function resize(fromSource = false) {
        action(() => {
            const target = dimensions(Number(width), Number(height));
            const source = fromSource ? sourceRef.current : gridRef.current;
            if (!source) return;
            const resized = resizeImage(fromSource ? cropPixelSource(source, sourceCropRef.current) : source, target.width, target.height, mode);
            const next = fromSource ? reducePixelGridColors(resized, colorLimit) : resized;
            commit(next, fromSource ? text.converted(next.width, next.height, countVisibleColors(next)) : text.resized(false, target.width, target.height, mode));
        });
    }

    function detailSize(side: number) {
        action(() => {
            const source = sourceRef.current;
            const next = source ? reducePixelGridColors(resizeImage(cropPixelSource(source, sourceCropRef.current), side, side, mode), colorLimit) : createGrid(side, side);
            commit(next, source ? text.converted(side, side, countVisibleColors(next)) : text.created(side, side));
        });
    }

    function applyColorLimit() {
        action(() => {
            const next = reducePixelGridColors(gridRef.current, colorLimit);
            commit(next, text.reduced(countVisibleColors(next)));
        });
    }

    function download(blob: Blob, name: string) {
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        try {
            anchor.href = url; anchor.download = name;
            document.body.append(anchor); anchor.click();
        } finally {
            anchor.remove();
            const timer = window.setTimeout(() => { URL.revokeObjectURL(url); downloads.current.delete(url); }, 1000);
            downloads.current.set(url, timer);
        }
    }

    async function task(message: string, callback: (current: () => boolean) => Promise<void>, finishCurrentStroke = true) {
        if (busyRef.current || cropDialogRef.current || localeRecoveryPendingRef.current || !localeReadyRef.current) return;
        if (finishCurrentStroke) finishStroke();
        busyRef.current = true; setBusy(true);
        setStatus({ text: message, error: false });
        const id = ++taskId.current;
        const current = () => mountedRef.current && taskId.current === id;
        try { await callback(current); }
        catch (error) { if (current()) setStatus({ text: pixelGridErrorMessage(error, locale), error: true }); }
        finally { if (current()) { busyRef.current = false; setBusy(false); syncHistory(); } }
    }

    function closeBeadDialog() {
        beadController.current?.abort();
        beadController.current = null;
        taskId.current++;
        busyRef.current = false; setBusy(false);
        beadDialogRef.current = false; setBeadDialog(false); setBeadError(null);
    }

    function prepareBeadPattern(paletteId: string) {
        setBeadError(null);
        void task(beadText.preparing, async current => {
            const controller = new AbortController(); beadController.current = controller;
            const snapshot: PixelLocaleSnapshot = {
                grid: gridRef.current, saved: savedRef.current, source: sourceRef.current, sourceCrop: sourceCropRef.current,
                history: historyRef.current.snapshot(), width, height, mode, tool, color, alpha,
                zoom, showGrid, colorLimit, exportScale, cursor: cursorRef.current, settingsExpanded,
            };
            try {
                const [{ convertPixelGridToBeads }, { getPaletteOption, parsePaletteCsv }, { applyFreshPaletteDefaults }] = await Promise.all([
                    import('@/lib/pixel-grid/bead-conversion'), import('@/lib/editor/config'), import('@/lib/editor/palette-defaults'),
                ]);
                if (!current()) return;
                const option = getPaletteOption(paletteId);
                if (!option) throw new Error('Invalid bead brand');
                const response = await fetch(`/palettes/${option.file}`, { signal: controller.signal });
                if (!response.ok) throw new Error('Bead brand unavailable');
                const palette = applyFreshPaletteDefaults(paletteId, parsePaletteCsv(await response.text(), option));
                if (!current()) return;
                const { draft } = await convertPixelGridToBeads({ grid: snapshot.grid, paletteId, palette }, { signal: controller.signal });
                if (!current()) return;
                const transfer = await savePixelBeadTransfer(snapshot, draft, window.location.href, localeRoutes[locale].editor, window.sessionStorage, { signal: controller.signal });
                if (!current()) { await finishPixelBeadReturn(transfer.returnHref, window.sessionStorage).catch(() => {}); return; }
                // Back returns to the recoverable pixel workspace, in this same tab.
                window.history.replaceState(null, '', transfer.returnHref);
                allowUnload.current = true;
                window.location.assign(transfer.editorHref);
            } catch {
                if (current() && !controller.signal.aborted) {
                    allowUnload.current = false;
                    setBeadError(beadText.transferFailed);
                    setStatus({ text: beadText.transferFailed, error: true });
                }
                if (controller.signal.aborted) return;
            } finally { if (beadController.current === controller) beadController.current = null; }
        });
    }

    function importImage(file?: File) {
        if (!file) return;
        void task(text.importing, async current => {
            const target = dimensions(Number(width), Number(height));
            if (file.size > LIMITS.maxImageBytes) throw new PixelGridUiError('imageTooLarge');
            if (typeof createImageBitmap !== 'function') throw new PixelGridUiError('importUnavailable');
            const data = await file.arrayBuffer();
            if (!current()) return;
            inspectImage(data, file.type);
            let bitmap: ImageBitmap | undefined;
            let sourceCanvas: HTMLCanvasElement | undefined;
            try {
                try { bitmap = await createImageBitmap(file); }
                catch { throw new PixelGridUiError('decodeFailed'); }
                if (!current()) return;
                if (bitmap.width > LIMITS.maxImageSide || bitmap.height > LIMITS.maxImageSide || bitmap.width * bitmap.height > LIMITS.maxImagePixels) throw new PixelGridUiError('decodedTooLarge');
                sourceCanvas = document.createElement('canvas');
                sourceCanvas.width = bitmap.width; sourceCanvas.height = bitmap.height;
                const context = sourceCanvas.getContext('2d', { willReadFrequently: true });
                if (!context) throw new PixelGridUiError('importContextUnavailable');
                context.drawImage(bitmap, 0, 0);
                const source: SourceImage = { width: bitmap.width, height: bitmap.height, pixels: context.getImageData(0, 0, bitmap.width, bitmap.height).data, name: file.name };
                const resized = resizeImage(source, target.width, target.height, mode);
                const next = reducePixelGridColors(resized, colorLimit);
                commit(next, text.imported(file.name, source.width, source.height, target.width, target.height, mode));
                sourceRef.current = source;
                sourceCropRef.current = null; setSourceCrop(null);
                setSourceInfo({ name: source.name, width: source.width, height: source.height });
            } finally {
                bitmap?.close();
                if (sourceCanvas) sourceCanvas.width = sourceCanvas.height = 0;
            }
        }, false);
    }

    function startPractice(id: PixelPracticeId) {
        // The examples sit outside the workspace's inert modal content. Check the
        // live refs as well as the buttons' rendered availability.
        if (beadDialogRef.current || busyRef.current || cropDialogRef.current || localeRecoveryPendingRef.current || !localeReadyRef.current || !mountedRef.current) return;
        if (practiceFocusFrame.current !== null) {
            window.cancelAnimationFrame(practiceFocusFrame.current);
            practiceFocusFrame.current = null;
        }
        practiceProtectedStroke.current = strokeRef.current;
        let opened = false;
        let isCurrent = () => false;
        void task(practiceText.loading, async current => {
            isCurrent = current;
            const controller = new AbortController();
            practiceController.current = controller;
            const timeout = window.setTimeout(() => controller.abort(), 15_000);
            try {
                const result = await openPixelPractice(id, {
                    signal: controller.signal, current, fetch: window.fetch.bind(window), decode: decodePixelPracticeImage, converter,
                    needsConfirmation: () => dirtyRef.current || strokeRef.current !== null || hasPixelLocaleWork({
                        grid: gridRef.current, saved: savedRef.current, source: sourceRef.current, sourceCrop: sourceCropRef.current,
                        history: historyRef.current.snapshot(), width, height, mode, tool, color, alpha,
                        zoom, showGrid, colorLimit, exportScale, cursor: cursorRef.current, settingsExpanded,
                    }, initialSide, converter),
                    confirm: () => window.confirm(practiceText.replace),
                    commit: snapshot => {
                        // No old stroke, source, settings or history changes until
                        // preparation and the replacement confirmation succeed.
                        const stroke = strokeRef.current;
                        strokeRef.current = null;
                        practiceProtectedStroke.current = null;
                        if (stroke && canvasRef.current?.hasPointerCapture(stroke.id)) canvasRef.current.releasePointerCapture(stroke.id);
                        setPanning(false);
                        applyLocaleSnapshot(snapshot);
                        if (viewportRef.current) viewportRef.current.scrollLeft = viewportRef.current.scrollTop = 0;
                        setStatus({ text: practiceText.loaded, error: false });
                        opened = true;
                    },
                });
                if (current() && result === 'cancelled') setStatus({ text: practiceText.cancelled, error: false });
            } catch {
                if (current()) setStatus({ text: practiceText.failed, error: true });
            } finally {
                window.clearTimeout(timeout);
                if (practiceController.current === controller) practiceController.current = null;
            }
        }, false).then(() => {
            if (!opened || !isCurrent()) return;
            practiceFocusFrame.current = window.requestAnimationFrame(() => {
                practiceFocusFrame.current = null;
                if (!isCurrent() || beadDialogRef.current || cropDialogRef.current || busyRef.current || localeRecoveryPendingRef.current) return;
                const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
                workspaceRef.current?.scrollIntoView({ behavior, block: 'start' });
                canvasRef.current?.focus({ preventScroll: true });
            });
        });
    }

    usePixelPracticeRegistration(startPractice, !locked && !beadDialog);

    function importProject(file?: File) {
        if (!file) return;
        void task(text.opening, async current => {
            if (file.size > MAX_PIXEL_WORKSPACE_PROJECT_BYTES) throw new PixelGridError('WORKSPACE_TOO_LARGE');
            const contents = await file.text();
            if (!current()) return;
            let header: unknown;
            try { header = JSON.parse(contents); }
            catch { throw new PixelGridError('PROJECT_INVALID_JSON'); }
            if (header && typeof header === 'object' && 'format' in header && header.format === PIXEL_WORKSPACE_PROJECT_FORMAT) {
                // Validate the entire file before replacing any drawing or settings.
                const workspace = parsePixelWorkspaceProject(contents);
                for (const value of [workspace.snapshot.width, workspace.snapshot.height]) {
                    const input = document.createElement('input');
                    input.type = 'number';
                    input.value = value;
                    if (input.value !== value) throw new PixelGridError('WORKSPACE_INVALID');
                }
                const previous: PixelLocaleSnapshot = {
                    grid: gridRef.current, saved: savedRef.current, source: sourceRef.current, sourceCrop: sourceCropRef.current,
                    history: historyRef.current.snapshot(), width, height, mode, tool, color, alpha,
                    zoom, showGrid, colorLimit, exportScale, cursor: cursorRef.current, settingsExpanded,
                };
                if (hasPixelLocaleWork(previous, initialSide, converter) && !window.confirm(text.replaceWorkspace)) {
                    setStatus({ text: text.workspaceCancelled, error: false });
                    return;
                }
                if (!current()) return;
                // The accepted complete workspace replaces all old history.
                // Failed/cancelled reads must not finish an old active stroke.
                const stroke = strokeRef.current;
                strokeRef.current = null;
                practiceProtectedStroke.current = null;
                if (stroke && canvasRef.current?.hasPointerCapture(stroke.id)) canvasRef.current.releasePointerCapture(stroke.id);
                setPanning(false);
                applyLocaleSnapshot(workspace.snapshot);
                setPixelGridPrintPreferences(workspace.print);
                setStatus({ text: text.workspaceOpened(file.name), error: false });
                return;
            }
            const next = parseProject(contents);
            commit(next, text.opened(file.name, next.width, next.height));
            sourceRef.current = null;
            sourceCropRef.current = null; setSourceCrop(null);
            setSourceInfo(null);
            savedRef.current = createGrid(next.width, next.height, next.pixels);
            syncHistory();
        }, false);
    }

    function savePng(withGrid = false) {
        void task(withGrid ? text.exportingGrid : text.exportingOriginal, async current => {
            const snapshot = createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels);
            let blob: Blob;
            if (withGrid) {
                const output = document.createElement('canvas');
                try {
                    drawGrid(output, snapshot, 16, true);
                    blob = await new Promise<Blob>((resolve, reject) => output.toBlob(value => value ? resolve(value) : reject(new PixelGridUiError('gridExportFailed')), 'image/png'));
                } finally { output.width = output.height = 0; }
            } else {
                const data = await encodePng(snapshot);
                blob = new Blob([data], { type: 'image/png' });
            }
            if (!current()) return;
            download(blob, withGrid ? `grid-${snapshot.width}x${snapshot.height}-16x.png` : `pixel-${snapshot.width}x${snapshot.height}.png`);
            trackPixelGridExport({ format: withGrid ? 'grid_png' : 'png' });
            setStatus({ text: withGrid ? text.exportedGrid(snapshot.width * 16, snapshot.height * 16) : text.exportedOriginal(snapshot.width, snapshot.height), error: false });
        });
    }

    function saveScaledPng() {
        void task(text.exportingScaled, async current => {
            const snapshot = createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels);
            const scale = exportScale;
            const bytes = await encodeScaledPng(snapshot, scale);
            const blob = new Blob([bytes], { type: 'image/png' });
            if (!current()) return;
            download(blob, `pixel-${snapshot.width}x${snapshot.height}-${scale}x.png`);
            trackPixelGridExport({ format: 'png' });
            setStatus({ text: text.exportedScaled(snapshot.width * scale, snapshot.height * scale), error: false });
        });
    }

    function saveProject() {
        action(() => {
            const snapshot = createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels);
            download(new Blob([serializeProject(snapshot)], { type: 'application/json' }), `pixel-${snapshot.width}x${snapshot.height}.pixel-grid.json`);
            trackPixelGridExport({ format: 'project' });
            savedRef.current = snapshot; syncHistory();
            setStatus({ text: text.exportedProject, error: false });
        });
    }

    function saveWorkspace() {
        action(() => {
            const checkpoint = createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels);
            const snapshot: PixelLocaleSnapshot = {
                grid: checkpoint, saved: checkpoint, source: sourceRef.current, sourceCrop: sourceCropRef.current,
                history: historyRef.current.snapshot(), width, height, mode, tool, color, alpha,
                zoom, showGrid, colorLimit, exportScale, cursor: cursorRef.current, settingsExpanded,
            };
            const contents = serializePixelWorkspaceProject(snapshot, getPixelGridPrintPreferences());
            download(new Blob([contents], { type: 'application/json' }), `pixel-${checkpoint.width}x${checkpoint.height}.pixel-workspace.json`);
            trackPixelGridExport({ format: 'project' });
            savedRef.current = checkpoint;
            syncHistory();
            setStatus({ text: text.exportedWorkspace, error: false });
        });
    }

    function savePdf() {
        void task(printText.preparing, async current => {
            // Snapshot before loading code/fonts, so export never reads a later mutable drawing.
            const snapshot = createGrid(gridRef.current.width, gridRef.current.height, gridRef.current.pixels);
            const preferences = getPixelGridPrintPreferences();
            try {
                const { createPixelGridPdf } = await import('@/lib/pixel-grid/pdf');
                if (!current()) return;
                let japaneseFontBase64: string | undefined;
                if (locale === 'ja') {
                    const { loadJapaneseExportFont } = await import('@/lib/core/printer/pdf/japanese-font');
                    if (!current()) return;
                    japaneseFontBase64 = await loadJapaneseExportFont();
                    if (!current()) return;
                }
                const bytes = await createPixelGridPdf(snapshot, { ...preferences, locale, japaneseFontBase64 });
                if (!current()) return;
                download(new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }), `pixel-grid-${snapshot.width}x${snapshot.height}-${preferences.content}-${preferences.paper}-${preferences.mode}.pdf`);
                trackPixelGridExport({ format: 'pdf' });
                setStatus({ text: printText.exported, error: false });
            } catch {
                if (current()) setStatus({ text: printText.failed, error: true });
            }
        });
    }

    const imageImport = (
        <section className={`${styles.panel} ${styles.converterImport}`} aria-labelledby="pixel-import-title">
            <h2 id="pixel-import-title">{text.converterTitle}</h2>
            <label htmlFor="pixel-image-file">{text.chooseImage}<input ref={imageFileRef} hidden={locale !== 'en'} id="pixel-image-file" type="file" accept="image/png,image/jpeg,image/webp" disabled={locked} onChange={event => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; importImage(file); }} /></label>
            {locale !== 'en' && <button className={styles.spaced} type="button" disabled={locked} onClick={() => imageFileRef.current?.click()} aria-describedby="pixel-import-title">{text.chooseFile}</button>}
            <p className={styles.hint}>{text.converterImportHelp}</p>
            <button className={styles.spaced} type="button" disabled={locked || !sourceInfo} onClick={() => action(() => {
                if (!sourceRef.current) return;
                cropDialogRef.current = true; setCropSource(sourceRef.current);
            })}>{cropText.open}</button>
            {sourceInfo && <p className={styles.hint}>{sourceCrop ? cropText.summary(sourceCrop.x, sourceCrop.y, sourceCrop.width, sourceCrop.height) : cropText.wholeSummary}</p>}
            <div className={styles.detailChoices}>
                <p>{text.detail}</p>
                <div className={styles.buttons}>{[32, 64, 128].map(side => <button type="button" key={side} disabled={locked} onClick={() => detailSize(side)}>{text.detailButton(side)}</button>)}</div>
                <p className={styles.hint}>{text.detailHelp}</p>
            </div>
            <button className={styles.spaced} type="button" disabled={locked || !sourceInfo} onClick={() => resize(true)}>{text.reconvert}</button>
            <p className={styles.hint}>{sourceInfo ? text.converterLastImage(sourceInfo.name, sourceInfo.width, sourceInfo.height) : text.converterNoImage}</p>
        </section>
    );

    return (
        <div ref={workspaceRef} className={`${styles.workspace}${converter ? ` ${styles.converter}` : ''}`} id="pixel-grid-workspace" aria-busy={busy} lang={locale}>
            <div className="contents" inert={beadDialog || cropSource !== null}>
            {localeRecoveryPending && <section className={`${styles.panel} ${styles.converterImport}`} aria-label={text.languageRetry}>
                <p className={`${styles.status} ${status.error ? styles.error : ''}`} role="status" aria-live="polite" aria-atomic="true">{status.text}</p>
                <button type="button" disabled={busy} onClick={restoreLocale}>{beadReturnPending ? beadText.returnRetry : text.languageRetry}</button>
                {beadReturnPending && !busy && <button type="button" onClick={() => {
                    beadReturnDone.current = true; setBeadReturnPending(false);
                    window.history.replaceState(null, '', clearPixelBeadReturnQuery(window.location.href));
                    applyLocaleSnapshot(null);
                }}>{beadText.returnDiscard}</button>}
            </section>}
            {imageImport}
            <details className={styles.settingsDisclosure} open={settingsExpanded ?? isWideViewport}>
                <summary onClick={event => { event.preventDefault(); setSettingsExpanded(!(settingsExpanded ?? isWideViewport)); }}>{text.settings}</summary>
            <aside className={styles.settings} aria-label={text.settingsAria}>
                <section className={styles.panel} aria-labelledby="pixel-size-title">
                    <h2 id="pixel-size-title">{text.canvasSize}</h2>
                    {!converter && <div className={styles.buttons}>{([[16, 16], [32, 32], [24, 40]] as const).map(([w, h]) => <button type="button" key={`${w}x${h}`} disabled={locked} onClick={() => newCanvas(w, h)}>{text.newSize(w, h)}</button>)}</div>}
                    <div className={styles.dimensions}>
                        <label htmlFor="pixel-width">{text.width}<input id="pixel-width" type="number" min="1" max="128" step="1" value={width} disabled={locked} onChange={event => setWidth(event.target.value)} /></label>
                        <span aria-hidden="true">×</span>
                        <label htmlFor="pixel-height">{text.height}<input id="pixel-height" type="number" min="1" max="128" step="1" value={height} disabled={locked} onChange={event => setHeight(event.target.value)} /></label>
                    </div>
                    <label htmlFor="pixel-image-mode">{text.sizing}<select id="pixel-image-mode" value={mode} disabled={locked} onChange={event => setMode(event.target.value as ResizeMode)}><option value="fit">{text.fit}</option><option value="crop">{text.crop}</option><option value="stretch">{text.stretch}</option></select></label>
                    <div className={`${styles.buttons} ${styles.spaced}`}><button type="button" disabled={locked} onClick={() => resize()}>{text.resizeDrawing}</button><button type="button" disabled={locked} onClick={() => newCanvas()}>{text.newBlank}</button></div>
                    <p className={styles.hint}>{text.sizeHelp}</p>
                </section>
                <section className={styles.panel} aria-labelledby="pixel-colors-title">
                    <h2 id="pixel-colors-title">{text.colorLimit}</h2>
                    <label htmlFor="pixel-color-limit">{text.colorLimit}<select id="pixel-color-limit" value={colorLimit} disabled={locked} onChange={event => setColorLimit(event.target.value === 'original' ? 'original' : Number(event.target.value) as ColorLimit)}><option value="original">{text.originalColors}</option>{[8, 16, 32, 64].map(value => <option key={value} value={value}>{text.colors(value)}</option>)}</select></label>
                    <p className={styles.hint}>{text.colorHelp}</p>
                    <div className={`${styles.buttons} ${styles.spaced}`}><button type="button" disabled={locked || !sourceInfo} onClick={() => resize(true)}>{text.reconvert}</button><button type="button" disabled={locked || colorLimit === 'original'} onClick={applyColorLimit}>{text.reduceCurrent}</button></div>
                    <p className={styles.hint}>{text.converterLimitHelp}</p>
                </section>
            </aside>
            </details>
            <div className={styles.drawingColumn}>
                <section className={styles.panel} aria-labelledby="pixel-canvas-title">
                    <div className={styles.heading}><h2 id="pixel-canvas-title">{text.pixels(grid.width, grid.height)}</h2><span>{text.visiblePixels(nontransparent)} · {text.visibleColors(countVisibleColors(grid))}</span></div>
                    <div className={styles.drawingTools} aria-label={text.drawingTools}>
                        {(['brush', 'eraser', 'fill', 'picker', 'pan'] as const).map(id => <button type="button" key={id} aria-pressed={tool === id} disabled={locked} onClick={() => action(() => setTool(id))}>{text[id]}</button>)}
                        <div className={styles.historyButtons}>
                            <button className={styles.historyButton} type="button" aria-label={text.undo} title={text.undo} disabled={locked || !historyState.undo} onClick={() => undo()}><Undo2 size={20} aria-hidden="true" /></button><button className={styles.historyButton} type="button" aria-label={text.redo} title={text.redo} disabled={locked || !historyState.redo} onClick={() => undo(true)}><Redo2 size={20} aria-hidden="true" /></button>
                        </div>
                    </div>
                    <div className={styles.paintSettings}>
                        <label className={styles.color} htmlFor="pixel-color">{text.color}<input id="pixel-color" type="color" value={color} disabled={locked} onChange={event => setColor(event.target.value)} /></label>
                        <label className={styles.alpha} htmlFor="pixel-alpha">{text.alpha} <output>{text.number(alpha)} / 255</output><input id="pixel-alpha" type="range" min="0" max="255" step="1" value={alpha} disabled={locked} onChange={event => setAlpha(Number(event.target.value))} /></label>
                    </div>
                    <div className={styles.viewSettings}>
                        <label htmlFor="pixel-zoom">{text.zoom}<select id="pixel-zoom" value={zoom} disabled={locked} onChange={event => action(() => { const next = event.target.value as Zoom; setZoom(next); if (next === 'fit' && viewportRef.current) viewportRef.current.scrollLeft = viewportRef.current.scrollTop = 0; })}><option value="fit">{text.zoomFit}</option>{[4, 8, 16, 24, 32].map(value => <option key={value} value={value}>{value}×</option>)}</select></label>
                        <label className={styles.check} htmlFor="pixel-show-grid"><input id="pixel-show-grid" type="checkbox" checked={showGrid} disabled={locked} onChange={event => setShowGrid(event.target.checked)} />{text.grid}</label>
                        <button type="button" disabled={locked} onClick={() => action(() => commit(createGrid(gridRef.current.width, gridRef.current.height), text.cleared))}>{text.clear}</button>
                    </div>
                    <div ref={viewportRef} className={styles.viewport} aria-label={text.scrollArea}>
                        <div className={styles.stage}><canvas ref={canvasRef} width={grid.width * scale} height={grid.height * scale} tabIndex={locked ? -1 : 0} inert={locked} role="img" aria-label={text.canvasAria(grid.width, grid.height, cursor[0] + 1, cursor[1] + 1)} aria-describedby="pixel-canvas-help pixel-cursor" className={styles.canvas} style={{ width: grid.width * scale, height: grid.height * scale, cursor: tool === 'pan' ? panning ? 'grabbing' : 'grab' : 'crosshair' }} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={event => finishStroke(event.pointerId)} onPointerCancel={event => { if (practiceProtectedStroke.current !== strokeRef.current) finishStroke(event.pointerId); }} onLostPointerCapture={event => { if (practiceProtectedStroke.current !== strokeRef.current) finishStroke(event.pointerId); }} onKeyDown={keyboard} onFocus={() => setFocused(true)} onBlur={() => { if (practiceProtectedStroke.current !== strokeRef.current) finishStroke(); setFocused(false); }} /></div>
                    </div>
                    <p id="pixel-cursor" className={styles.hint}>{text.cursor(cursor[0] + 1, cursor[1] + 1, scale)}</p>
                    <p id="pixel-canvas-help" className={styles.hint}>{text.drawingHelp}</p>
                </section>
                {!localeRecoveryPending && <p className={`${styles.status} ${status.error ? styles.error : ''}`} role="status" aria-live="polite" aria-atomic="true">{status.text}</p>}
                <section className={styles.panel} aria-labelledby="pixel-save-title">
                    <div className={styles.heading}><h2 id="pixel-save-title">{text.saveTitle}</h2><span>{dirty ? text.dirty : text.saved}</span></div>
                    <div className={styles.scaledExport}>
                        <label htmlFor="pixel-export-scale">{text.exportScale}<select id="pixel-export-scale" value={exportScale} disabled={locked} onChange={event => setExportScale(Number(event.target.value) as 1 | 2 | 4 | 8 | 16)}>{[1, 2, 4, 8, 16].map(value => <option key={value} value={value}>{text.exportDimensions(grid.width, grid.height, value)}</option>)}</select></label>
                        <button className={converter ? styles.primary : undefined} type="button" disabled={locked} onClick={saveScaledPng}>{text.saveScaled}</button>
                        <p className={styles.hint}>{text.scaledHelp}</p>
                    </div>
                    <div className={styles.buttons}><button className={converter ? undefined : styles.primary} type="button" disabled={locked} onClick={() => savePng()}>{text.saveOriginal}</button><button type="button" disabled={locked} onClick={() => savePng(true)}>{text.saveGrid}</button><button type="button" disabled={locked} onClick={saveProject}>{text.saveProject}</button><button type="button" disabled={locked} onClick={saveWorkspace}>{text.saveWorkspace}</button></div>
                    <p className={styles.hint}>{text.exportHelp}</p>
                    <fieldset className={styles.printOptions} disabled={locked} aria-describedby="pixel-print-help pixel-print-layout-help">
                        <legend>{printText.title}</legend>
                        <div className={styles.printFields}>
                            <label htmlFor="pixel-print-content">{printText.content}<select id="pixel-print-content" value={printPreferences.content} onChange={event => setPixelGridPrintPreferences({ ...printPreferences, content: event.target.value })}><option value="artwork">{printText.artwork}</option><option value="blank">{printText.blank}</option></select></label>
                            <label htmlFor="pixel-print-paper">{printText.paper}<select id="pixel-print-paper" value={printPreferences.paper} onChange={event => setPixelGridPrintPreferences({ ...printPreferences, paper: event.target.value })}><option value="a4">A4</option><option value="letter">{printText.letter}</option></select></label>
                            <label htmlFor="pixel-print-mode">{printText.layout}<select id="pixel-print-mode" value={printPreferences.mode} onChange={event => setPixelGridPrintPreferences({ ...printPreferences, mode: event.target.value })}><option value="overview">{printText.overview}</option><option value="tiled">{printText.tiled}</option></select></label>
                        </div>
                        <p id="pixel-print-help" className={styles.hint}>{printText.help}</p>
                        <p id="pixel-print-layout-help" className={styles.hint}>{printText.layoutHelp}</p>
                        <button className={styles.spaced} type="button" disabled={locked} onClick={savePdf}>{printText.download}</button>
                    </fieldset>
                    <label className={styles.spaced} htmlFor="pixel-project-file">{text.openProject}<input ref={projectFileRef} hidden={locale !== 'en'} id="pixel-project-file" type="file" accept=".json,application/json" disabled={locked} onChange={event => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; importProject(file); }} /></label>
                    {locale !== 'en' && <button className={styles.spaced} type="button" disabled={locked} onClick={() => projectFileRef.current?.click()} aria-label={text.openProject}>{text.chooseFile}</button>}
                    <p className={styles.hint}>{text.projectHelp}</p>
                    <p className={styles.hint}>{text.converterProjectHelp}</p>
                </section>
                <section className={styles.panel} aria-label={beadText.open}>
                    <button type="button" disabled={locked} onClick={() => action(() => { setBeadError(null); beadDialogRef.current = true; setBeadDialog(true); })}>{beadText.open}</button>
                    <p className={styles.hint}>{beadText.returnSaved}</p>
                </section>
                <p className={styles.hint}>{text.processingHelp}</p>
            </div>
            </div>
            {beadDialog && <PixelBeadDialog locale={locale} width={grid.width} height={grid.height} busy={busy} error={beadError} onPrepare={prepareBeadPattern} onClose={closeBeadDialog} />}
            {cropSource && <PixelSourceCropDialog source={cropSource} initialCrop={sourceCrop} locale={locale}
                targetWidth={Number.isInteger(Number(width)) && Number(width) >= 1 && Number(width) <= 128 ? Number(width) : grid.width}
                targetHeight={Number.isInteger(Number(height)) && Number(height) >= 1 && Number(height) <= 128 ? Number(height) : grid.height}
                mode={mode} colorLimit={colorLimit}
                onCancel={() => { cropDialogRef.current = false; setCropSource(null); }}
                onApply={crop => {
                    if (!cropDialogRef.current || sourceRef.current !== cropSource) return;
                    const checked = validatePixelSourceCrop(crop, sourceRef.current);
                    sourceCropRef.current = checked; setSourceCrop(checked);
                    cropDialogRef.current = false; setCropSource(null);
                    setStatus({ text: cropText.applied, error: false });
                }} />}
        </div>
    );
}
