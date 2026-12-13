import type { EditorDraft } from '../editor/draft';
import { createPixelLocaleStore, type PixelTransferStore } from './locale-storage';
import { parsePixelWorkspaceSnapshot, serializePixelWorkspaceSnapshot, type PixelLocaleSnapshot } from './locale-navigation';
import {
    assertPixelBeadDraft,
    buildPixelBeadReturnHref,
    clearPixelBeadQuery,
    clearPixelBeadReturnQuery,
    EDITOR_PATHS,
    getPixelBeadReturnHref,
    isPixelBeadReturn,
    normalizeTransferPath,
    PIXEL_BEAD_MAX_AGE,
    PIXEL_BEAD_QUERY,
    PIXEL_BEAD_RETURN_QUERY,
    PIXEL_BEAD_STORAGE_KEY,
    PIXEL_PATHS,
    readPixelBeadPointer,
    type PixelBeadPointer,
    type PixelBeadStorageArea,
} from './bead-return-href';

export {
    clearPixelBeadQuery,
    clearPixelBeadReturnQuery,
    getPixelBeadReturnHref,
    isPixelBeadReturn,
    PIXEL_BEAD_MAX_AGE,
    PIXEL_BEAD_QUERY,
    PIXEL_BEAD_RETURN_QUERY,
    PIXEL_BEAD_STORAGE_KEY,
};

const PAYLOAD_PREFIX = 'pixel-bead-return-v1:';
export type PixelBeadTransfer = Pick<PixelBeadPointer, 'key' | 'draft' | 'sourceWidth' | 'sourceHeight'> & { returnHref: string };
type Options = { store?: PixelTransferStore; now?: number; signal?: AbortSignal };

async function removePayload(p: PixelBeadPointer, storage: PixelBeadStorageArea, store: PixelTransferStore) {
    if (p.storage === 'session') storage.removeItem(PAYLOAD_PREFIX + p.key);
    else await store.remove(p.key);
}

/** Save the complete return drawing before publishing an incoming bead project. */
export async function savePixelBeadTransfer(snapshot: PixelLocaleSnapshot, draft: EditorDraft, sourceHref: string, editorHref: string, storage: PixelBeadStorageArea, options: Options = {}): Promise<{ key: string; editorHref: string; returnHref: string }> {
    const now = options.now ?? Date.now(), store = options.store ?? createPixelLocaleStore();
    const sourcePath = normalizeTransferPath(sourceHref), editorPath = normalizeTransferPath(editorHref);
    if (!PIXEL_PATHS.includes(sourcePath) || EDITOR_PATHS[PIXEL_PATHS.indexOf(sourcePath)] !== editorPath) throw new Error('Invalid pixel bead destination');
    options.signal?.throwIfAborted();
    const checked = assertPixelBeadDraft(draft), raw = serializePixelWorkspaceSnapshot(snapshot);
    const oldRaw = storage.getItem(PIXEL_BEAD_STORAGE_KEY);
    let previous: PixelBeadPointer | null = null;
    try { previous = readPixelBeadPointer(storage, now); } catch { /* Keep unrelated or expired values until the new complete record commits. */ }
    const p: PixelBeadPointer = { version: 1, key: crypto.randomUUID(), savedAt: now, sourcePath, editorPath, sourceWidth: snapshot.grid.width, sourceHeight: snapshot.grid.height, draft: checked, storage: 'session', status: 'pending' };
    let committed = false;
    let attemptedPointer: string | null = null;
    try {
        let smallSaved = false;
        if (raw.length <= 1_000_000) {
            try { storage.setItem(PAYLOAD_PREFIX + p.key, raw); smallSaved = storage.getItem(PAYLOAD_PREFIX + p.key) === raw; }
            catch { /* A large/blocked session payload can use local IndexedDB. */ }
            if (!smallSaved) { try { storage.removeItem(PAYLOAD_PREFIX + p.key); } catch { /* Nothing committed. */ } }
        }
        if (!smallSaved) { p.storage = 'indexeddb'; await store.put(p.key, raw, now + PIXEL_BEAD_MAX_AGE); }
        options.signal?.throwIfAborted();
        const pointer = JSON.stringify(p);
        attemptedPointer = pointer;
        storage.setItem(PIXEL_BEAD_STORAGE_KEY, pointer);
        if (storage.getItem(PIXEL_BEAD_STORAGE_KEY) !== pointer) throw new Error('Pixel bead transfer was not saved');
        committed = true;
    } catch (error) {
        // Do not leave a new request or destroy the previous recoverable journey.
        try {
            // A cancelled slow put can finish after a newer successful journey.
            // It has not attempted a pointer write and must leave that journey alone.
            // Once attempted, set/readback/catch are synchronous with no await: a
            // later UI task cannot interleave, even when readback itself throws.
            if (attemptedPointer !== null) {
                if (oldRaw === null) storage.removeItem(PIXEL_BEAD_STORAGE_KEY);
                else storage.setItem(PIXEL_BEAD_STORAGE_KEY, oldRaw);
            }
        } catch { /* Source workspace is still open; do not overwrite an unknown newer value. */ }
        try { await removePayload(p, storage, store); } catch { /* IndexedDB prunes expired records. */ }
        throw error;
    }
    if (committed && previous) { try { await removePayload(previous, storage, store); } catch { /* Expired records can be pruned later. */ } }
    return { key: p.key, editorHref: `${editorPath}?${PIXEL_BEAD_QUERY}=${p.key}`, returnHref: buildPixelBeadReturnHref(p) };
}

