import type { SiteLocale } from '../i18n/locales';
import { PixelGridError, type PixelGridErrorCode } from './errors';

export const PIXEL_GRID_UNKNOWN_ERRORS: Record<SiteLocale, string> = {
    en: 'This operation could not be completed. Your drawing was kept. Please try again.',
    de: 'Dieser Vorgang konnte nicht abgeschlossen werden. Deine Zeichnung wurde beibehalten. Bitte versuche es erneut.',
    fr: 'Cette opération n’a pas abouti. Votre dessin est conservé. Veuillez réessayer.',
    ja: '操作を完了できませんでした。現在の画像は保持されています。もう一度お試しください。',
};

// Exhaustive core-code mapping; arbitrary browser/extension messages never leak into localized UI.
export const FRENCH_PIXEL_GRID_ERRORS: Record<PixelGridErrorCode, string> = {
    WORKSPACE_TOO_LARGE: 'Les espaces de travail doivent faire 32 Mio maximum.',
    WORKSPACE_UNSUPPORTED_FORMAT: 'Choisissez un espace de travail Pixel Grid (format pixel-grid-workspace, version 1).',
    WORKSPACE_INVALID: 'Le fichier de travail est incomplet ou contient des données non prises en charge.',
    INVALID_DIMENSIONS: 'Utilisez des dimensions entières de 1 à 128, avec au maximum 16 384 pixels.',
    PIXEL_DATA_LENGTH: 'La quantité de données de pixels ne correspond pas aux dimensions de la toile.',
    INVALID_RGBA_CHANNELS: 'Les valeurs RGBA doivent être des entiers compris entre 0 et 255.',
    INVALID_PIXEL_POSITION: 'Les positions des pixels doivent être des nombres entiers.',
    INVALID_RESIZE_MODE: 'Choisissez de conserver les proportions, de recadrer au centre ou d’étirer l’image.',
    SOURCE_IMAGE_LIMIT: 'L’image décodée dépasse les dimensions maximales autorisées.',
    INVALID_HISTORY_LIMIT: 'L’historique doit conserver un nombre positif d’opérations.',
    PROJECT_TOO_LARGE: 'Les projets doivent faire 512 Kio maximum.',
    PROJECT_INVALID_JSON: 'Le projet ne contient pas de JSON valide.',
    PROJECT_UNSUPPORTED_FORMAT: 'Choisissez un projet Pixel Grid (format pixel-grid-project, version 1). Les projets de perles ne sont pas compatibles.',
    PROJECT_MISSING_FIELDS: 'Des champs obligatoires sont absents du projet.',
    PROJECT_UNSUPPORTED_FIELDS: 'Le projet contient des champs non pris en charge.',
    IMAGE_FILE_SIZE: 'Choisissez une image de 8 Mio maximum.',
    PNG_INCOMPLETE_CHUNK: 'Le fichier PNG contient un bloc incomplet.',
    PNG_ANIMATED: 'Les PNG animés ne sont pas pris en charge. Choisissez un PNG fixe.',
    JPEG_INVALID_MARKER: 'Le fichier JPEG contient un marqueur invalide.',
    JPEG_INCOMPLETE_SEGMENT: 'Le fichier JPEG contient un segment incomplet.',
    JPEG_INVALID_DIMENSIONS: 'Les dimensions du fichier JPEG sont invalides.',
    WEBP_INCOMPLETE_CHUNK: 'Le fichier WebP contient un bloc incomplet.',
    WEBP_ANIMATED: 'Les WebP animés ne sont pas pris en charge. Choisissez une image fixe.',
    IMAGE_UNSUPPORTED_FORMAT: 'Formats acceptés : PNG, JPEG et WebP fixes. Les fichiers SVG et GIF ne sont pas pris en charge.',
    IMAGE_MIME_MISMATCH: 'Le contenu de l’image ne correspond pas au type de fichier indiqué.',
    IMAGE_DIMENSIONS_LIMIT: 'L’image d’origine doit faire au maximum 2 048 × 2 048 pixels, soit 4 194 304 pixels.',
    PNG_EXPORT_UNSUPPORTED: 'Ce navigateur ne permet pas l’exportation PNG avec les valeurs RGBA exactes. Enregistrez le projet ou utilisez un navigateur compatible avec CompressionStream.',
    COLOR_LIMIT_INVALID: 'Choisissez les couleurs d’origine ou une limite de 8, 16, 32 ou 64 couleurs.',
    PNG_SCALE_INVALID: 'Choisissez un agrandissement du PNG de 1, 2, 4, 8 ou 16 fois.',
};

