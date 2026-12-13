import { Printer } from '../printer';
import { downloadBlob } from '../download';
import { Project } from '../../model/project/project.model';
import { ColorToHex } from '../../model/color/hex.model';
import type { SiteLocale } from '../../../i18n/locales';
import { exportMessages, type PrinterOptions } from '../messages';
import {
    createPaletteEntryColorMap,
    createPaletteEntryRefMap,
    foreground,
    getPaletteEntryColorKey,
    getPaletteEntryFromRefMap,
} from '../../utils/utils';
import { XlsxWorkbook, type XlsxBorder } from './ooxml';

const cellBorderStyle = { style: 'thin', color: { argb: 'FFFFFFFF' } } as const;
const emptyCellBorderStyle = {
    style: 'thin',
    color: { argb: 'FF000000' },
} as const;
const boardBorderStyle = {
    style: 'thick',
    color: { argb: 'FF000000' },
} as const;
const border: XlsxBorder = {
    top: cellBorderStyle,
    left: cellBorderStyle,
    bottom: cellBorderStyle,
    right: cellBorderStyle,
};
const emptyBorder: XlsxBorder = {
    diagonal: {
        up: true,
        down: true,
        style: 'thin',
        color: { argb: 'FF000000' },
    },
    top: emptyCellBorderStyle,
    left: emptyCellBorderStyle,
    bottom: emptyCellBorderStyle,
    right: emptyCellBorderStyle,
};
const alignment = {
    vertical: 'center',
    horizontal: 'center',
} as const;

export class XlsxPrinter implements Printer {
    name(): string {
        return 'XLSX (Beta)';
    }

    pattern(
        workbook: XlsxWorkbook,
        reducedColor: Uint8ClampedArray,
        project: Project,
        locale: SiteLocale = 'en'
    ) {
        const worksheet = workbook.addWorksheet(exportMessages(locale).pattern);

        // define all cells
        const height =
            project.boardConfiguration.nbBoardHeight *
            project.boardConfiguration.board.nbBeadPerRow;
        const width =
            project.boardConfiguration.nbBoardWidth *
            project.boardConfiguration.board.nbBeadPerRow;
        const paletteEntriesByColor = createPaletteEntryColorMap(
            project.paletteConfiguration.palettes,
            'rgb'
        );

        for (let y = 0; y < height; y++) {
            const row = worksheet.getRow(y + 1);
            for (let x = 0; x < width; x++) {
                const cell = row.getCell(x + 1);
                const colorIndex = (y * width + x) * 4;
                const paletteEntry = paletteEntriesByColor.get(
                    getPaletteEntryColorKey(
                        reducedColor[colorIndex],
                        reducedColor[colorIndex + 1],
                        reducedColor[colorIndex + 2],
                        reducedColor[colorIndex + 3],
                        'rgb'
                    )
                );
                let cellBorder: XlsxBorder;
                if (paletteEntry) {
                    const fg = `FF${ColorToHex(
                        foreground(paletteEntry.color)
                    ).substring(1)}`;
                    const bg = `FF${ColorToHex(paletteEntry.color).substring(
                        1
                    )}`;

                    let text = paletteEntry.ref;
                    if (project.exportConfiguration.useSymbols) {
                        text =
                            (project.paletteConfiguration.palettes.length > 1
                                ? paletteEntry.prefix
                                : '') + paletteEntry.symbol;
                    }
                    cell.value = text;
                    cell.font = {
                        color: {
                            argb: fg,
                        },
                    };
                    cell.fill = {
                        type: 'pattern',
                        pattern: 'solid',
                        fgColor: {
                            argb: bg,
                        },
                    };
                    cellBorder = border;
                } else {
                    cellBorder = emptyBorder;
                }
                cell.alignment = alignment;

                const onTopEdge = y === 0;
                const onLeftEdge = x === 0;
                const onBottomEdge =
                    (y + 1) % project.boardConfiguration.board.nbBeadPerRow ===
                    0;
                const onRightEdge =
                    (x + 1) % project.boardConfiguration.board.nbBeadPerRow ===
                    0;

                if (onTopEdge || onLeftEdge || onBottomEdge || onRightEdge) {
                    cellBorder = {
                        ...cellBorder,
                        ...(onTopEdge ? { top: boardBorderStyle } : {}),
                        ...(onLeftEdge ? { left: boardBorderStyle } : {}),
                        ...(onBottomEdge ? { bottom: boardBorderStyle } : {}),
                        ...(onRightEdge ? { right: boardBorderStyle } : {}),
                    };
                }
                cell.border = cellBorder;
            }
        }

        worksheet.properties.defaultRowHeight = 40;
        worksheet.properties.defaultColWidth = 40 / 7.025;
    }

