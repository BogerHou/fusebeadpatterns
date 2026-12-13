import { inflateRawSync } from 'node:zlib';
import { describe, expect, it, vi } from 'vitest';
import { Color } from '../../model/color/color.model';
import { Palette, PaletteEntry } from '../../model/palette/palette.model';
import type { Project } from '../../model/project/project.model';
import {
    XlsxWorkbook,
    columnIndexToLetter,
    crc32,
    createZipArchive,
    escapeXml,
} from './ooxml';
import { XlsxPrinter } from './xlsx.printer';

interface UnzippedEntry {
    method: number;
    crc: number;
    text: string;
    bytes: Uint8Array;
}

function readZipArchive(archive: Uint8Array): Map<string, UnzippedEntry> {
    const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength);
    const decoder = new TextDecoder();
    const result = new Map<string, UnzippedEntry>();
    let offset = 0;

    while (offset < archive.byteLength) {
        const sig = view.getUint32(offset, true);
        if (sig === 0x02014b50 || sig === 0x06054b50) break;
        expect(sig).toBe(0x04034b50);

        const method = view.getUint16(offset + 8, true);
        const expectedCrc = view.getUint32(offset + 14, true);
        const compressedSize = view.getUint32(offset + 18, true);
        const uncompressedSize = view.getUint32(offset + 22, true);
        const nameLen = view.getUint16(offset + 26, true);
        const extraLen = view.getUint16(offset + 28, true);

        const nameStart = offset + 30;
        const name = decoder.decode(archive.subarray(nameStart, nameStart + nameLen));
        const dataStart = nameStart + nameLen + extraLen;
        const payload = archive.subarray(dataStart, dataStart + compressedSize);
        const bytes =
            method === 8 ? new Uint8Array(inflateRawSync(payload)) : new Uint8Array(payload);

        expect(bytes.byteLength).toBe(uncompressedSize);
        expect(crc32(bytes)).toBe(expectedCrc);

        result.set(name, {
            method,
            crc: expectedCrc,
            bytes,
            text: decoder.decode(bytes),
        });
        offset = dataStart + compressedSize;
    }

    return result;
}

