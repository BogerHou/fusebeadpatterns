const textEncoder = new TextEncoder();

export interface XlsxArgbColor {
    argb: string;
}

export interface XlsxBorderEdge {
    style: 'thin' | 'thick';
    color?: XlsxArgbColor;
}

export interface XlsxDiagonalBorder extends XlsxBorderEdge {
    up?: boolean;
    down?: boolean;
}

export interface XlsxBorder {
    top?: XlsxBorderEdge;
    left?: XlsxBorderEdge;
    bottom?: XlsxBorderEdge;
    right?: XlsxBorderEdge;
    diagonal?: XlsxDiagonalBorder;
}

export interface XlsxFill {
    type: 'pattern';
    pattern: 'solid';
    fgColor: XlsxArgbColor;
}

export interface XlsxFont {
    bold?: boolean;
    color?: XlsxArgbColor;
}

export interface XlsxAlignment {
    horizontal?: 'center' | 'left' | 'right';
    vertical?: 'center' | 'middle' | 'top' | 'bottom';
}

export interface XlsxCellStyle {
    font?: XlsxFont;
    fill?: XlsxFill;
    border?: XlsxBorder;
    alignment?: XlsxAlignment;
}

export interface XlsxWorksheetProperties {
    defaultRowHeight?: number;
    defaultColWidth?: number;
}

export class XlsxCell {
    value: string | null = null;
    font?: XlsxFont;
    fill?: XlsxFill;
    border?: XlsxBorder;
    alignment?: XlsxAlignment;

    constructor(readonly row: number, readonly col: number) {}
}

export class XlsxRow {
    font?: XlsxFont;
    alignment?: XlsxAlignment;
    private readonly cells = new Map<number, XlsxCell>();

    constructor(readonly number: number) {}

    getCell(colNumber: number): XlsxCell {
        let cell = this.cells.get(colNumber);
        if (!cell) {
            cell = new XlsxCell(this.number, colNumber);
            this.cells.set(colNumber, cell);
        }
        return cell;
    }

    getCells(): XlsxCell[] {
        return Array.from(this.cells.values()).sort((a, b) => a.col - b.col);
    }
}

export class XlsxWorksheet {
    readonly properties: XlsxWorksheetProperties = {};
    freezeTopRow = false;
    private readonly rows = new Map<number, XlsxRow>();

    constructor(readonly name: string) {}

    getRow(rowNumber: number): XlsxRow {
        let row = this.rows.get(rowNumber);
        if (!row) {
            row = new XlsxRow(rowNumber);
            this.rows.set(rowNumber, row);
        }
        return row;
    }

    getRows(): XlsxRow[] {
        return Array.from(this.rows.values()).sort((a, b) => a.number - b.number);
    }
}

export interface ZipArchiveEntry {
    name: string;
    data: Uint8Array;
}

const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) !== 0 ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        }
        table[i] = c >>> 0;
    }
    return table;
})();

/** Computes IEEE 802.3 CRC-32 over raw bytes. */
export function crc32(bytes: Uint8Array): number {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
        crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
}

/** Converts a 1-based column index to an Excel column label (1 -> A, 27 -> AA). */
export function columnIndexToLetter(colIndex: number): string {
    if (!Number.isInteger(colIndex) || colIndex < 1) {
        throw new RangeError(`Invalid 1-based column index: ${colIndex}`);
    }
    let current = colIndex;
    let label = '';
    while (current > 0) {
        const remainder = (current - 1) % 26;
        label = String.fromCharCode(65 + remainder) + label;
        current = Math.floor((current - 1) / 26);
    }
    return label;
}

