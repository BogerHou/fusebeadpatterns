import type { SiteLocale } from '@/lib/i18n/locales';
import type { PegboardField } from '@/lib/guides/pegboard-calculator';

export type PegboardCalculatorCopy = {
    title: string;
    intro: string;
    fields: Record<PegboardField, string>;
    range: string;
    error: string;
    invalidResult: string;
    total: string;
    across: string;
    down: string;
    coverage: string;
    positions: string;
    assumption: string;
    coverageNote: string;
};

const COPY: Record<SiteLocale, PegboardCalculatorCopy> = {
    en: {
        title: 'Pegboard calculator',
        intro: 'Find how many rectangular pegboards you need for your pattern’s grid.',
        fields: { patternWidth: 'Pattern width (columns)', patternHeight: 'Pattern height (rows)', boardWidth: 'Columns on one board', boardHeight: 'Rows on one board' },
        range: 'Use whole numbers from 1 to 10,000. Count usable bead positions on each board.',
        error: 'Enter a whole number from 1 to 10,000.',
        invalidResult: 'Correct the highlighted inputs to see the board count.',
        total: 'Pegboards needed', across: 'Boards across', down: 'Boards down', coverage: 'Grid coverage', positions: 'columns × rows',
        assumption: 'This assumes identical rectangular boards joined into a continuous grid. Check your own board’s usable rows, columns and connectors. Shaped boards are not included.',
        coverageNote: 'Coverage includes empty positions. It is not the actual bead count or the physical size after ironing.',
    },
    de: {
        title: 'Steckplatten-Rechner',
        intro: 'Berechne, wie viele rechteckige Steckplatten du für das Raster deiner Vorlage brauchst.',
        fields: { patternWidth: 'Vorlagenbreite (Spalten)', patternHeight: 'Vorlagenhöhe (Reihen)', boardWidth: 'Spalten pro Steckplatte', boardHeight: 'Reihen pro Steckplatte' },
        range: 'Ganze Zahlen von 1 bis 10.000 eingeben. Zähle die nutzbaren Steckplätze jeder Platte.',
        error: 'Gib eine ganze Zahl von 1 bis 10.000 ein.',
        invalidResult: 'Korrigiere die markierten Eingaben, um die Plattenzahl zu sehen.',
        total: 'Benötigte Steckplatten', across: 'Platten nebeneinander', down: 'Platten untereinander', coverage: 'Abgedecktes Raster', positions: 'Spalten × Reihen',
        assumption: 'Die Berechnung setzt gleich große rechteckige Platten voraus, die ein durchgehendes Raster bilden. Prüfe die nutzbaren Reihen, Spalten und Verbindungen deiner eigenen Platten. Motivplatten werden nicht berücksichtigt.',
        coverageNote: 'Das Raster enthält auch leere Steckplätze. Es entspricht weder der tatsächlichen Perlenzahl noch den Abmessungen nach dem Bügeln.',
    },
    fr: {
        title: 'Calculateur de plaques',
        intro: 'Calculez le nombre de plaques rectangulaires nécessaires pour la grille de votre modèle.',
        fields: { patternWidth: 'Largeur du modèle (colonnes)', patternHeight: 'Hauteur du modèle (rangées)', boardWidth: 'Colonnes sur une plaque', boardHeight: 'Rangées sur une plaque' },
        range: 'Saisissez des nombres entiers de 1 à 10 000. Comptez les emplacements utilisables sur chaque plaque.',
        error: 'Saisissez un nombre entier de 1 à 10 000.',
        invalidResult: 'Corrigez les champs signalés pour afficher le nombre de plaques.',
        total: 'Plaques nécessaires', across: 'Plaques en largeur', down: 'Plaques en hauteur', coverage: 'Grille couverte', positions: 'colonnes × rangées',
        assumption: 'Le calcul suppose des plaques rectangulaires identiques assemblées en une grille continue. Vérifiez les rangées, colonnes et raccords utilisables de vos plaques. Les plaques en forme de motif sont exclues.',
        coverageNote: 'La grille comprend les emplacements vides. Elle ne donne ni le nombre réel de perles ni les dimensions après repassage.',
    },
    ja: {
        title: '必要なプレート枚数を計算',
        intro: '図案のマス数から、必要な長方形プレートの枚数を計算します。',
        fields: { patternWidth: '図案の横幅（マス）', patternHeight: '図案の高さ（マス）', boardWidth: 'プレート1枚の横のマス数', boardHeight: 'プレート1枚の縦のマス数' },
        range: '1〜10,000の整数を入力してください。プレートの使用できるビーズ位置を数えます。',
        error: '1〜10,000の整数を入力してください。',
        invalidResult: '表示された入力エラーを直すと、枚数を確認できます。',
        total: '必要なプレート枚数', across: '横に並べる枚数', down: '縦に並べる枚数', coverage: 'プレート全体のマス数', positions: '横 × 縦',
        assumption: '同じサイズの長方形プレートを、マスが連続するようにつなぐ場合の計算です。お手持ちのプレートの使用できる縦横のマス数と接続部分を確認してください。形付きプレートには対応していません。',
        coverageNote: '空白の位置も含みます。実際に使うビーズの個数や、アイロン後の実寸を示すものではありません。',
    },
};

export function getPegboardCalculatorCopy(locale: SiteLocale = 'en'): PegboardCalculatorCopy {
    return COPY[locale];
}
