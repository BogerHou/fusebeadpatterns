import { validateShapeState, type BlockShapeState } from './project';

export type ShapePdfPage = { kind: 'summary' | 'layer' | 'tile'; layer: number; x: number; z: number; width: number; depth: number };
export const SHAPE_PDF_TILE = 56;

export function planShapePdf(input: BlockShapeState, allLayers: boolean) {
    const state = validateShapeState(input);
    if (typeof allLayers !== 'boolean') throw new Error('INVALID_OPTIONS');
    const widthMm = state.paper === 'a4' ? 210 : 215.9, heightMm = state.paper === 'a4' ? 297 : 279.4;
    const cellMm = Math.min(8, (widthMm - 48) / state.spec.width, (heightMm - 100) / state.spec.depth);
    const pages: ShapePdfPage[] = [];
    if (allLayers && state.spec.height > 1) pages.push({ kind: 'summary', layer: 0, x: 0, z: 0, width: state.spec.width, depth: state.spec.depth });
    const layers = allLayers ? Array.from({ length: state.spec.height }, (_, y) => y) : [state.layer];
    for (const layer of layers) {
        pages.push({ kind: 'layer', layer, x: 0, z: 0, width: state.spec.width, depth: state.spec.depth });
        if (cellMm < 3) for (let z = 0; z < state.spec.depth; z += SHAPE_PDF_TILE) for (let x = 0; x < state.spec.width; x += SHAPE_PDF_TILE) {
            pages.push({ kind: 'tile', layer, x, z, width: Math.min(SHAPE_PDF_TILE, state.spec.width - x), depth: Math.min(SHAPE_PDF_TILE, state.spec.depth - z) });
        }
    }
    return { state, pages, widthMm, heightMm, cellMm };
}
