import type { SiteLocale } from '@/lib/i18n/locales';

const COPY = {
    en: { label: 'Share this pattern', copied: 'Link copied.', manual: 'Select and copy the link above.', cancelled: 'Sharing wasn’t completed. You can copy the link instead.', failed: 'Couldn’t open sharing. You can copy the link instead.', copying: 'Copying…', copy: 'Copy link', sharing: 'Sharing…', share: 'Share…' },
    de: { label: 'Diese Vorlage teilen', copied: 'Link kopiert.', manual: 'Markiere und kopiere den Link oben.', cancelled: 'Nicht geteilt. Du kannst stattdessen den Link kopieren.', failed: 'Teilen konnte nicht geöffnet werden. Kopiere stattdessen den Link.', copying: 'Wird kopiert…', copy: 'Link kopieren', sharing: 'Wird geteilt…', share: 'Teilen…' },
    fr: { label: 'Partager ce modèle', copied: 'Lien copié.', manual: 'Sélectionnez et copiez le lien ci-dessus.', cancelled: 'Le partage n’a pas été terminé. Vous pouvez copier le lien.', failed: 'Impossible d’ouvrir le partage. Vous pouvez copier le lien.', copying: 'Copie…', copy: 'Copier le lien', sharing: 'Partage…', share: 'Partager…' },
    ja: { label: 'この図案を共有', copied: 'リンクをコピーしました。', manual: '上のリンクを選択してコピーしてください。', cancelled: '共有は完了していません。リンクをコピーできます。', failed: '共有を開けませんでした。リンクをコピーできます。', copying: 'コピー中…', copy: 'リンクをコピー', sharing: '共有中…', share: '共有…' },
} as const;

export type PatternShareCopy = (typeof COPY)[SiteLocale];

export function getPatternShareCopy(locale: SiteLocale = 'en'): PatternShareCopy {
    return COPY[locale];
}