export const JAPANESE_PIXEL_GRID_ERRORS: Record<PixelGridErrorCode, string> = {
    WORKSPACE_TOO_LARGE: '作業ファイルは32 MiB以下にしてください。',
    WORKSPACE_UNSUPPORTED_FORMAT: 'Pixel Gridの作業ファイル（pixel-grid-workspace、バージョン1）を選んでください。',
    WORKSPACE_INVALID: '作業ファイルの内容が不完全か、対応していないデータが含まれています。',
    INVALID_DIMENSIONS: '幅と高さは1〜128の整数、合計16,384ピクセル以内にしてください。',
    PIXEL_DATA_LENGTH: 'ピクセルデータの量がキャンバスのサイズと一致しません。',
    INVALID_RGBA_CHANNELS: 'RGBAの値は0〜255の整数にしてください。',
    INVALID_PIXEL_POSITION: 'ピクセルの位置は整数で指定してください。',
    INVALID_RESIZE_MODE: '「縦横比を保つ」「中央で切り抜く」「引き伸ばす」のいずれかを選んでください。',
    SOURCE_IMAGE_LIMIT: '読み込んだ画像がサイズの上限を超えています。',
    INVALID_HISTORY_LIMIT: '元に戻せる操作数は1以上の整数にしてください。',
    PROJECT_TOO_LARGE: 'プロジェクトは512 KiB以下にしてください。',
    PROJECT_INVALID_JSON: 'プロジェクトのJSON形式が正しくありません。',
    PROJECT_UNSUPPORTED_FORMAT: 'Pixel Gridプロジェクト（形式：pixel-grid-project、バージョン1）を選んでください。ビーズ図案のプロジェクトは開けません。',
    PROJECT_MISSING_FIELDS: 'プロジェクトに必要な項目がありません。',
    PROJECT_UNSUPPORTED_FIELDS: 'プロジェクトに対応していない項目が含まれています。',
    IMAGE_FILE_SIZE: '8 MiB以下の画像を選んでください。',
    PNG_INCOMPLETE_CHUNK: 'PNGファイルの一部のデータが欠けています。',
    PNG_ANIMATED: 'アニメーションPNGには対応していません。静止PNGを選んでください。',
    JPEG_INVALID_MARKER: 'JPEGファイルの形式が正しくありません。',
    JPEG_INCOMPLETE_SEGMENT: 'JPEGファイルの一部のデータが欠けています。',
    JPEG_INVALID_DIMENSIONS: 'JPEGファイルの画像サイズが正しくありません。',
    WEBP_INCOMPLETE_CHUNK: 'WebPファイルの一部のデータが欠けています。',
    WEBP_ANIMATED: 'アニメーションWebPには対応していません。静止画像を選んでください。',
    IMAGE_UNSUPPORTED_FORMAT: '静止PNG・JPEG・WebPに対応しています。SVGとGIFは読み込めません。',
    IMAGE_MIME_MISMATCH: '画像の内容とファイル形式が一致しません。',
    IMAGE_DIMENSIONS_LIMIT: '元画像は2,048 × 2,048ピクセル、合計4,194,304ピクセル以内にしてください。',
    PNG_EXPORT_UNSUPPORTED: 'このブラウザーではRGBA値を正確に保つPNGを書き出せません。プロジェクトを保存するか、CompressionStreamに対応したブラウザーを使ってください。',
    COLOR_LIMIT_INVALID: '元の色、または8・16・32・64色の上限を選んでください。',
    PNG_SCALE_INVALID: 'PNGの拡大倍率は1・2・4・8・16倍から選んでください。',
};

