import type { SiteLocale } from '@/lib/i18n/locales';
import { createEditorTranslator, type EditorMessagesDict, type EditorTranslator } from '@/lib/editor/translator';
import { isPdfScaleMode, type PdfScaleMode } from '@/lib/editor/pdf-scale';

const fallbackDict: Partial<Record<SiteLocale, EditorMessagesDict>> = {
    de: {
        'PDF scale': 'PDF-Maßstab',
        'Page-fit counting chart': 'Zählvorlage auf Seitengröße',
        '5 mm Midi actual size': 'Midi in Originalgröße (5 mm)',
        'Page-fit charts are for counting beads, not placing directly on a pegboard. This setting is saved in your project.': 'Die Zählvorlage dient zum Abzählen, nicht zum direkten Auflegen auf eine Stiftplatte. Diese Einstellung wird im Projekt gespeichert.',
        'Print the 5 mm grid at 100% with page scaling off. Check the calibration mark before placing beads. This setting is saved in your project.': 'Drucke das 5-mm-Raster bei 100 % ohne Seitenanpassung. Prüfe die Kontrollmarkierung, bevor du Perlen auflegst. Diese Einstellung wird im Projekt gespeichert.',
        '5 mm actual-size PDF requires a 29 × 29 Midi board and only Perler Midi, Hama Midi or Artkal S palettes. Choose a page-fit chart or change the setup.': 'Ein PDF in 5-mm-Originalgröße erfordert eine Midi-Platte mit 29 × 29 Stiften und ausschließlich Perler-Midi-, Hama-Midi- oder Artkal-S-Paletten. Wähle eine Zählvorlage auf Seitengröße oder ändere die Einstellungen.',
    },
    fr: {
        'PDF scale': 'Échelle du PDF',
        'Page-fit counting chart': 'Grille de comptage adaptée à la page',
        '5 mm Midi actual size': 'Midi à taille réelle (5 mm)',
        'Page-fit charts are for counting beads, not placing directly on a pegboard. This setting is saved in your project.': 'La grille sert à compter les perles, pas à être placée directement sur une plaque. Ce réglage est enregistré dans votre projet.',
        'Print the 5 mm grid at 100% with page scaling off. Check the calibration mark before placing beads. This setting is saved in your project.': 'Imprimez la grille de 5 mm à 100 %, sans ajustement à la page. Vérifiez le repère de calibration avant de placer les perles. Ce réglage est enregistré dans votre projet.',
        '5 mm actual-size PDF requires a 29 × 29 Midi board and only Perler Midi, Hama Midi or Artkal S palettes. Choose a page-fit chart or change the setup.': 'Le PDF à taille réelle de 5 mm nécessite une plaque Midi de 29 × 29 et uniquement les palettes Perler Midi, Hama Midi ou Artkal S. Choisissez une grille adaptée à la page ou modifiez les réglages.',
    },
    ja: {
        'PDF scale': 'PDF の印刷サイズ',
        'Page-fit counting chart': 'ページに合わせたカウント図',
        '5 mm Midi actual size': '5 mm ミディの原寸',
        'Page-fit charts are for counting beads, not placing directly on a pegboard. This setting is saved in your project.': 'カウント図はビーズを数えるための図で、プレートに重ねる原寸型紙ではありません。この設定はプロジェクトに保存されます。',
        'Print the 5 mm grid at 100% with page scaling off. Check the calibration mark before placing beads. This setting is saved in your project.': '5 mm グリッドを「100%・拡大縮小なし」で印刷し、ビーズを置く前に確認目盛りを測ってください。この設定はプロジェクトに保存されます。',
        '5 mm actual-size PDF requires a 29 × 29 Midi board and only Perler Midi, Hama Midi or Artkal S palettes. Choose a page-fit chart or change the setup.': '5 mm 原寸 PDF には 29 × 29 のミディプレートと、Perler Midi・Hama Midi・Artkal S のパレットが必要です。ページに合わせたカウント図を選ぶか、設定を変更してください。',
    },
};

type PdfScaleFieldProps = {
    locale: SiteLocale;
    id: string;
    value: PdfScaleMode;
    supportsActualSize: boolean;
    onChange: (value: PdfScaleMode) => void;
    t?: EditorTranslator;
};

export function PdfScaleField({ locale, id, value, supportsActualSize, onChange, t: providedT }: PdfScaleFieldProps) {
    const t = providedT ?? createEditorTranslator(fallbackDict[locale]);
    const helpId = `${id}-help`;
    return (
        <div>
            <label htmlFor={id} className="mb-1 block text-sm font-semibold">{t('PDF scale')}</label>
            <select
                id={id}
                name="pdfScaleMode"
                value={value}
                aria-describedby={helpId}
                onChange={(event) => {
                    if (isPdfScaleMode(event.target.value)) onChange(event.target.value);
                }}
                className="min-h-11 w-full appearance-auto rounded-lg border border-[#d9ded5] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#28614e]/35"
            >
                <option value="fit-page">{t('Page-fit counting chart')}</option>
                <option value="midi-5mm" disabled={!supportsActualSize}>{t('5 mm Midi actual size')}</option>
            </select>
            <p id={helpId} className="mt-2 text-xs leading-5 text-[#627168]">
                {t(value === 'midi-5mm'
                    ? 'Print the 5 mm grid at 100% with page scaling off. Check the calibration mark before placing beads. This setting is saved in your project.'
                    : 'Page-fit charts are for counting beads, not placing directly on a pegboard. This setting is saved in your project.')}
            </p>
            {!supportsActualSize && (
                <p role={value === 'midi-5mm' ? 'alert' : undefined} className="mt-2 rounded-lg border border-[#d9ded5] bg-brand-yellow p-2 text-xs leading-5 text-brutal-black">
                    {t('5 mm actual-size PDF requires a 29 × 29 Midi board and only Perler Midi, Hama Midi or Artkal S palettes. Choose a page-fit chart or change the setup.')}
                </p>
            )}
        </div>
    );
}
