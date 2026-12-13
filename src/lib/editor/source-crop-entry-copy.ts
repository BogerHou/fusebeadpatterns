import type { SiteLocale } from '../i18n/locales';

export type SourceCropEntryCopy = typeof copy.en;

const copy = {
    en: {
        open: 'Crop image',
        applied: 'Image cropped',
        pixelUnit: 'pixels',
        cancel: 'Cancel',
        wait: 'Wait for the current conversion to finish, then try again.',
        invalid: 'Enter whole pixels within the image. Width and height must be at least 1.',
        error: 'The new pattern could not be generated. Your current pattern is unchanged. Try again or cancel.',
        uploadError: 'This image could not be converted. Your current pattern is unchanged. Try another image.',
    },
    de: {
        open: 'Bild zuschneiden',
        applied: 'Bild zugeschnitten',
        pixelUnit: 'Pixel',
        cancel: 'Abbrechen',
        wait: 'Warte, bis die aktuelle Umwandlung abgeschlossen ist, und versuche es dann erneut.',
        invalid: 'Gib ganze Pixel innerhalb des Bildes ein. Breite und Höhe müssen mindestens 1 sein.',
        error: 'Die neue Vorlage konnte nicht erstellt werden. Deine aktuelle Vorlage bleibt unverändert. Versuche es erneut oder brich ab.',
        uploadError: 'Dieses Bild konnte nicht umgewandelt werden. Deine aktuelle Vorlage bleibt unverändert. Versuche ein anderes Bild.',
    },
    fr: {
        open: 'Recadrer l’image',
        applied: 'Image recadrée',
        pixelUnit: 'pixels',
        cancel: 'Annuler',
        wait: 'Attendez la fin de la conversion en cours, puis réessayez.',
        invalid: 'Saisissez des pixels entiers dans les limites de l’image. La largeur et la hauteur doivent être au moins égales à 1.',
        error: 'Impossible de créer le nouveau modèle. Votre modèle actuel est inchangé. Réessayez ou annulez.',
        uploadError: 'Impossible de convertir cette image. Votre modèle actuel est inchangé. Essayez une autre image.',
    },
    ja: {
        open: '画像を切り抜く',
        applied: '切り抜き済み',
        pixelUnit: 'ピクセル',
        cancel: 'キャンセル',
        wait: '現在の変換が完了してから、もう一度お試しください。',
        invalid: '画像の範囲内の整数を入力してください。幅と高さは1ピクセル以上にしてください。',
        error: '新しい図案を作成できませんでした。今の図案は変更されていません。再試行するかキャンセルしてください。',
        uploadError: 'この画像を変換できませんでした。今の図案は変更されていません。別の画像を試してください。',
    },
} satisfies Record<SiteLocale, Record<string, string>>;

export const getSourceCropEntryCopy = (locale: SiteLocale): SourceCropEntryCopy => copy[locale];