export const GERMAN_PIXEL_GRID_ERRORS: Record<PixelGridErrorCode, string> = {
    WORKSPACE_TOO_LARGE: 'Vollständige Arbeitsstände dürfen höchstens 32 MiB groß sein.',
    WORKSPACE_UNSUPPORTED_FORMAT: 'Wähle einen Pixel-Grid-Arbeitsstand (Format pixel-grid-workspace, Version 1).',
    WORKSPACE_INVALID: 'Der Arbeitsstand ist unvollständig oder enthält nicht unterstützte Daten.',
    INVALID_DIMENSIONS: 'Verwende ganze Zahlen von 1 bis 128 für Breite und Höhe, mit höchstens 16.384 Pixeln.',
    PIXEL_DATA_LENGTH: 'Die Menge der Pixeldaten stimmt nicht mit den Maßen der Zeichenfläche überein.',
    INVALID_RGBA_CHANNELS: 'RGBA-Werte müssen ganze Zahlen zwischen 0 und 255 sein.',
    INVALID_PIXEL_POSITION: 'Pixelpositionen müssen ganze Zahlen sein.',
    INVALID_RESIZE_MODE: 'Wähle Seitenverhältnis erhalten, Mittig zuschneiden oder Strecken.',
    SOURCE_IMAGE_LIMIT: 'Das dekodierte Bild überschreitet die erlaubte Bildgröße.',
    INVALID_HISTORY_LIMIT: 'Die Anzahl der gespeicherten Verlaufsschritte muss positiv sein.',
    PROJECT_TOO_LARGE: 'Projekte dürfen höchstens 512 KiB groß sein.',
    PROJECT_INVALID_JSON: 'Das Projekt enthält kein gültiges JSON.',
    PROJECT_UNSUPPORTED_FORMAT: 'Wähle ein Pixel-Grid-Projekt (Format pixel-grid-project, Version 1). Bügelperlen-Projekte sind nicht kompatibel.',
    PROJECT_MISSING_FIELDS: 'Im Projekt fehlen erforderliche Felder.',
    PROJECT_UNSUPPORTED_FIELDS: 'Das Projekt enthält nicht unterstützte Felder.',
    IMAGE_FILE_SIZE: 'Wähle ein Bild mit höchstens 8 MiB.',
    PNG_INCOMPLETE_CHUNK: 'Die PNG-Datei enthält einen unvollständigen Datenblock.',
    PNG_ANIMATED: 'Animierte PNGs werden nicht unterstützt. Wähle ein unbewegtes PNG.',
    JPEG_INVALID_MARKER: 'Die JPEG-Datei enthält eine ungültige Markierung.',
    JPEG_INCOMPLETE_SEGMENT: 'Die JPEG-Datei enthält ein unvollständiges Segment.',
    JPEG_INVALID_DIMENSIONS: 'Die Bildmaße der JPEG-Datei sind ungültig.',
    WEBP_INCOMPLETE_CHUNK: 'Die WebP-Datei enthält einen unvollständigen Datenblock.',
    WEBP_ANIMATED: 'Animierte WebP-Dateien werden nicht unterstützt. Wähle ein unbewegtes Bild.',
    IMAGE_UNSUPPORTED_FORMAT: 'Unterstützt werden unbewegte PNG-, JPEG- und WebP-Dateien. SVG und GIF werden nicht unterstützt.',
    IMAGE_MIME_MISMATCH: 'Der Bildinhalt stimmt nicht mit dem angegebenen Dateityp überein.',
    IMAGE_DIMENSIONS_LIMIT: 'Das Originalbild darf höchstens 2.048 × 2.048 Pixel und insgesamt 4.194.304 Pixel haben.',
    PNG_EXPORT_UNSUPPORTED: 'Dieser Browser unterstützt keinen PNG-Export mit exakten RGBA-Werten. Speichere das Projekt oder nutze einen Browser mit CompressionStream-Unterstützung.',
    COLOR_LIMIT_INVALID: 'Wähle Originalfarben oder eine Grenze von 8, 16, 32 oder 64 Farben.',
    PNG_SCALE_INVALID: 'Wähle eine PNG-Vergrößerung von 1, 2, 4, 8 oder 16.',
};

const translatedErrors = { de: GERMAN_PIXEL_GRID_ERRORS, fr: FRENCH_PIXEL_GRID_ERRORS, ja: JAPANESE_PIXEL_GRID_ERRORS };

export function formatPixelGridCoreError(error: PixelGridError, locale: SiteLocale): string {
    if (locale === 'en') return error.message;
    return translatedErrors[locale][error.code] ?? PIXEL_GRID_UNKNOWN_ERRORS[locale];
}
