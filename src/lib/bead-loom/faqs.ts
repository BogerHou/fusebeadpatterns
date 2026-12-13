import type { SiteLocale } from '../i18n/locales';

export type LoomFaqItem = {
    question: string;
    answer: string;
};

export const loomFaqHeading: Record<SiteLocale, string> = {
    en: 'Bead Loom Pattern Questions',
    de: 'Häufige Fragen zu Perlenwebmustern',
    fr: 'Questions sur les grilles pour métier à perles',
    ja: 'ビーズ織り図案のよくある質問',
};

export const loomLibraryFaqs: Record<SiteLocale, readonly LoomFaqItem[]> = {
    en: [
        {
            question: 'How many warp threads do I need for an 11-bead loom pattern?',
            answer: 'Set up 12 warp threads on your loom. A bead loom always uses one more warp thread than the number of beads per row, so an 11-column bracelet or band needs 12 warp threads.',
        },
        {
            question: 'What seed bead sizes work with these free printable loom patterns?',
            answer: 'These reading charts use a 1:1 square grid ratio that closely matches 11/0 cylinder beads (such as Miyuki Delica). You can also use 11/0 or 8/0 round seed beads by opening any design in the Bead Loom Pattern Maker and adjusting the bead shape aspect ratio.',
        },
        {
            question: 'Can I change colors or dimensions before printing?',
            answer: 'Yes. Select “Edit this pattern” under any design to load it directly into the free browser Bead Loom Pattern Maker, customize palette colors, columns, or rows, and export a fresh A4 or US Letter PDF without creating an account.',
        },
    ],
    de: [
        {
            question: 'Wie viele Kettfäden brauche ich für ein Perlenwebmuster mit 11 Spalten?',
            answer: 'Spannen Sie 12 Kettfäden auf dem Webrahmen auf. Beim Perlenweben benötigt man immer einen Kettfaden mehr als die Anzahl der Perlen pro Reihe.',
        },
        {
            question: 'Welche Rocailles oder Perlengrößen passen zu diesen kostenlosen Webvorlagen?',
            answer: 'Die Vorlagen nutzen ein quadratisches 1:1-Raster, das sehr gut zu 11/0-Zylinderperlen (z. B. Miyuki Delica) passt. Für runde 11/0- oder 8/0-Rocailles lässt sich das Perlenformat im Perlenwebmuster-Generator direkt anpassen.',
        },
        {
            question: 'Kann ich Farben oder Größe vor dem Drucken ändern?',
            answer: 'Ja. Klicken Sie auf „Dieses Muster bearbeiten“, um das Design ohne Anmeldung im kostenlosen Perlenwebmuster-Generator zu öffnen, Farben oder Reihenzahl anzupassen und eine neue A4- oder US-Letter-PDF zu exportieren.',
        },
    ],
    fr: [
        {
            question: 'Combien de fils de chaîne faut-il pour un modèle de 11 perles de large ?',
            answer: 'Montez 12 fils de chaîne sur votre métier à tisser. Il faut toujours un fil de chaîne de plus que le nombre de perles par rang, soit 12 fils pour une grille de 11 colonnes.',
        },
        {
            question: 'Quelles tailles de perles conviennent à ces grilles gratuites à imprimer ?',
            answer: 'Les grilles utilisent des cases carrées (rapport 1:1), idéales pour les perles cylindriques 11/0 comme les Miyuki Delica. Pour des rocailles rondes 11/0 ou 8/0, ouvrez le modèle dans le générateur pour ajuster le rapport largeur/hauteur des perles.',
        },
        {
            question: 'Puis-je modifier les couleurs ou les dimensions avant d’imprimer ?',
            answer: 'Oui. Cliquez sur « Modifier ce modèle » sous n’importe quelle grille pour l’ouvrir gratuitement sans compte dans le générateur de motifs pour métier à perles, ajuster la palette ou la taille et exporter un nouveau PDF A4 ou US Letter.',
        },
    ],
    ja: [
        {
            question: '横11列のビーズ織り図案にはたて糸が何本必要ですか？',
            answer: 'たて糸は12本張ります。ビーズ織りでは常に1段のビーズ数（列数）より1本多くたて糸を用意するため、11列の帯模様には12本のたて糸が必要です。',
        },
        {
            question: 'この無料図案にはどのサイズのシードビーズが合いますか？',
            answer: '配布している図案は縦横比1:1の正方形マスを採用しており、11/0のシリンダービーズ（デリカビーズ等）にそのまま合いやすい設計です。丸小・丸大などのラウンドビーズを使う場合も、作成ツールでマスの縦横比を調整して書き出せます。',
        },
        {
            question: '印刷する前に配色や段数を変更できますか？',
            answer: 'はい。各図案の「この図案を編集」をクリックするとブラウザ上のビーズ織り図案作成ツールにそのまま読み込まれ、アカウント登録なしで配色や列数・段数を調整し、新しいA4またはUS Letter PDFを書き出せます。',
        },
    ],
};
