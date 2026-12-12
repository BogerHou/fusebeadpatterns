import type { jsPDF } from 'jspdf';

export const SYMBOL_EXPORT_FONT_NAME = 'FuseBeadSymbols';
const FONT_FILE = 'FuseBeadSymbols-Regular.ttf';
let fontPromise: Promise<string> | undefined;

export function needsSymbolExportFont(text: string): boolean {
    for (const character of text) {
        if ((character.codePointAt(0) ?? 0) > 255) return true;
    }
    return false;
}

/**
 * Loads the SIL OFL 1.1 symbol subset on demand for PDF exports containing
 * non-Latin-1 palette symbols (such as Greek letters, math operators, or arrows).
 */
export function loadSymbolExportFont(): Promise<string> {
    fontPromise ??= fetch(`/fonts/fuse-bead-symbols/${FONT_FILE}`)
        .then(async (response) => {
            if (!response.ok) throw new Error('Could not load the PDF symbol font.');
            const bytes = new Uint8Array(await response.arrayBuffer());
            let binary = '';
            for (let i = 0; i < bytes.length; i += 8192) {
                binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
            }
            return btoa(binary);
        })
        .catch((error) => { fontPromise = undefined; throw error; });
    return fontPromise;
}

export function registerSymbolExportFont(doc: jsPDF, base64: string): void {
    doc.addFileToVFS(FONT_FILE, base64);
    doc.addFont(FONT_FILE, SYMBOL_EXPORT_FONT_NAME, 'normal');
}
