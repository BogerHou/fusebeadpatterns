import type { SiteLocale } from '../../lib/i18n/locales';
import { createEditorTranslator, type EditorMessagesDict, type EditorTranslator } from '../../lib/editor/translator';
import { isPdfPaperSize, type PdfPaperSize } from '../../lib/editor/pdf-paper';

const fallbackDict: Partial<Record<SiteLocale, EditorMessagesDict>> = {
    de: {
        'PDF paper size': 'PDF-Papierformat',
        'A4 (210 × 297 mm)': 'A4 (210 × 297 mm)',
        'US Letter (8.5 × 11 in)': 'US Letter (8,5 × 11 Zoll)',
        'Choose the paper in your printer. Paper size is saved in your project; changing it does not change beads or board layout.': 'Wähle das Papier in deinem Drucker. Das Papierformat wird im Projekt gespeichert; eine Änderung verändert weder Perlen noch Plattenanordnung.',
    },
    fr: {
        'PDF paper size': 'Format de papier du PDF',
        'A4 (210 × 297 mm)': 'A4 (210 × 297 mm)',
        'US Letter (8.5 × 11 in)': 'US Letter (8,5 × 11 pouces)',
        'Choose the paper in your printer. Paper size is saved in your project; changing it does not change beads or board layout.': 'Choisissez le papier de votre imprimante. Ce choix est enregistré dans le projet ; le changer ne modifie ni les perles ni la disposition des plaques.',
    },
    ja: {
        'PDF paper size': 'PDF の用紙サイズ',
        'A4 (210 × 297 mm)': 'A4（210 × 297 mm）',
        'US Letter (8.5 × 11 in)': 'US Letter（8.5 × 11インチ）',
        'Choose the paper in your printer. Paper size is saved in your project; changing it does not change beads or board layout.': 'プリンターの用紙に合わせて選んでください。用紙サイズはプロジェクトに保存され、変更してもビーズやプレートの配置は変わりません。',
    },
};

type PdfPaperFieldProps = {
    locale: SiteLocale;
    id: string;
    value: PdfPaperSize;
    onChange: (value: PdfPaperSize) => void;
    t?: EditorTranslator;
};

export function PdfPaperField({ locale, id, value, onChange, t: providedT }: PdfPaperFieldProps) {
    const t = providedT ?? createEditorTranslator(fallbackDict[locale]);
    const helpId = `${id}-help`;
    return <div>
        <label htmlFor={id} className="mb-1 block text-sm font-semibold">{t('PDF paper size')}</label>
        <select
            id={id}
            name="pdfPaperSize"
            value={value}
            aria-describedby={helpId}
            onChange={event => {
                if (isPdfPaperSize(event.target.value)) onChange(event.target.value);
            }}
            className="min-h-11 w-full appearance-auto rounded-lg border border-[#d9ded5] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#28614e]/35"
        >
            <option value="a4">{t('A4 (210 × 297 mm)')}</option>
            <option value="letter">{t('US Letter (8.5 × 11 in)')}</option>
        </select>
        <p id={helpId} className="mt-2 text-xs leading-5 text-[#627168]">
            {t('Choose the paper in your printer. Paper size is saved in your project; changing it does not change beads or board layout.')}
        </p>
    </div>;
}
