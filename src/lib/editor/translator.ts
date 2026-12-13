import type { SiteLocale } from '@/lib/i18n/locales';
import { getProjectOpenCopy } from './project-open-copy';

export type EditorMessagesDict = Readonly<Record<string, string>>;
export type EditorTranslator = (message: string, values?: Record<string, string | number>) => string;

const numberFormatters: Record<SiteLocale, Intl.NumberFormat> = {
    en: new Intl.NumberFormat('en-US'),
    de: new Intl.NumberFormat('de-DE'),
    fr: new Intl.NumberFormat('fr-FR'),
    ja: new Intl.NumberFormat('ja-JP'),
};

/** Creates a lightweight translator from an optional single-locale lookup dictionary. */
export function createEditorTranslator(dict?: EditorMessagesDict): EditorTranslator {
    return (message: string, values: Record<string, string | number> = {}) => {
        const translated = dict && Object.hasOwn(dict, message) ? dict[message] : message;
        return translated.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
    };
}

export function formatEditorNumber(value: number, locale: SiteLocale): string {
    return numberFormatters[locale].format(value);
}

/** Localizes known editor errors without exposing raw browser exception text in non-English UIs. */
export function formatEditorErrorMessage(
    message: string,
    locale: SiteLocale,
    dict?: EditorMessagesDict
): string {
    if (locale === 'en') return message;
    const projectOpen = getProjectOpenCopy(locale);
    if (message === projectOpen.busy || message === projectOpen.invalid || message === projectOpen.readError) {
        return message;
    }
    const t = createEditorTranslator(dict);
    const advice = ' Try a smaller board count, choose another export format, or disable symbols for printable exports.';
    if (message.endsWith(advice)) {
        return formatEditorErrorMessage(message.slice(0, -advice.length), locale, dict) + t(advice);
    }
    if (dict && Object.hasOwn(dict, message)) return t(message);
    if (message.startsWith('Unknown palette preset:') || message.startsWith('Failed to load palette file:')) {
        return t('Unexpected palette loading error.');
    }
    // Browser/library exception text is not a translated product interface.
    return t('Unexpected editor error.');
}
