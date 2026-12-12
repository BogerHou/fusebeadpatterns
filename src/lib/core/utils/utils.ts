import { Palette, PaletteEntry } from '../model/palette/palette.model';
import { Color } from '../model/color/color.model';

import { Matching } from '../model/matching/matching.model';
import { Project } from '../model/project/project.model';
import { RendererConfiguration } from '../model/configuration/renderer-configuration.model';
import { isValidSourceCrop, type EditorSourceCrop } from './image-crop';

export type PaletteEntryColorKeyMode = 'rgb' | 'rgba';

export class ImagePosition {
    xStart: number;
    yStart: number;
    width: number;
    height: number;
    constructor(xStart: number, yStart: number, width: number, height: number) {
        this.xStart = xStart;
        this.yStart = yStart;
        this.width = width;
        this.height = height;
    }

    contains(x: number, y: number): boolean {
        if (x < this.xStart || x >= this.xStart + this.width) {
            return false;
        }
        if (y < this.yStart || y >= this.yStart + this.height) {
            return false;
        }
        return true;
    }
}

export function drawImageInsideCanvas(
    canvas: HTMLCanvasElement,
    image: HTMLImageElement,
    rendererConfiguration: RendererConfiguration,
    crop?: EditorSourceCrop | null
): ImagePosition {
    /**
     * Credit to : https://sdqali.in/blog/2013/10/03/fitting-an-image-in-to-a-canvas-object/
     */

    if (crop !== undefined && crop !== null) {
        if (!isValidSourceCrop(crop)) throw new Error('Invalid source crop.');
        if (crop.sourceWidth !== image.naturalWidth || crop.sourceHeight !== image.naturalHeight) {
            throw new Error('Source crop does not match the decoded image.');
        }
    }
    // With no crop, retain the existing image.width/height and 5-argument draw.
    const imageWidth = crop ? crop.width : image.width;
    const imageHeight = crop ? crop.height : image.height;
    const imageAspectRatio = imageWidth / imageHeight;
    const canvasAspectRatio = canvas.width / canvas.height;
    let renderableHeight: number, renderableWidth: number;

    // If image's aspect ratio is less than canvas's we fit on height
    // and place the image centrally along width
    if (imageAspectRatio < canvasAspectRatio) {
        renderableHeight = rendererConfiguration.fit
            ? canvas.height
            : imageHeight;
        renderableWidth = rendererConfiguration.fit
            ? imageWidth * (renderableHeight / imageHeight)
            : imageWidth;
    } else if (imageAspectRatio > canvasAspectRatio) {
        renderableWidth = rendererConfiguration.fit
            ? canvas.width
            : imageWidth;
        renderableHeight = rendererConfiguration.fit
            ? imageHeight * (renderableWidth / imageWidth)
            : imageHeight;
    } else {
        renderableHeight = rendererConfiguration.fit
            ? canvas.height
            : imageHeight;
        renderableWidth = rendererConfiguration.fit
            ? canvas.width
            : imageWidth;
    }

    // A valid one-pixel-wide crop must not vanish when fitted to a bead board.
    // Center cropped images using their actual integer drawing bounds; preserve
    // the historical fractional-position rounding for uncropped images.
    const rrenderableWidth = crop ? Math.max(1, Math.floor(renderableWidth)) : Math.floor(renderableWidth);
    const rrenderableHeight = crop ? Math.max(1, Math.floor(renderableHeight)) : Math.floor(renderableHeight);
    const xStart = rendererConfiguration.center
        ? (canvas.width - (crop ? rrenderableWidth : renderableWidth)) / 2
        : 0;
    const yStart = rendererConfiguration.center
        ? (canvas.height - (crop ? rrenderableHeight : renderableHeight)) / 2
        : 0;

    const rxStart = Math.floor(xStart);
    const ryStart = Math.floor(yStart);

    const ctx = canvas.getContext('2d')!;
    ctx.filter = image.style.filter;
    if (crop) {
        ctx.drawImage(image, crop.x, crop.y, crop.width, crop.height, rxStart, ryStart, rrenderableWidth, rrenderableHeight);
    } else {
        ctx.drawImage(image, rxStart, ryStart, rrenderableWidth, rrenderableHeight);
    }
    return new ImagePosition(
        rxStart,
        ryStart,
        rrenderableWidth,
        rrenderableHeight
    );
}

export function reduceColor(
    canvas: HTMLCanvasElement,
    project: Project,
    drawingPosition: ImagePosition
): ImageData {
    const context = canvas.getContext('2d', {
        willReadFrequently: true,
    })!;
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    reduceColorPixels(imageData.data, canvas.width, canvas.height, {
        palettes: project.paletteConfiguration.palettes,
        matching: project.matchingConfiguration.matching,
        dithering: project.ditheringConfiguration,
        drawingPosition: {
            x: drawingPosition.xStart,
            y: drawingPosition.yStart,
            width: drawingPosition.width,
            height: drawingPosition.height,
        },
    });

    return imageData;
}