export function peekPixelBeadTransfer(href: string, storage: PixelBeadStorageArea, now = Date.now()): PixelBeadTransfer | null {
    const url = new URL(href, 'https://fusebeadpatterns.art'), key = url.searchParams.get(PIXEL_BEAD_QUERY);
    if (key === null || !EDITOR_PATHS.includes(normalizeTransferPath(href))) return null;
    const p = readPixelBeadPointer(storage, now);
    if (!p || key !== p.key || p.status !== 'pending') throw new Error('Pixel bead transfer unavailable or expired');
    return { key: p.key, draft: p.draft, sourceWidth: p.sourceWidth, sourceHeight: p.sourceHeight, returnHref: buildPixelBeadReturnHref(p, normalizeTransferPath(href)) };
}
function setStatus(key: string, status: PixelBeadPointer['status'], storage: PixelBeadStorageArea) {
    const p = readPixelBeadPointer(storage, Date.now());
    if (!p || p.key !== key) throw new Error('Pixel bead transfer unavailable');
    const next = JSON.stringify({ ...p, status });
    storage.setItem(PIXEL_BEAD_STORAGE_KEY, next);
    if (storage.getItem(PIXEL_BEAD_STORAGE_KEY) !== next) throw new Error('Pixel bead transfer status was not saved');
}
export const ackPixelBeadTransfer = (key: string, storage: PixelBeadStorageArea) => setStatus(key, 'opened', storage);
export const dismissPixelBeadTransfer = (key: string, storage: PixelBeadStorageArea) => setStatus(key, 'dismissed', storage);

/** Read without consuming; the UI acknowledges only after its snapshot is installed. */
export async function readPixelBeadReturn(href: string, storage: PixelBeadStorageArea, options: Options = {}): Promise<PixelLocaleSnapshot | null> {
    if (!isPixelBeadReturn(href)) return null;
    const key = new URL(href, 'https://fusebeadpatterns.art').searchParams.get(PIXEL_BEAD_RETURN_QUERY);
    const p = readPixelBeadPointer(storage, options.now ?? Date.now());
    if (!p || p.key !== key) throw new Error('Pixel drawing unavailable or expired');
    const raw = p.storage === 'session' ? storage.getItem(PAYLOAD_PREFIX + p.key) : await (options.store ?? createPixelLocaleStore()).read(p.key);
    if (!raw) throw new Error('Pixel drawing unavailable or expired');
    return parsePixelWorkspaceSnapshot(raw);
}
export async function finishPixelBeadReturn(href: string, storage: PixelBeadStorageArea, options: Options = {}): Promise<void> {
    if (!isPixelBeadReturn(href)) return;
    const p = readPixelBeadPointer(storage, options.now ?? Date.now());
    if (!p || new URL(href, 'https://fusebeadpatterns.art').searchParams.get(PIXEL_BEAD_RETURN_QUERY) !== p.key) return;
    // Remove the pointer first. Cleanup failure must not revoke an already restored drawing.
    storage.removeItem(PIXEL_BEAD_STORAGE_KEY);
    await removePayload(p, storage, options.store ?? createPixelLocaleStore());
}