/** Strips XML 1.0 disallowed control characters and escapes special XML characters. */
export function escapeXml(value: string): string {
    let sanitized = '';
    for (let i = 0; i < value.length; i++) {
        const code = value.charCodeAt(i);
        // Strip disallowed XML 1.0 control characters (keep \t=0x09, \n=0x0a, \r=0x0d)
        if (
            (code < 0x20 && code !== 0x09 && code !== 0x0a && code !== 0x0d) ||
            code === 0x7f
        ) {
            continue;
        }
        sanitized += value[i];
    }

    return sanitized
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function normalizeArgb(argb: string | undefined): string {
    if (!argb) return 'FF000000';
    const trimmed = argb.trim().toUpperCase();
    return /^[0-9A-F]{8}$/.test(trimmed) ? trimmed : 'FF000000';
}

function normalizeVerticalAlign(
    vertical: XlsxAlignment['vertical']
): 'center' | 'top' | 'bottom' | undefined {
    if (!vertical) return undefined;
    return vertical === 'middle' ? 'center' : vertical;
}

async function deflateRawIfSupported(
    input: Uint8Array
): Promise<Uint8Array | null> {
    if (typeof CompressionStream !== 'function') {
        return null;
    }

    let stream: CompressionStream;
    try {
        stream = new CompressionStream('deflate-raw');
    } catch {
        return null;
    }

    const reader = stream.readable.getReader();
    const writer = stream.writable.getWriter();

    const readChunks = async (): Promise<Uint8Array[]> => {
        const chunks: Uint8Array[] = [];
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value && value.byteLength > 0) {
                chunks.push(value);
            }
        }
        return chunks;
    };

    const writeInput = async (): Promise<void> => {
        const copy = new Uint8Array(new ArrayBuffer(input.byteLength));
        copy.set(input);
        await writer.write(copy);
        await writer.close();
    };

    const [chunks] = await Promise.all([readChunks(), writeInput()]);
    let total = 0;
    for (const chunk of chunks) {
        total += chunk.byteLength;
    }
    const output = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
        output.set(chunk, offset);
        offset += chunk.byteLength;
    }
    return output;
}

/** Builds a valid standard PKZIP archive using DEFLATE when smaller, or STORE fallback. */
export async function createZipArchive(
    entries: ZipArchiveEntry[]
): Promise<Uint8Array<ArrayBuffer>> {
    const DOS_TIME = 0x0000;
    const DOS_DATE = 0x0021; // 1980-01-01
    const UTF8_FLAG = 0x0800;

    interface PreparedEntry {
        nameBytes: Uint8Array;
        crc: number;
        uncompressedSize: number;
        compressedData: Uint8Array;
        method: 0 | 8;
        localHeaderOffset: number;
    }

    const prepared: PreparedEntry[] = [];
    for (const entry of entries) {
        const nameBytes = textEncoder.encode(entry.name);
        const uncompressed = entry.data;
        const crc = crc32(uncompressed);
        const deflated = await deflateRawIfSupported(uncompressed);
        const useDeflate =
            deflated !== null && deflated.byteLength < uncompressed.byteLength;

        prepared.push({
            nameBytes,
            crc,
            uncompressedSize: uncompressed.byteLength,
            compressedData: useDeflate ? deflated : uncompressed,
            method: useDeflate ? 8 : 0,
            localHeaderOffset: 0,
        });
    }

    let localTotal = 0;
    let centralTotal = 0;
    for (const item of prepared) {
        item.localHeaderOffset = localTotal;
        localTotal +=
            30 + item.nameBytes.byteLength + item.compressedData.byteLength;
        centralTotal += 46 + item.nameBytes.byteLength;
    }

    const totalSize = localTotal + centralTotal + 22;
    const buffer = new ArrayBuffer(totalSize);
    const view = new DataView(buffer);
    const output = new Uint8Array(buffer);

    let offset = 0;
    for (const item of prepared) {
        // Local file header
        view.setUint32(offset, 0x04034b50, true);
        view.setUint16(offset + 4, 20, true);
        view.setUint16(offset + 6, UTF8_FLAG, true);
        view.setUint16(offset + 8, item.method, true);
        view.setUint16(offset + 10, DOS_TIME, true);
        view.setUint16(offset + 12, DOS_DATE, true);
        view.setUint32(offset + 14, item.crc, true);
        view.setUint32(offset + 18, item.compressedData.byteLength, true);
        view.setUint32(offset + 22, item.uncompressedSize, true);
        view.setUint16(offset + 26, item.nameBytes.byteLength, true);
        view.setUint16(offset + 28, 0, true);
        offset += 30;

        output.set(item.nameBytes, offset);
        offset += item.nameBytes.byteLength;

        output.set(item.compressedData, offset);
        offset += item.compressedData.byteLength;
    }

    const centralOffset = offset;
    for (const item of prepared) {
        // Central directory file header
        view.setUint32(offset, 0x02014b50, true);
        view.setUint16(offset + 4, 20, true);
        view.setUint16(offset + 6, 20, true);
        view.setUint16(offset + 8, UTF8_FLAG, true);
        view.setUint16(offset + 10, item.method, true);
        view.setUint16(offset + 12, DOS_TIME, true);
        view.setUint16(offset + 14, DOS_DATE, true);
        view.setUint32(offset + 16, item.crc, true);
        view.setUint32(offset + 20, item.compressedData.byteLength, true);
        view.setUint32(offset + 24, item.uncompressedSize, true);
        view.setUint16(offset + 28, item.nameBytes.byteLength, true);
        view.setUint16(offset + 30, 0, true);
        view.setUint16(offset + 32, 0, true);
        view.setUint16(offset + 34, 0, true);
        view.setUint16(offset + 36, 0, true);
        view.setUint32(offset + 38, 0, true);
        view.setUint32(offset + 42, item.localHeaderOffset, true);
        offset += 46;

        output.set(item.nameBytes, offset);
        offset += item.nameBytes.byteLength;
    }

    // End of central directory record
    view.setUint32(offset, 0x06054b50, true);
    view.setUint16(offset + 4, 0, true);
    view.setUint16(offset + 6, 0, true);
    view.setUint16(offset + 8, prepared.length, true);
    view.setUint16(offset + 10, prepared.length, true);
    view.setUint32(offset + 12, centralTotal, true);
    view.setUint32(offset + 16, centralOffset, true);
    view.setUint16(offset + 20, 0, true);

    return output;
}