export interface ReduceColorPixelsOptions {
    palettes: Palette[];
    matching: Matching;
    dithering: { enable: boolean; hardness: number };
    drawingPosition: { x: number; y: number; width: number; height: number };
}

// Bound per-conversion memory even for photographs with mostly unique colors.
const MAX_COLOR_MATCH_CACHE_ENTRIES = 4096;

/** Quantize RGBA pixels in place without requiring Canvas or other DOM APIs. */
export function reduceColorPixels(
    data: Uint8ClampedArray,
    width: number,
    height: number,
    options: ReduceColorPixelsOptions
): Uint8ClampedArray {
    const enabledPaletteEntries = getEnabledPaletteEntries(options.palettes);
    const matchedColors = new Map<number, PaletteEntry>();
    const minX = options.drawingPosition.x;
    const maxX = minX + options.drawingPosition.width;
    const minY = options.drawingPosition.y;
    const maxY = minY + options.drawingPosition.height;
    const ditherEnabled = options.dithering.enable;
    const hardnessScale = options.dithering.hardness / 100;
    const diffuse = ditherEnabled && hardnessScale !== 0;
    const w7 = (hardnessScale * 7) / 16;
    const w3 = (hardnessScale * 3) / 16;
    const w5 = (hardnessScale * 5) / 16;
    const w1 = (hardnessScale * 1) / 16;
    const rowStride = width * 4;
    const lookupColor = new Color(0, 0, 0, 0);

    for (let y = 0; y < height; y++) {
        const rowOffset = y * rowStride;
        const nextY = y + 1;
        const nextYInBounds = nextY >= minY && nextY < maxY;
        const yInBounds = y >= minY && y < maxY;
        const nextRowOffset = rowOffset + rowStride;

        for (let x = 0; x < width; x++) {
            const idx = rowOffset + x * 4;
            const a = data[idx + 3];
            if (a === 0) continue;

            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];

            // Read after diffusion so a changed pixel never reuses its
            // original image color's match. Alpha participates in matching.
            const key =
                (((r & 0xff) << 24) |
                    ((g & 0xff) << 16) |
                    ((b & 0xff) << 8) |
                    (a & 0xff)) >>>
                0;
            let closestPaletteEntry = matchedColors.get(key);
            if (!closestPaletteEntry) {
                lookupColor.r = r;
                lookupColor.g = g;
                lookupColor.b = b;
                lookupColor.a = a;
                closestPaletteEntry = getClosestPaletteEntryFromEntries(
                    enabledPaletteEntries,
                    lookupColor,
                    options.matching
                );
                if (matchedColors.size < MAX_COLOR_MATCH_CACHE_ENTRIES) {
                    matchedColors.set(key, closestPaletteEntry);
                }
            }

            const matched = closestPaletteEntry.color;
            data[idx] = matched.r;
            data[idx + 1] = matched.g;
            data[idx + 2] = matched.b;
            data[idx + 3] = matched.a;

            if (diffuse) {
                const errR = r - matched.r;
                const errG = g - matched.g;
                const errB = b - matched.b;
                const rightX = x + 1;

                if (yInBounds && rightX >= minX && rightX < maxX) {
                    const nIdx = idx + 4;
                    data[nIdx] += errR * w7;
                    data[nIdx + 1] += errG * w7;
                    data[nIdx + 2] += errB * w7;
                }
                if (nextYInBounds) {
                    const leftX = x - 1;
                    if (leftX >= minX && leftX < maxX) {
                        const nIdx = nextRowOffset + leftX * 4;
                        data[nIdx] += errR * w3;
                        data[nIdx + 1] += errG * w3;
                        data[nIdx + 2] += errB * w3;
                    }
                    if (x >= minX && x < maxX) {
                        const nIdx = nextRowOffset + x * 4;
                        data[nIdx] += errR * w5;
                        data[nIdx + 1] += errG * w5;
                        data[nIdx + 2] += errB * w5;
                    }
                    if (rightX >= minX && rightX < maxX) {
                        const nIdx = nextRowOffset + rightX * 4;
                        data[nIdx] += errR * w1;
                        data[nIdx + 1] += errG * w1;
                        data[nIdx + 2] += errB * w1;
                    }
                }
            }
        }
    }

    return data;
}

export function getClosestPaletteEntry(
    palettes: Palette[],
    color: Color,
    matching: Matching
): PaletteEntry {
    return getClosestPaletteEntryFromEntries(
        getEnabledPaletteEntries(palettes),
        color,
        matching
    );
}

export function clearNode(node: Element) {
    while (node.firstChild) {
        node.removeChild(node.firstChild);
    }
}

export function parsePalette(json: unknown): Palette {
    try {
        return JSON.parse(JSON.stringify(json)) as Palette;
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : String(e);
        throw new Error(`Invalid palette : ${message}`);
    }
}