describe('OOXML primitives and XlsxWorkbook', () => {
    it('converts 1-based column indices to Excel letters accurately', () => {
        expect(columnIndexToLetter(1)).toBe('A');
        expect(columnIndexToLetter(26)).toBe('Z');
        expect(columnIndexToLetter(27)).toBe('AA');
        expect(columnIndexToLetter(50)).toBe('AX');
        expect(columnIndexToLetter(100)).toBe('CV');
        expect(columnIndexToLetter(702)).toBe('ZZ');
        expect(columnIndexToLetter(703)).toBe('AAA');
        expect(() => columnIndexToLetter(0)).toThrow(RangeError);
    });

    it('escapes XML special characters and strips invalid XML 1.0 control characters', () => {
        expect(escapeXml(`A&B<1>"C"'D'`)).toBe('A&amp;B&lt;1&gt;&quot;C&quot;&apos;D&apos;');
        expect(escapeXml('ok\u0000\u0007\u000b\u000c\u001f\u007f\t\n\rΑ★図案')).toBe(
            'ok\t\n\rΑ★図案'
        );
    });

    it('computes standard IEEE 802.3 CRC-32 checksums', () => {
        const vector = new TextEncoder().encode('123456789');
        expect(crc32(vector)).toBe(0xcbf43926);
    });

    it('builds valid ZIP archives in both DEFLATE and STORE fallback modes', async () => {
        const text = 'Fuse Bead Patterns '.repeat(64);
        const payload = new TextEncoder().encode(text);

        const deflated = await createZipArchive([{ name: 'hello.txt', data: payload }]);
        const deflatedEntries = readZipArchive(deflated);
        expect(deflatedEntries.get('hello.txt')?.method).toBe(8);
        expect(deflatedEntries.get('hello.txt')?.text).toBe(text);

        vi.stubGlobal('CompressionStream', undefined);
        try {
            const stored = await createZipArchive([{ name: 'hello.txt', data: payload }]);
            const storedEntries = readZipArchive(stored);
            expect(storedEntries.get('hello.txt')?.method).toBe(0);
            expect(storedEntries.get('hello.txt')?.text).toBe(text);
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it('preserves strict OOXML styles, border tag order, shared string deduplication, and freeze panes', async () => {
        const wb = new XlsxWorkbook();
        const sheet = wb.addWorksheet('Sheet & <1>');
        sheet.freezeTopRow = true;

        const r1 = sheet.getRow(1);
        const c1 = r1.getCell(1);
        c1.value = '  padded  ';
        c1.font = { bold: true, color: { argb: 'FF112233' } };
        c1.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFAABBCC' } };
        c1.border = {
            top: { style: 'thick', color: { argb: 'FF000000' } },
            left: { style: 'thin', color: { argb: 'FFFFFFFF' } },
            bottom: { style: 'thin', color: { argb: 'FFFFFFFF' } },
            right: { style: 'thin', color: { argb: 'FFFFFFFF' } },
            diagonal: { up: true, down: true, style: 'thin', color: { argb: 'FF000000' } },
        };
        c1.alignment = { horizontal: 'center', vertical: 'middle' };

        const r2 = sheet.getRow(2);
        r2.getCell(1).value = '  padded  ';

        const emptySheet = wb.addWorksheet('Empty');
        expect(emptySheet.name).toBe('Empty');

        const zip = readZipArchive(await wb.writeBuffer());
        expect(Array.from(zip.keys())).toEqual([
            '[Content_Types].xml',
            '_rels/.rels',
            'xl/workbook.xml',
            'xl/_rels/workbook.xml.rels',
            'xl/styles.xml',
            'xl/sharedStrings.xml',
            'xl/worksheets/sheet1.xml',
            'xl/worksheets/sheet2.xml',
        ]);

        const workbookXml = zip.get('xl/workbook.xml')!.text;
        expect(workbookXml).toContain('name="Sheet &amp; &lt;1&gt;"');

        const stylesXml = zip.get('xl/styles.xml')!.text;
        // Fill 0=none, 1=gray125 must precede solid fills
        expect(stylesXml).toContain(
            '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFAABBCC"/><bgColor indexed="64"/></patternFill></fill></fills>'
        );
        // CT_Border strict child order: left, right, top, bottom, diagonal
        expect(stylesXml).toMatch(
            /<border diagonalUp="1" diagonalDown="1"><left style="thin">.*?<\/left><right style="thin">.*?<\/right><top style="thick">.*?<\/top><bottom style="thin">.*?<\/bottom><diagonal style="thin">.*?<\/diagonal><\/border>/
        );
        // OOXML vertical alignment normalizes 'middle' -> 'center'
        expect(stylesXml).toContain('<alignment horizontal="center" vertical="center"/>');

        const sstXml = zip.get('xl/sharedStrings.xml')!.text;
        expect(sstXml).toContain('count="2" uniqueCount="1"');
        expect(sstXml).toContain('<si><t xml:space="preserve">  padded  </t></si>');

        const sheet1Xml = zip.get('xl/worksheets/sheet1.xml')!.text;
        expect(sheet1Xml).toContain('<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>');

        const sheet2Xml = zip.get('xl/worksheets/sheet2.xml')!.text;
        expect(sheet2Xml).toContain('<dimension ref="A1"/>');
        expect(sheet2Xml).toContain('<sheetData/>');
    });

    it('handles multi-palette prefixes, Unicode/XML characters, and empty boards in XlsxPrinter', async () => {
        const e1 = new PaletteEntry('Color 1', new Color(10, 20, 30, 255));
        e1.ref = 'A&B<1>';
        e1.symbol = 'Α';
        e1.prefix = 'P1:';
        const e2 = new PaletteEntry('Color 2', new Color(200, 210, 220, 255));
        e2.ref = 'P2-01';
        e2.symbol = '★';
        e2.prefix = 'P2:';

        const project = {
            boardConfiguration: { board: { nbBeadPerRow: 5 }, nbBoardWidth: 1, nbBoardHeight: 1 },
            paletteConfiguration: { palettes: [new Palette('Pal 1', [e1]), new Palette('Pal 2', [e2])] },
            exportConfiguration: { useSymbols: true },
        } as Project;

        const pixels = new Uint8ClampedArray(5 * 5 * 4);
        pixels.set([10, 20, 30, 255], 0);
        const wb = new XlsxWorkbook();
        const printer = new XlsxPrinter();
        printer.pattern(wb, pixels, project, 'ja');
        printer.usage(wb, new Map([['A&B<1>', 1]]), project, 'ja');

        const zip = readZipArchive(await wb.writeBuffer());
        const sstXml = zip.get('xl/sharedStrings.xml')!.text;
        expect(sstXml).toContain('<t>P1:Α</t>');
        expect(sstXml).toContain('<t>A&amp;B&lt;1&gt;</t>');

        const emptyWb = new XlsxWorkbook();
        printer.pattern(emptyWb, new Uint8ClampedArray(5 * 5 * 4), project, 'en');
        printer.usage(emptyWb, new Map(), project, 'en');
        const emptyZip = readZipArchive(await emptyWb.writeBuffer());
        expect(emptyZip.get('xl/sharedStrings.xml')!.text).toContain('count="0" uniqueCount="0"');
    });
});
