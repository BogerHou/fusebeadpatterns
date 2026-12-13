import type { SiteLocale } from '../i18n/locales';

export type SourceBackgroundEntryCopy = typeof copy.en;

const copy = {
    en: {
        open: 'Remove background',
        applied: 'Background settings applied',
        invalid: 'Enter a six-digit hex color and a whole tolerance from 0 to 255.',
        limitError: 'This image area is too large to process. Crop it to at most 8 million pixels and 16,384 pixels per side, then try again.',
        error: 'The new pattern could not be generated. Your current pattern is unchanged. Retry or cancel.',
    },
    de: {
        open: 'Hintergrund entfernen',
        applied: 'Hintergrundeinstellungen angewendet',
        invalid: 'Gib eine sechsstellige Hex-Farbe und eine ganze Toleranz von 0 bis 255 ein.',
        limitError: 'Dieser Bildausschnitt ist zu groß. Schneide ihn auf höchstens 8 Millionen Pixel und 16.384 Pixel je Seite zu und versuche es erneut.',
        error: 'Die neue Vorlage konnte nicht erstellt werden. Deine aktuelle Vorlage bleibt unverändert. Versuche es erneut oder brich ab.',
    },
    fr: {
        open: 'Retirer le fond',
        applied: 'Réglages du fond appliqués',
        invalid: 'Saisissez une couleur hexadécimale à six chiffres et une tolérance entière de 0 à 255.',
        limitError: 'Cette zone est trop grande. Recadrez-la à 8 millions de pixels au maximum et 16 384 pixels par côté, puis réessayez.',
        error: 'Impossible de créer le nouveau modèle. Votre modèle actuel est inchangé. Réessayez ou annulez.',
    },
    ja: {
        open: '背景を除く',
        applied: '背景の設定を適用しました',
        invalid: '6桁の16進数の色と、0〜255の整数の許容値を入力してください。',
        limitError: 'この範囲は大きすぎます。切り抜きで800万ピクセル以下、各辺16,384ピクセル以下にしてから再試行してください。',
        error: '新しい図案を作成できませんでした。今の図案は変更されていません。再試行するかキャンセルしてください。',
    },
} satisfies Record<SiteLocale, Record<string, string>>;

export const getSourceBackgroundEntryCopy = (locale: SiteLocale): SourceBackgroundEntryCopy => copy[locale];
