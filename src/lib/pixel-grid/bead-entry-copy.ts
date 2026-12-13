import type { SiteLocale } from '../i18n/locales';

export const PIXEL_BEAD_RETURN_LABELS: Record<SiteLocale, string> = {
    en: 'Return to pixel editor',
    de: 'Zurück zum Pixeleditor',
    fr: 'Retour à l’éditeur de pixels',
    ja: 'ピクセルエディターに戻る',
};

export type PixelBeadWorkspaceFields = {
    open: string;
    preparing: string;
    storageError: string;
    retry: string;
    returnRestoring: string;
    returnRestored: string;
    returnFailed: string;
    returnDiscard: string;
    returnSaved: string;
};

export type PixelBeadWorkspaceCopy = PixelBeadWorkspaceFields & {
    transferFailed: string;
    returnRetry: string;
};

export const PIXEL_BEAD_WORKSPACE_ENTRIES: Record<SiteLocale, PixelBeadWorkspaceFields> = {
    en: {
        open: 'Make a bead pattern',
        preparing: 'Preparing your bead pattern…',
        storageError: 'The bead pattern could not be saved for transfer. Stay here and try again. Your pixel project is unchanged.',
        retry: 'Try again',
        returnRestoring: 'Restoring your pixel project…',
        returnRestored: 'Your original pixel project is restored, including its colors, settings and undo history.',
        returnFailed: 'Your pixel project could not be restored. Try again or continue without restoring it.',
        returnDiscard: 'Continue without restoring the pixel project',
        returnSaved: 'When you open the bead editor, we temporarily keep your original pixel project in this browser for up to 24 hours. Download a pixel project file to keep it long term.',
    },
    de: {
        open: 'Bügelperlen-Vorlage erstellen',
        preparing: 'Deine Perlenvorlage wird vorbereitet…',
        storageError: 'Die Perlenvorlage konnte nicht für die Übertragung gespeichert werden. Bleib auf dieser Seite und versuche es erneut. Dein Pixelprojekt bleibt unverändert.',
        retry: 'Erneut versuchen',
        returnRestoring: 'Dein Pixelprojekt wird wiederhergestellt…',
        returnRestored: 'Dein ursprüngliches Pixelprojekt ist wiederhergestellt, einschließlich Farben, Einstellungen und Rückgängig-Verlauf.',
        returnFailed: 'Dein Pixelprojekt konnte nicht wiederhergestellt werden. Versuche es erneut oder fahre ohne Wiederherstellung fort.',
        returnDiscard: 'Ohne Wiederherstellung des Pixelprojekts fortfahren',
        returnSaved: 'Wenn du den Perleneditor öffnest, bewahren wir dein ursprüngliches Pixelprojekt vorübergehend bis zu 24 Stunden in diesem Browser auf. Lade eine Pixelprojektdatei herunter, um es langfristig zu behalten.',
    },
    fr: {
        open: 'Créer un modèle de perles',
        preparing: 'Préparation de votre modèle de perles…',
        storageError: 'Impossible d’enregistrer le modèle de perles pour le transfert. Restez sur cette page et réessayez. Votre projet de pixels est inchangé.',
        retry: 'Réessayer',
        returnRestoring: 'Restauration de votre projet de pixels…',
        returnRestored: 'Votre projet de pixels d’origine est restauré, avec ses couleurs, ses réglages et son historique d’annulation.',
        returnFailed: 'Impossible de restaurer votre projet de pixels. Réessayez ou continuez sans le restaurer.',
        returnDiscard: 'Continuer sans restaurer le projet de pixels',
        returnSaved: 'Lorsque vous ouvrez l’éditeur de perles, nous conservons temporairement votre projet de pixels original dans ce navigateur pendant 24 heures au maximum. Téléchargez un fichier de projet de pixels pour le garder à long terme.',
    },
    ja: {
        open: 'ビーズ図案を作る',
        preparing: 'ビーズ図案を準備中…',
        storageError: 'ビーズ図案を引き継ぐための保存ができませんでした。このページで再試行してください。元のピクセルプロジェクトは変更されていません。',
        retry: '再試行',
        returnRestoring: 'ピクセルプロジェクトを復元中…',
        returnRestored: '元の色、設定、元に戻す履歴を含めて、ピクセルプロジェクトを復元しました。',
        returnFailed: 'ピクセルプロジェクトを復元できませんでした。再試行するか、復元せずに続けてください。',
        returnDiscard: 'ピクセルプロジェクトを復元せずに続ける',
        returnSaved: 'ビーズエディターを開くと、元のピクセルプロジェクトをこのブラウザに最大24時間、一時保存します。長く残したい場合は、ピクセルプロジェクトのファイルをダウンロードしてください。',
    },
};

export function getPixelBeadWorkspaceCopy(locale: SiteLocale): PixelBeadWorkspaceCopy {
    const entry = PIXEL_BEAD_WORKSPACE_ENTRIES[locale];
    return {
        ...entry,
        transferFailed: entry.storageError,
        returnRetry: entry.retry,
    };
}
