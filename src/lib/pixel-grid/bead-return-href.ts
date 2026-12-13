import { localeRoutes } from '../i18n/routes';
import { getBoardOption, getPaletteOption } from '../editor/config';
import { EDITOR_PROJECT_FILE_TYPE, parseEditorProject, type EditorDraft } from '../editor/draft';

export const PIXEL_BEAD_QUERY = 'pixel-project';
export const PIXEL_BEAD_RETURN_QUERY = 'bead-return';
export const PIXEL_BEAD_STORAGE_KEY = 'pixel-bead-journey-v1';
export const PIXEL_BEAD_MAX_AGE = 24 * 60 * 60 * 1000;

export const PIXEL_PATHS = ['/pixel-art-grid', '/de/pixel-art-generator', '/fr/image-en-pixel-art', '/ja/pixel-art-converter'];
export const EDITOR_PATHS = (['en', 'de', 'fr', 'ja'] as const).map(locale => localeRoutes[locale].editor);

export type PixelBeadStorageArea = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export type PixelBeadPointer = {
    version: 1; key: string; savedAt: number; sourcePath: string; editorPath: string;
    sourceWidth: number; sourceHeight: number; draft: EditorDraft;
    storage: 'session' | 'indexeddb'; status: 'pending' | 'opened' | 'dismissed';
};

export const normalizeTransferPath = (href: string) =>
    new URL(href, 'https://fusebeadpatterns.art').pathname.replace(/\/$/, '') || '/';

export const isValidPixelBeadKey = (key: unknown): key is string =>
    typeof key === 'string' && /^[a-f\d-]{36}$/i.test(key);

export function assertPixelBeadDraft(value: unknown): EditorDraft {
    const parsed = parseEditorProject(
        JSON.stringify({ type: EDITOR_PROJECT_FILE_TYPE, version: 1, savedAt: new Date(0).toISOString(), draft: value })
    );
    if (!parsed || parsed.sourceMode !== 'blank' || parsed.imageSrc !== null || parsed.selectedPaletteIds.length !== 1 || !parsed.editedPattern) {
        throw new Error('Invalid pixel bead project');
    }
    const palette = getPaletteOption(parsed.selectedPaletteIds[0]);
    const board = getBoardOption(parsed.boardId);
    if (
        !palette ||
        !board ||
        palette.boardId !== board.id ||
        parsed.editedPattern.width !== board.beadsPerRow * parsed.boardWidth ||
        parsed.editedPattern.height !== board.beadsPerRow * parsed.boardHeight
    ) {
        throw new Error('Invalid pixel bead board');
    }
    return parsed;
}

export function readPixelBeadPointer(storage: PixelBeadStorageArea, now: number): PixelBeadPointer | null {
    const raw = storage.getItem(PIXEL_BEAD_STORAGE_KEY);
    if (!raw) return null;
    if (raw.length > 1_500_000) throw new Error('Invalid pixel bead transfer');
    const p = JSON.parse(raw) as PixelBeadPointer;
    if (
        !p || p.version !== 1 || !isValidPixelBeadKey(p.key) || !Number.isFinite(p.savedAt) ||
        p.savedAt > now || now - p.savedAt > PIXEL_BEAD_MAX_AGE ||
        !PIXEL_PATHS.includes(p.sourcePath) || !EDITOR_PATHS.includes(p.editorPath) ||
        !['session', 'indexeddb'].includes(p.storage) || !['pending', 'opened', 'dismissed'].includes(p.status) ||
        !Number.isInteger(p.sourceWidth) || p.sourceWidth < 1 || p.sourceWidth > 128 ||
        !Number.isInteger(p.sourceHeight) || p.sourceHeight < 1 || p.sourceHeight > 128
    ) {
        throw new Error('Pixel bead transfer unavailable or expired');
    }
    p.draft = assertPixelBeadDraft(p.draft);
    return p;
}

export function buildPixelBeadReturnHref(p: PixelBeadPointer, editorPath = p.editorPath): string {
    const index = EDITOR_PATHS.indexOf(editorPath);
    return `${PIXEL_PATHS[index < 0 ? PIXEL_PATHS.indexOf(p.sourcePath) : index]}?${PIXEL_BEAD_RETURN_QUERY}=${p.key}`;
}

export function getPixelBeadReturnHref(href: string, storage: PixelBeadStorageArea, now = Date.now()): string | null {
    if (!EDITOR_PATHS.includes(normalizeTransferPath(href))) return null;
    const p = readPixelBeadPointer(storage, now);
    return p ? buildPixelBeadReturnHref(p, normalizeTransferPath(href)) : null;
}

export function clearPixelBeadQuery(href: string): string {
    const u = new URL(href, 'https://fusebeadpatterns.art');
    u.searchParams.delete(PIXEL_BEAD_QUERY);
    return u.pathname + u.search + u.hash;
}

export function isPixelBeadReturn(href: string): boolean {
    const u = new URL(href, 'https://fusebeadpatterns.art');
    return PIXEL_PATHS.includes(normalizeTransferPath(href)) && u.searchParams.has(PIXEL_BEAD_RETURN_QUERY);
}

export function clearPixelBeadReturnQuery(href: string): string {
    const u = new URL(href, 'https://fusebeadpatterns.art');
    u.searchParams.delete(PIXEL_BEAD_RETURN_QUERY);
    return u.pathname + u.search + u.hash;
}