class StyleRegistry {
    private readonly fontIndex = new Map<string, number>();
    private readonly fonts: string[] = [];
    private readonly fillIndex = new Map<string, number>();
    private readonly fills: string[] = [];
    private readonly borderIndex = new Map<string, number>();
    private readonly borders: string[] = [];
    private readonly xfIndex = new Map<string, number>();
    private readonly xfs: string[] = [];

    constructor() {
        // Font 0: default Calibri 11pt, Font 1: bold Calibri 11pt
        this.registerFontXml('default', '<font><sz val="11"/><name val="Calibri"/><family val="2"/></font>');
        this.registerFontXml('bold', '<font><b/><sz val="11"/><name val="Calibri"/><family val="2"/></font>');

        // Fill 0: none, Fill 1: gray125 (both reserved by Excel/OOXML spec)
        this.registerFillXml('none', '<fill><patternFill patternType="none"/></fill>');
        this.registerFillXml('gray125', '<fill><patternFill patternType="gray125"/></fill>');

        // Border 0: empty border
        this.registerBorderXml(
            'empty',
            '<border><left/><right/><top/><bottom/><diagonal/></border>'
        );

        // XF 0: default cell format
        this.xfIndex.set('0|0|0||', 0);
        this.xfs.push('<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>');
    }

    private registerFontXml(key: string, xml: string): number {
        const idx = this.fonts.length;
        this.fontIndex.set(key, idx);
        this.fonts.push(xml);
        return idx;
    }

    private registerFillXml(key: string, xml: string): number {
        const idx = this.fills.length;
        this.fillIndex.set(key, idx);
        this.fills.push(xml);
        return idx;
    }

    private registerBorderXml(key: string, xml: string): number {
        const idx = this.borders.length;
        this.borderIndex.set(key, idx);
        this.borders.push(xml);
        return idx;
    }

