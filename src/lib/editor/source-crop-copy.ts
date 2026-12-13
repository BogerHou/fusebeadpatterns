import type { SiteLocale } from '../i18n/locales';
import { getSourceCropEntryCopy } from './source-crop-entry-copy';

const copy = {
    en: {
        ...getSourceCropEntryCopy('en'),
        title: 'Choose the part to turn into beads',
        summary: 'Keep the subject, leave out extra background. Your original image stays saved.',
        instruction: 'Drag inside the selection to move it, drag a corner to resize, or draw a new box outside it. You can also enter pixel coordinates below.',
        regenerationWarning: 'Apply generates a new pattern and replaces hand-edited beads. Cancel keeps your current pattern.',
        preview: 'Original image with crop selection', loading: 'Loading the original image…',
        loadError: 'This original image could not be opened. Your current pattern is unchanged.',
        left: 'Left (px)', top: 'Top (px)', width: 'Width (px)', height: 'Height (px)',
        whole: 'Use whole image', apply: 'Apply and generate', busy: 'Generating…',
        dimensions: 'Original image', selection: 'Selected area',
        nw: 'Top-left corner', ne: 'Top-right corner', sw: 'Bottom-left corner', se: 'Bottom-right corner',
    },
    de: {
        ...getSourceCropEntryCopy('de'),
        title: 'Bildausschnitt für die Perlen wählen',
        summary: 'Wähle dein Motiv ohne unnötigen Hintergrund. Das Originalbild bleibt gespeichert.',
        instruction: 'Verschiebe den Ausschnitt, ziehe eine Ecke oder zeichne außerhalb einen neuen Rahmen. Unten kannst du auch Pixelkoordinaten eingeben.',
        regenerationWarning: 'Anwenden erstellt die Vorlage neu und ersetzt von Hand bearbeitete Perlen. Abbrechen behält deine aktuelle Vorlage.',
        preview: 'Originalbild mit ausgewähltem Ausschnitt', loading: 'Originalbild wird geladen…',
        loadError: 'Das Originalbild konnte nicht geöffnet werden. Deine aktuelle Vorlage bleibt unverändert.',
        left: 'Links (px)', top: 'Oben (px)', width: 'Breite (px)', height: 'Höhe (px)',
        whole: 'Ganzes Bild verwenden', apply: 'Anwenden und erstellen', busy: 'Wird erstellt…',
        dimensions: 'Originalbild', selection: 'Bildausschnitt',
        nw: 'Ecke oben links', ne: 'Ecke oben rechts', sw: 'Ecke unten links', se: 'Ecke unten rechts',
    },
    fr: {
        ...getSourceCropEntryCopy('fr'),
        title: 'Choisir la partie à convertir en perles',
        summary: 'Gardez le sujet et retirez le fond superflu. L’image originale reste enregistrée.',
        instruction: 'Déplacez la sélection, faites glisser un coin ou tracez un nouveau cadre à l’extérieur. Vous pouvez aussi saisir les coordonnées en pixels ci-dessous.',
        regenerationWarning: 'Appliquer crée un nouveau modèle et remplace les perles retouchées à la main. Annuler conserve votre modèle actuel.',
        preview: 'Image originale avec la zone de recadrage', loading: 'Chargement de l’image originale…',
        loadError: 'Impossible d’ouvrir l’image originale. Votre modèle actuel est inchangé.',
        left: 'Gauche (px)', top: 'Haut (px)', width: 'Largeur (px)', height: 'Hauteur (px)',
        whole: 'Utiliser toute l’image', apply: 'Appliquer et créer', busy: 'Création…',
        dimensions: 'Image originale', selection: 'Zone sélectionnée',
        nw: 'Coin supérieur gauche', ne: 'Coin supérieur droit', sw: 'Coin inférieur gauche', se: 'Coin inférieur droit',
    },
    ja: {
        ...getSourceCropEntryCopy('ja'),
        title: 'ビーズにする範囲を選ぶ',
        summary: '作りたい部分を残して、余分な背景を除きます。元の画像は保存されます。',
        instruction: '枠の内側をドラッグして移動、角をドラッグして大きさを変更できます。枠の外側から新しい範囲を描くこともできます。下の欄にはピクセル単位で入力できます。',
        regenerationWarning: '適用すると図案を作り直し、手作業で修正したビーズも置き換わります。キャンセルすると今の図案を保持します。',
        preview: '元の画像と切り抜き範囲', loading: '元の画像を読み込み中…',
        loadError: '元の画像を開けませんでした。今の図案は変更されていません。',
        left: '左端（px）', top: '上端（px）', width: '幅（px）', height: '高さ（px）',
        whole: '画像全体を使う', apply: '適用して図案を作る', busy: '図案を作成中…',
        dimensions: '元の画像', selection: '選択範囲',
        nw: '左上の角', ne: '右上の角', sw: '左下の角', se: '右下の角',
    },
} satisfies Record<SiteLocale, Record<string, string>>;

export const getSourceCropCopy = (locale: SiteLocale) => copy[locale];
