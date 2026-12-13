import type { SiteLocale } from './i18n/locales';
import { PRIVACY_PREFERENCES_COPY_EN, type PrivacyPreferencesCopy } from './analytics-consent-copy-en';

export type { PrivacyPreferencesCopy };

export const PRIVACY_PREFERENCES_COPY: Record<SiteLocale, PrivacyPreferencesCopy> = {
    en: PRIVACY_PREFERENCES_COPY_EN,
    de: {
        prompt: 'Optionale Analyse',
        promptDescription: 'Dürfen Google-Analytics-Cookies Besuche und Downloads messen? Deine Bilder und Projekte werden nicht übermittelt. Alle Werkzeuge funktionieren auch ohne Analyse.',
        details: 'Details',
        button: 'Analyse-Einstellungen',
        heading: 'Optionale Nutzungsanalyse',
        description: 'Mit deiner Erlaubnis erfasst Google Analytics Besuche und Aktionen wie das Herunterladen von Vorlagen. Unsere Analyseereignisse enthalten weder deine Bilder noch Projektinhalte. Google kann Cookies verwenden und Geräte- und Netzwerkdaten verarbeiten.',
        choice: 'Alle Werkzeuge funktionieren auch ohne Analyse. Deine Wahl wird in diesem Browser gespeichert, gilt für alle Sprachen der Website und lässt sich hier jederzeit ändern.',
        unknown: 'Die Analyse ist aus. Du hast noch keine Auswahl getroffen.',
        granted: 'Die Analyse ist mit deiner Erlaubnis an.',
        denied: 'Die Analyse ist aus.',
        allow: 'Analyse erlauben',
        reject: 'Analyse ausgeschaltet lassen',
        withdraw: 'Analyse ausschalten',
        close: 'Schließen',
        error: 'Dieser Browser konnte deine Wahl nicht speichern. Die Analyse bleibt auf dieser Seite aus. Werkzeuge und gespeicherte Projekte sind nicht betroffen.',
    },
    fr: {
        prompt: 'Statistiques facultatives',
        promptDescription: 'Autoriser les cookies Google Analytics pour mesurer les visites et téléchargements ? Vos images et projets ne sont pas transmis. Tous les outils fonctionnent aussi sans statistiques.',
        details: 'En savoir plus',
        button: 'Préférences de statistiques',
        heading: 'Statistiques d’utilisation facultatives',
        description: 'Avec votre accord, Google Analytics mesure les visites et des actions comme le téléchargement de modèles. Nos événements de statistiques ne contiennent ni vos images ni le contenu de vos projets. Google peut utiliser des cookies et traiter des informations sur votre appareil et votre connexion.',
        choice: 'Tous les outils fonctionnent sans statistiques. Votre choix est enregistré dans ce navigateur, s’applique à toutes les langues du site et peut être modifié ici à tout moment.',
        unknown: 'Les statistiques sont désactivées. Vous n’avez pas encore fait de choix.',
        granted: 'Les statistiques sont activées avec votre accord.',
        denied: 'Les statistiques sont désactivées.',
        allow: 'Autoriser les statistiques',
        reject: 'Garder les statistiques désactivées',
        withdraw: 'Désactiver les statistiques',
        close: 'Fermer',
        error: 'Ce navigateur n’a pas pu enregistrer votre choix. Les statistiques restent désactivées sur cette page. Vos outils et projets enregistrés ne sont pas affectés.',
    },
    ja: {
        prompt: '任意のアクセス解析',
        promptDescription: 'Google AnalyticsのCookieを使って閲覧やダウンロードを計測してもよろしいですか？画像やプロジェクトの内容は送信しません。許可しなくてもすべてのツールを利用できます。',
        details: '詳しく見る',
        button: 'アクセス解析の設定',
        heading: '任意のアクセス解析',
        description: '同意いただいた場合、Google Analyticsでページの閲覧や図案のダウンロードなどを計測します。当サイトが送信する解析イベントに画像やプロジェクトの内容は含めません。GoogleはCookieを使用し、端末や接続に関する情報を処理する場合があります。',
        choice: '解析を許可しなくても、すべてのツールを利用できます。選択はこのブラウザに保存され、サイト内のすべての言語に適用されます。いつでもここで変更できます。',
        unknown: 'アクセス解析は無効です。まだ選択されていません。',
        granted: '同意に基づきアクセス解析が有効です。',
        denied: 'アクセス解析は無効です。',
        allow: '解析を許可する',
        reject: '解析を無効のままにする',
        withdraw: '解析を無効にする',
        close: '閉じる',
        error: 'このブラウザでは選択を保存できませんでした。このページでは解析を無効のままにします。ツールや保存済みプロジェクトには影響しません。',
    },
};

export function getPrivacyPreferencesCopy(locale: SiteLocale = 'en'): PrivacyPreferencesCopy {
    return PRIVACY_PREFERENCES_COPY[locale];
}
