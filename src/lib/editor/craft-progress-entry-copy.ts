import type { SiteLocale } from '../i18n/locales';

export type CraftProgressEntryCopy = {
    open: string;
    openError: string;
    applySettingsHint: string;
    loading: string;
};

export const CRAFT_PROGRESS_ENTRY_COPY: Record<SiteLocale, CraftProgressEntryCopy> = {
    en: {
        open: 'Track bead progress',
        openError: 'Progress is not ready. Try again after the pattern finishes updating.',
        applySettingsHint: 'Apply the pending pattern settings first.',
        loading: 'Loading saved progress…',
    },
    de: {
        open: 'Perlenfortschritt verfolgen',
        openError: 'Der Fortschritt ist noch nicht bereit. Versuche es erneut, sobald die Vorlage fertig aktualisiert ist.',
        applySettingsHint: 'Wende zuerst die ausstehenden Vorlageneinstellungen an.',
        loading: 'Gespeicherter Fortschritt wird geladen…',
    },
    fr: {
        open: 'Suivre la pose des perles',
        openError: 'La progression n’est pas encore disponible. Réessayez après la mise à jour du modèle.',
        applySettingsHint: 'Appliquez d’abord les réglages du modèle en attente.',
        loading: 'Chargement de la progression enregistrée…',
    },
    ja: {
        open: 'ビーズの配置進捗を記録',
        openError: '進捗をまだ表示できません。図案の更新が終わってから、もう一度お試しください。',
        applySettingsHint: '先に変更予定の図案設定を適用してください。',
        loading: '保存した進捗を読み込み中…',
    },
};

export function getCraftProgressEntryCopy(locale: SiteLocale): CraftProgressEntryCopy {
    return CRAFT_PROGRESS_ENTRY_COPY[locale];
}
