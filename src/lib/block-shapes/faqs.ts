import type { SiteLocale } from '../i18n/locales';

export type BlockShapeFaq = {
    question: string;
    answer: string;
};

export const blockShapeFaqHeading: Record<SiteLocale, string> = {
    en: 'Frequently asked questions',
    de: 'Häufige Fragen',
    fr: 'Questions fréquentes',
    ja: 'よくある質問',
};

export const blockShapeFaqs: Record<SiteLocale, readonly BlockShapeFaq[]> = {
    en: [
        {
            question: 'How large a circle, dome, or sphere can I generate?',
            answer: 'Circles and ellipses support dimensions from 1 to 128 blocks; 3D spheres, domes, cylinders, and cones support 1 to 96 blocks, with wall thickness from 1 to 8 blocks.',
        },
        {
            question: 'How does the generator center odd vs even dimensions?',
            answer: 'Odd sizes align on a single center row or column, while even sizes center between two middle rows or columns so you can stack layers symmetrically.',
        },
        {
            question: 'What export formats and progress tools are included?',
            answer: 'You can save each layer’s grid as a PNG, download an A4 or US Letter PDF chart with X/Z/Y coordinates, estimate block stacks, and export a project file to keep your settings and completed layer checklist.',
        },
    ],
    de: [
        {
            question: 'Welche Maximalgrößen unterstützt der Kreis- und Kugelgenerator?',
            answer: 'Kreise und Ellipsen reichen von 1 bis 128 Blöcken; 3D-Kugeln, Kuppeln, Zylinder und Kegel unterstützen 1 bis 96 Blöcke bei einer Wandstärke von 1 bis 8 Blöcken.',
        },
        {
            question: 'Wie unterscheiden sich ungerade und gerade Blockmaße?',
            answer: 'Ungerade Maße haben eine einzelne Mittelreihe bzw. -spalte, während gerade Maße zwischen den beiden mittleren Reihen zentriert werden.',
        },
        {
            question: 'Welche Exporte und Bauhilfen stehen zur Verfügung?',
            answer: 'Du kannst die aktive Schicht als PNG speichern, eine A4- oder US-Letter-PDF mit X/Z/Y-Koordinaten laden, Block-Stapel berechnen und eine Projektdatei samt Schicht-Checkliste sichern.',
        },
    ],
    fr: [
        {
            question: 'Quelles dimensions maximales sont acceptées par le générateur ?',
            answer: 'Les cercles et ellipses acceptent de 1 à 128 blocs ; les sphères, dômes, cylindres et cônes acceptent de 1 à 96 blocs avec une épaisseur de paroi de 1 à 8 blocs.',
        },
        {
            question: 'Comment sont centrées les dimensions paires et impaires ?',
            answer: 'Les tailles impaires possèdent une rangée ou colonne centrale unique, tandis que les tailles paires sont centrées entre deux rangées ou colonnes.',
        },
        {
            question: 'Quels exports sont proposés pour construire couche par couche ?',
            answer: 'Vous pouvez exporter la grille de la couche en PNG, télécharger un PDF A4 ou US Letter avec coordonnées X/Z/Y, estimer les piles de blocs et sauvegarder un fichier projet avec votre progression.',
        },
    ],
    ja: [
        {
            question: '円や球体は最大何ブロックまで生成できますか？',
            answer: '円・楕円は1〜128ブロック、球体・ドーム・円柱・円すいなどの立体は1〜96ブロックまで対応し、壁の厚さは1〜8ブロックの範囲で指定できます。',
        },
        {
            question: '奇数サイズと偶数サイズで中心のマス目はどう変わりますか？',
            answer: '奇数の場合は中央の1列・1行が中心になり、偶数の場合は中央の2列・2行の間が中心になるため、層を積み上げるときも対称を合わせやすくなります。',
        },
        {
            question: '作った図面はどんな形式で保存・確認できますか？',
            answer: '選択した層のPNG保存や、X/Z/Y座標付きA4・USレターサイズPDF書き出しに加え、スタック数の目安計算や完了した層を記録できるプロジェクトファイル保存に対応しています。',
        },
    ],
};