export function computeUsage(
    colors: Uint8ClampedArray,
    palettes: Palette[]
): Map<string, number> {
    const usage = new Map<string, number>();
    const entriesByColor = createPaletteEntryColorMap(palettes);

    for (let index = 0; index < colors.length; index += 4) {
        const entry = entriesByColor.get(
            getPaletteEntryColorKey(
                colors[index],
                colors[index + 1],
                colors[index + 2],
                colors[index + 3]
            )
        );

        if (entry) {
            usage.set(entry.ref, (usage.get(entry.ref) || 0) + 1);
        }
    }

    return usage;
}

export function countBeads(usage: Map<string, number>): number {
    return Array.from(usage.values()).reduce((total, value) => total + value, 0);
}

export function hasUsageUnderPercent(
    percent: number,
    usage: Map<string, number>
) {
    const total = countBeads(usage);
    const lowerBound = total * (percent / 100);
    return Array.from(usage.values()).find((value) => value < lowerBound);
}

export function removeColorUnderPercent(
    percent: number,
    usage: Map<string, number>,
    palettes: Palette[]
) {
    const total = countBeads(usage);
    const lowerBound = total * (percent / 100);
    const refsToDisable = new Set(
        Array.from(usage.entries())
            .filter(([, value]) => value < lowerBound)
            .map(([ref]) => ref)
    );

    getPaletteEntries(palettes)
        .filter((entry) => refsToDisable.has(entry.ref))
        .forEach((entry) => {
            entry.enabled = false;
        });
}

export function getPaletteEntryByColorRef(
    palettes: Palette[],
    ref: string
): PaletteEntry {
    return getPaletteEntryFromRefMap(createPaletteEntryRefMap(palettes), ref);
}

export function createPaletteEntryRefMap(
    palettes: Palette[]
): Map<string, PaletteEntry> {
    const entriesByRef = new Map<string, PaletteEntry>();

    getPaletteEntries(palettes).forEach((entry) => {
        if (entry.enabled && !entriesByRef.has(entry.ref)) {
            entriesByRef.set(entry.ref, entry);
        }
    });

    return entriesByRef;
}

export function getPaletteEntryFromRefMap(
    entriesByRef: Map<string, PaletteEntry>,
    ref: string
): PaletteEntry {
    const entry = entriesByRef.get(ref);

    if (!entry) {
        throw new Error(`No enabled palette entry found for color ref "${ref}".`);
    }

    return entry;
}

export function foreground(color: Color): Color {
    if (0.299 * color.r + 0.587 * color.g + 0.114 * color.b > 255 / 2) {
        return new Color(0, 0, 0, 255);
    }
    return new Color(255, 255, 255, 255);
}

export function createPaletteEntryColorMap(
    palettes: Palette[],
    keyMode: PaletteEntryColorKeyMode = 'rgba'
): Map<number, PaletteEntry> {
    const entriesByColor = new Map<number, PaletteEntry>();

    getPaletteEntries(palettes).forEach((entry) => {
        const key = getPaletteEntryColorKey(
            entry.color.r,
            entry.color.g,
            entry.color.b,
            entry.color.a,
            keyMode
        );

        const existing = entriesByColor.get(key);
        // Prefer a color that matching can use, but retain disabled-only colors
        // so existing hand-edited pixels still appear in usage and exports.
        if (!existing || (!existing.enabled && entry.enabled)) {
            entriesByColor.set(key, entry);
        }
    });

    return entriesByColor;
}

export function getPaletteEntryColorKey(
    r: number,
    g: number,
    b: number,
    a = 255,
    keyMode: PaletteEntryColorKeyMode = 'rgba'
): number {
    return keyMode === 'rgb'
        ? getPackedColorKey(r, g, b, 255)
        : getPackedColorKey(r, g, b, a);
}

function getPaletteEntries(palettes: Palette[]): PaletteEntry[] {
    return palettes.flatMap((palette) => palette.entries);
}

function getEnabledPaletteEntries(palettes: Palette[]): PaletteEntry[] {
    return getPaletteEntries(palettes).filter((entry) => entry.enabled);
}

function getClosestPaletteEntryFromEntries(
    entries: PaletteEntry[],
    color: Color,
    matching: Matching
): PaletteEntry {
    const firstEntry = entries[0];

    if (!firstEntry) {
        throw new Error('No enabled palette entries are available.');
    }

    let closestEntry = firstEntry;
    let closestDelta = matching.delta(firstEntry.color, color);

    for (let i = 1; i < entries.length; i++) {
        const entry = entries[i];
        const delta = matching.delta(entry.color, color);

        if (delta < closestDelta) {
            closestEntry = entry;
            closestDelta = delta;
        }
    }

    return closestEntry;
}

function getPackedColorKey(r: number, g: number, b: number, a: number): number {
    return (
        (((r & 0xff) << 24) |
            ((g & 0xff) << 16) |
            ((b & 0xff) << 8) |
            (a & 0xff)) >>>
        0
    );
}