    usage(
        workbook: XlsxWorkbook,
        usage: Map<string, number>,
        project: Project,
        locale: SiteLocale = 'en'
    ) {
        const copy = exportMessages(locale);
        const worksheet = workbook.addWorksheet(copy.inventory);
        const paletteEntriesByRef = createPaletteEntryRefMap(
            project.paletteConfiguration.palettes
        );

        let y = locale === 'en' ? 0 : 1;
        const refIdx = 1;
        const symbolIdx = project.exportConfiguration.useSymbols ? 2 : -1;
        const countIdx = project.exportConfiguration.useSymbols ? 3 : 2;
        if (locale !== 'en') {
            const header = worksheet.getRow(1);
            header.getCell(refIdx).value = copy.reference;
            if (symbolIdx > 0) header.getCell(symbolIdx).value = copy.symbol;
            header.getCell(countIdx).value = copy.count;
            header.font = { bold: true };
            header.alignment = alignment;
            worksheet.freezeTopRow = true;
        }

        Array.from(usage.entries())
            .sort(([, v1], [, v2]) => v2 - v1)
            .forEach(([k, v]) => {
                const row = worksheet.getRow(y + 1);
                const entry = getPaletteEntryFromRefMap(
                    paletteEntriesByRef,
                    k
                );
                const fg = `FF${ColorToHex(foreground(entry.color)).substring(
                    1
                )}`;
                const bg = `FF${ColorToHex(entry.color).substring(1)}`;
                const font = {
                    color: {
                        argb: fg,
                    },
                };
                const fill = {
                    type: 'pattern' as const,
                    pattern: 'solid' as const,
                    fgColor: {
                        argb: bg,
                    },
                };

                row.getCell(refIdx).value = entry.ref;
                row.getCell(refIdx).font = font;
                row.getCell(refIdx).fill = fill;
                row.getCell(refIdx).border = border;
                row.getCell(refIdx).alignment = alignment;

                if (project.exportConfiguration.useSymbols) {
                    const text =
                        (project.paletteConfiguration.palettes.length > 1
                            ? entry.prefix
                            : '') + entry.symbol;
                    row.getCell(symbolIdx).value = text;
                    row.getCell(symbolIdx).font = font;
                    row.getCell(symbolIdx).fill = fill;
                    row.getCell(symbolIdx).border = border;
                    row.getCell(symbolIdx).alignment = alignment;
                }

                row.getCell(countIdx).value = '' + v;
                row.getCell(countIdx).font = font;
                row.getCell(countIdx).fill = fill;
                row.getCell(countIdx).border = border;
                row.getCell(countIdx).alignment = alignment;

                y++;
            });

        worksheet.properties.defaultRowHeight = 40;
        worksheet.properties.defaultColWidth = locale === 'en' ? 40 / 7.025 : 22;
    }

    async print(
        reducedColor: Uint8ClampedArray,
        usage: Map<string, number>,
        project: Project,
        filename: string,
        { locale = 'en' }: PrinterOptions = {}
    ): Promise<void> {
        const workbook = new XlsxWorkbook();

        this.pattern(workbook, reducedColor, project, locale);
        this.usage(workbook, usage, project, locale);

        const buffer = await workbook.writeBuffer();
        downloadBlob(
            new Blob([buffer], {
                type:
                    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            }),
            `${filename}.xlsx`
        );
    }
}