    private getFontId(font?: XlsxFont): number {
        if (!font || (!font.bold && !font.color)) return 0;
        if (font.bold && !font.color) return 1;
        const bold = Boolean(font.bold);
        const color = font.color ? normalizeArgb(font.color.argb) : '';
        const key = `${bold ? '1' : '0'}|${color}`;
        const existing = this.fontIndex.get(key);
        if (existing !== undefined) return existing;

        const boldXml = bold ? '<b/>' : '';
        const colorXml = color ? `<color rgb="${color}"/>` : '';
        return this.registerFontXml(
            key,
            `<font>${boldXml}<sz val="11"/>${colorXml}<name val="Calibri"/><family val="2"/></font>`
        );
    }

    private getFillId(fill?: XlsxFill): number {
        if (!fill) return 0;
        const color = normalizeArgb(fill.fgColor.argb);
        const key = `solid|${color}`;
        const existing = this.fillIndex.get(key);
        if (existing !== undefined) return existing;

        return this.registerFillXml(
            key,
            `<fill><patternFill patternType="solid"><fgColor rgb="${color}"/><bgColor indexed="64"/></patternFill></fill>`
        );
    }

    private serializeEdge(tag: string, edge?: XlsxBorderEdge): string {
        if (!edge) return `<${tag}/>`;
        const color = edge.color ? `<color rgb="${normalizeArgb(edge.color.argb)}"/>` : '';
        return color
            ? `<${tag} style="${edge.style}">${color}</${tag}>`
            : `<${tag} style="${edge.style}"/>`;
    }

    private getBorderId(border?: XlsxBorder): number {
        if (!border) return 0;
        const edgeKey = (edge?: XlsxBorderEdge) =>
            edge ? `${edge.style}:${edge.color ? normalizeArgb(edge.color.argb) : ''}` : '';
        const diagUp = Boolean(border.diagonal?.up);
        const diagDown = Boolean(border.diagonal?.down);
        const key = [
            edgeKey(border.left),
            edgeKey(border.right),
            edgeKey(border.top),
            edgeKey(border.bottom),
            edgeKey(border.diagonal),
            diagUp ? '1' : '0',
            diagDown ? '1' : '0',
        ].join('|');

        if (key === '|||||0|0') return 0;
        const existing = this.borderIndex.get(key);
        if (existing !== undefined) return existing;

        let attrs = '';
        if (diagUp) attrs += ' diagonalUp="1"';
        if (diagDown) attrs += ' diagonalDown="1"';

        // Strict ECMA-376 CT_Border child order: left, right, top, bottom, diagonal
        const xml =
            `<border${attrs}>` +
            this.serializeEdge('left', border.left) +
            this.serializeEdge('right', border.right) +
            this.serializeEdge('top', border.top) +
            this.serializeEdge('bottom', border.bottom) +
            this.serializeEdge('diagonal', border.diagonal) +
            '</border>';
        return this.registerBorderXml(key, xml);
    }

    getStyleIndex(style: XlsxCellStyle): number {
        const fontId = this.getFontId(style.font);
        const fillId = this.getFillId(style.fill);
        const borderId = this.getBorderId(style.border);
        const hAlign = style.alignment?.horizontal ?? '';
        const vAlign = normalizeVerticalAlign(style.alignment?.vertical) ?? '';
        const key = `${fontId}|${fillId}|${borderId}|${hAlign}|${vAlign}`;

        const existing = this.xfIndex.get(key);
        if (existing !== undefined) return existing;

        const attrs = [
            'numFmtId="0"',
            `fontId="${fontId}"`,
            `fillId="${fillId}"`,
            `borderId="${borderId}"`,
            'xfId="0"',
        ];
        if (fontId > 0) attrs.push('applyFont="1"');
        if (fillId > 0) attrs.push('applyFill="1"');
        if (borderId > 0) attrs.push('applyBorder="1"');

        let child = '';
        if (hAlign || vAlign) {
            attrs.push('applyAlignment="1"');
            const alignAttrs = [
                hAlign ? `horizontal="${hAlign}"` : '',
                vAlign ? `vertical="${vAlign}"` : '',
            ]
                .filter(Boolean)
                .join(' ');
            child = `<alignment ${alignAttrs}/>`;
        }

        const xml = child
            ? `<xf ${attrs.join(' ')}>${child}</xf>`
            : `<xf ${attrs.join(' ')}/>`;
        const idx = this.xfs.length;
        this.xfIndex.set(key, idx);
        this.xfs.push(xml);
        return idx;
    }

