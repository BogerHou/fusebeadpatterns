import type { SiteLocale } from '../i18n/locales';

export type BoardMaterialsEntryCopy = {
    title: string;
    error: string;
};

const COPY: Record<SiteLocale, BoardMaterialsEntryCopy> = {
    en: {
        title: 'Per-board materials',
        error: 'The board PDF could not be created. Your pattern has not changed.',
    },
    de: {
        title: 'Material pro Platte',
        error: 'Das Platten-PDF konnte nicht erstellt werden. Deine Vorlage bleibt unverändert.',
    },
    fr: {
        title: 'Matériel par plaque',
        error: 'Le PDF de la plaque n’a pas pu être créé. Votre modèle est inchangé.',
    },
    ja: {
        title: 'プレートごとの材料数',
        error: 'プレートのPDFを作成できませんでした。図案は変更されていません。',
    },
};

export function getBoardMaterialsEntryCopy(locale: SiteLocale = 'en'): BoardMaterialsEntryCopy {
    return COPY[locale];
}
