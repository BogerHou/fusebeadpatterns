import type { PixelGridLocale } from './messages';

const en = {
    open: 'Choose image area',
    summary: (x: number, y: number, width: number, height: number) => `Selected area: left ${x}, top ${y}, ${width} × ${height} source pixels.`,
    wholeSummary: 'Using the whole original image.',
    applied: 'Image area selected. Reconvert to update the drawing. Undo does not change the selection.',
};

type CropEntryCopy = typeof en;

const de: CropEntryCopy = {
    open: 'Bildbereich wählen',
    summary: (x, y, width, height) => `Auswahl: links ${x}, oben ${y}, ${width} × ${height} Originalpixel.`,
    wholeSummary: 'Das gesamte Originalbild wird verwendet.',
    applied: 'Bildbereich ausgewählt. Wandle das Bild erneut um, um die Zeichnung zu ändern. Rückgängig verändert die Auswahl nicht.',
};

const fr: CropEntryCopy = {
    open: 'Choisir une zone de l’image',
    summary: (x, y, width, height) => `Zone : gauche ${x}, haut ${y}, ${width} × ${height} pixels d’origine.`,
    wholeSummary: 'Toute l’image d’origine est utilisée.',
    applied: 'Zone sélectionnée. Reconvertissez pour modifier le dessin. L’annulation ne change pas la sélection.',
};

const ja: CropEntryCopy = {
    open: '画像の範囲を選ぶ',
    summary: (x, y, width, height) => `選択範囲：左${x}、上${y}、元画像の${width} × ${height}ピクセル。`,
    wholeSummary: '元画像全体を使用します。',
    applied: '範囲を選びました。再変換すると描画に反映されます。元に戻す操作では範囲は変わりません。',
};

export const PIXEL_CROP_ENTRY_COPY: Record<PixelGridLocale, CropEntryCopy> = { en, de, fr, ja };