    toXml(): string {
        return (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
            '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
            `<fonts count="${this.fonts.length}">${this.fonts.join('')}</fonts>` +
            `<fills count="${this.fills.length}">${this.fills.join('')}</fills>` +
            `<borders count="${this.borders.length}">${this.borders.join('')}</borders>` +
            '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
            `<cellXfs count="${this.xfs.length}">${this.xfs.join('')}</cellXfs>` +
            '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
            '</styleSheet>'
        );
    }
}

class SharedStringTable {
    private readonly indexByValue = new Map<string, number>();
    private readonly strings: string[] = [];
    private totalRefs = 0;

    intern(value: string): number {
        this.totalRefs++;
        const existing = this.indexByValue.get(value);
        if (existing !== undefined) return existing;
        const idx = this.strings.length;
        this.indexByValue.set(value, idx);
        this.strings.push(value);
        return idx;
    }

    toXml(): string {
        if (this.strings.length === 0) {
            return (
                '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
                '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="0" uniqueCount="0"/>'
            );
        }

        const items = this.strings.map((raw) => {
            const escaped = escapeXml(raw);
            const preserve = /^\s|\s$|\n|\r|\t/.test(raw)
                ? ' xml:space="preserve"'
                : '';
            return `<si><t${preserve}>${escaped}</t></si>`;
        });

        return (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
            `<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${this.totalRefs}" uniqueCount="${this.strings.length}">` +
            items.join('') +
            '</sst>'
        );
    }
}

function serializeWorksheet(
    worksheet: XlsxWorksheet,
    sheetIndex: number,
    styles: StyleRegistry,
    sharedStrings: SharedStringTable
): string {
    const rows = worksheet.getRows();
    let maxRow = 0;
    let maxCol = 0;

    const rowXmlParts: string[] = [];
    const defaultRowHeight = worksheet.properties.defaultRowHeight;
    const rowHeightAttrs =
        defaultRowHeight !== undefined
            ? ` ht="${defaultRowHeight}" customHeight="1"`
            : '';

    for (const row of rows) {
        const cells = row.getCells();
        if (cells.length === 0) continue;
        if (row.number > maxRow) maxRow = row.number;

        const cellXmlParts: string[] = [];
        for (const cell of cells) {
            if (cell.col > maxCol) maxCol = cell.col;
            const styleIdx = styles.getStyleIndex({
                font: cell.font ?? row.font,
                fill: cell.fill,
                border: cell.border,
                alignment: cell.alignment ?? row.alignment,
            });
            const ref = `${columnIndexToLetter(cell.col)}${cell.row}`;
            const styleAttr = styleIdx > 0 ? ` s="${styleIdx}"` : '';

            if (cell.value !== null) {
                const sstIdx = sharedStrings.intern(cell.value);
                cellXmlParts.push(`<c r="${ref}"${styleAttr} t="s"><v>${sstIdx}</v></c>`);
            } else {
                cellXmlParts.push(`<c r="${ref}"${styleAttr}/>`);
            }
        }

        rowXmlParts.push(
            `<row r="${row.number}"${rowHeightAttrs}>${cellXmlParts.join('')}</row>`
        );
    }

    const dimensionRef =
        maxRow > 0 && maxCol > 0
            ? `A1:${columnIndexToLetter(maxCol)}${maxRow}`
            : 'A1';

    const selectedAttr = sheetIndex === 0 ? ' tabSelected="1"' : '';
    const sheetViewXml = worksheet.freezeTopRow
        ? `<sheetView${selectedAttr} workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A2" sqref="A2"/></sheetView>`
        : `<sheetView${selectedAttr} workbookViewId="0"/>`;

    const formatAttrs: string[] = [];
    if (worksheet.properties.defaultColWidth !== undefined) {
        formatAttrs.push(`defaultColWidth="${worksheet.properties.defaultColWidth}"`);
    }
    if (defaultRowHeight !== undefined) {
        formatAttrs.push(`defaultRowHeight="${defaultRowHeight}"`, 'customHeight="1"');
    } else {
        formatAttrs.push('defaultRowHeight="15"');
    }

    const colsXml =
        maxCol > 0 && worksheet.properties.defaultColWidth !== undefined
            ? `<cols><col min="1" max="${maxCol}" width="${worksheet.properties.defaultColWidth}" customWidth="1"/></cols>`
            : '';

    const sheetDataXml =
        rowXmlParts.length > 0
            ? `<sheetData>${rowXmlParts.join('')}</sheetData>`
            : '<sheetData/>';

    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        `<dimension ref="${dimensionRef}"/>` +
        `<sheetViews>${sheetViewXml}</sheetViews>` +
        `<sheetFormatPr ${formatAttrs.join(' ')}/>` +
        colsXml +
        sheetDataXml +
        '</worksheet>'
    );
}

/** Zero-dependency strict ECMA-376 OOXML workbook writer. */
export class XlsxWorkbook {
    readonly worksheets: XlsxWorksheet[] = [];

    addWorksheet(name: string): XlsxWorksheet {
        const sheet = new XlsxWorksheet(name);
        this.worksheets.push(sheet);
        return sheet;
    }

    async writeBuffer(): Promise<Uint8Array<ArrayBuffer>> {
        const styles = new StyleRegistry();
        const sharedStrings = new SharedStringTable();
        const entries: ZipArchiveEntry[] = [];

        const sheetFiles = this.worksheets.map((worksheet, index) => {
            const xml = serializeWorksheet(worksheet, index, styles, sharedStrings);
            return {
                name: worksheet.name,
                sheetId: index + 1,
                partName: `/xl/worksheets/sheet${index + 1}.xml`,
                zipPath: `xl/worksheets/sheet${index + 1}.xml`,
                relTarget: `worksheets/sheet${index + 1}.xml`,
                relId: `rId${index + 1}`,
                data: textEncoder.encode(xml),
            };
        });

        const stylesRelId = `rId${sheetFiles.length + 1}`;
        const sharedStringsRelId = `rId${sheetFiles.length + 2}`;

        const contentTypeOverrides = [
            '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
            ...sheetFiles.map(
                (sheet) =>
                    `<Override PartName="${sheet.partName}" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
            ),
            '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>',
            '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>',
        ].join('');

        const contentTypesXml =
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
            '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
            '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
            '<Default Extension="xml" ContentType="application/xml"/>' +
            contentTypeOverrides +
            '</Types>';

        const rootRelsXml =
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
            '</Relationships>';

        const workbookSheetsXml = sheetFiles
            .map(
                (sheet) =>
                    `<sheet name="${escapeXml(sheet.name)}" sheetId="${sheet.sheetId}" r:id="${sheet.relId}"/>`
            )
            .join('');

        const workbookXml =
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
            '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
            'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
            `<sheets>${workbookSheetsXml}</sheets>` +
            '</workbook>';

        const workbookRelsXml =
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
            sheetFiles
                .map(
                    (sheet) =>
                        `<Relationship Id="${sheet.relId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="${sheet.relTarget}"/>`
                )
                .join('') +
            `<Relationship Id="${stylesRelId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
            `<Relationship Id="${sharedStringsRelId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>` +
            '</Relationships>';

        entries.push(
            { name: '[Content_Types].xml', data: textEncoder.encode(contentTypesXml) },
            { name: '_rels/.rels', data: textEncoder.encode(rootRelsXml) },
            { name: 'xl/workbook.xml', data: textEncoder.encode(workbookXml) },
            { name: 'xl/_rels/workbook.xml.rels', data: textEncoder.encode(workbookRelsXml) },
            { name: 'xl/styles.xml', data: textEncoder.encode(styles.toXml()) },
            { name: 'xl/sharedStrings.xml', data: textEncoder.encode(sharedStrings.toXml()) },
            ...sheetFiles.map((sheet) => ({ name: sheet.zipPath, data: sheet.data }))
        );

        return createZipArchive(entries);
    }
}
